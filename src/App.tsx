import React, { useState, useEffect } from "react";
import { FirebaseProvider, useFirebase } from "./components/FirebaseContext";
import { AuthScreen } from "./components/AuthScreen";
import { Dashboard } from "./components/Dashboard";
import { ResumeBuilder } from "./components/ResumeBuilder";
import { ResumePreview } from "./components/ResumePreview";
import { ResumeData } from "./types";
import { doc, getDoc } from "firebase/firestore";
import { db } from "./lib/firebase";
import { Sparkles, Globe, ShieldAlert, ArrowLeft, Download, FileText } from "lucide-react";

const AppContent: React.FC = () => {
  const { user, loading } = useFirebase();
  const [editingResume, setEditingResume] = useState<ResumeData | null>(null);

  // Portfolio view states
  const [portfolioResume, setPortfolioResume] = useState<ResumeData | null>(null);
  const [portfolioLoading, setPortfolioLoading] = useState<boolean>(false);
  const [portfolioError, setPortfolioError] = useState<string | null>(null);

  // Detect portfolio query parameters at load time
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const uid = params.get("uid");
    const portfolioId = params.get("portfolio");

    if (uid && portfolioId) {
      setPortfolioLoading(true);
      const docRef = doc(db, "users", uid, "resumes", portfolioId);
      getDoc(docRef)
        .then((snapshot) => {
          if (snapshot.exists()) {
            const data = snapshot.data() as ResumeData;
            if (data.isPublished) {
              setPortfolioResume(data);
            } else {
              setPortfolioError("This digital resume portfolio has not been published to the web yet or is private.");
            }
          } else {
            setPortfolioError("The requested digital resume portfolio was not found.");
          }
        })
        .catch((err) => {
          console.error("Failed to load portfolio:", err);
          setPortfolioError("An error occurred while fetching the digital portfolio.");
        })
        .finally(() => {
          setPortfolioLoading(false);
        });
    }
  }, []);

  // ----------------------------------------------------
  // VIEW ROUTER
  // ----------------------------------------------------

  // 1. PUBLIC PORTFOLIO RENDERING VIEW
  if (portfolioLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center space-y-4">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-solid border-brand-500 border-t-transparent"></div>
        <p className="text-xs text-slate-400 font-mono tracking-widest animate-pulse">RENDERING PORTFOLIO RESUME...</p>
      </div>
    );
  }

  if (portfolioError) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 text-center space-y-5">
        <div className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-full">
          <ShieldAlert className="w-10 h-10" />
        </div>
        <div className="space-y-1.5 max-w-sm">
          <h2 className="font-display font-black text-slate-200 text-lg">Portfolio Offline</h2>
          <p className="text-xs text-slate-500 leading-relaxed">{portfolioError}</p>
        </div>
        <a
          href={window.location.origin}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-lg text-xs font-bold transition border border-slate-800"
        >
          Build Your Own Resume
        </a>
      </div>
    );
  }

  if (portfolioResume) {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans">
        {/* Floating Portfolio Banner */}
        <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur border-b border-slate-800 px-4 py-3 flex items-center justify-between no-print shadow-md">
          <div className="flex items-center gap-2">
            <Globe className="w-4.5 h-4.5 text-brand-400 animate-pulse" />
            <span className="text-xs text-slate-300 font-medium">
              Digital Portfolio: <span className="font-bold text-white">{portfolioResume.personalInfo.fullName}</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-600 hover:bg-brand-500 rounded text-xs font-bold text-white transition shadow active:scale-95"
            >
              <Download className="w-4.5 h-4.5" /> Print / PDF Export
            </button>
          </div>
        </header>

        {/* Paper Render Center */}
        <main className="flex-1 p-4 md:p-10 flex justify-center items-start overflow-y-auto">
          <div className="w-full max-w-4xl shadow-2xl overflow-hidden rounded-lg">
            <ResumePreview data={portfolioResume} />
          </div>
        </main>
      </div>
    );
  }

  // 2. STANDARD AUTHENTICATED SaaS VIEWS
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center space-y-4">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-solid border-brand-500 border-t-transparent"></div>
        <p className="text-xs text-slate-400 font-mono tracking-widest">LOADING RESUME SYSTEM...</p>
      </div>
    );
  }

  if (!user) {
    return <AuthScreen />;
  }

  if (editingResume) {
    return (
      <ResumeBuilder
        initialResume={editingResume}
        onBack={() => setEditingResume(null)}
      />
    );
  }

  return <Dashboard onEditResume={(res) => setEditingResume(res)} />;
};

export default function App() {
  return (
    <FirebaseProvider>
      <AppContent />
    </FirebaseProvider>
  );
}
