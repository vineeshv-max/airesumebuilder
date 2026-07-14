import React from "react";
import { useFirebase } from "./FirebaseContext";
import { Sparkles, FileText, Globe, Bot, Shield, CheckCircle } from "lucide-react";

export const AuthScreen: React.FC = () => {
  const { signInWithGoogle, loading } = useFirebase();

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 flex flex-col justify-between font-sans relative overflow-hidden">
      {/* Glow Overlays */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-violet-600/20 blur-[120px] rounded-full"></div>
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-blue-500/10 blur-[100px] rounded-full"></div>
      </div>

      {/* Navbar Header */}
      <header className="px-6 py-4 border-b border-white/5 flex items-center justify-between bg-white/5 backdrop-blur-xl z-10 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center text-white font-display font-black text-sm shadow-lg shadow-indigo-500/20">AI</div>
          <h1 className="font-display font-black text-white tracking-tight text-sm">ResumeAI<span className="text-indigo-400">Pro</span></h1>
        </div>
        <span className="text-[10px] bg-white/5 border border-white/10 text-slate-300 px-3 py-1 rounded-full font-mono backdrop-blur-md">
          Production Sandbox Enabled
        </span>
      </header>

      {/* Hero Body splits */}
      <div className="flex-1 flex flex-col lg:flex-row items-center justify-center px-6 md:px-12 py-10 lg:py-16 gap-12 max-w-7xl mx-auto w-full z-10 relative">
        {/* Left pitch Column */}
        <div className="flex-1 space-y-6 text-center lg:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-4 h-4 animate-pulse" />
            <span>ATS-Engine Integrations</span>
          </div>

          <h2 className="font-display font-black text-white tracking-tight leading-none text-3xl md:text-5xl lg:text-6xl max-w-xl">
            Build your professional resume using <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">SaaS AI.</span>
          </h2>

          <p className="text-slate-300 text-xs md:text-sm leading-relaxed max-w-lg mx-auto lg:mx-0">
            Create high-converting, ATS-approved, beautiful resumes in minutes. Tap into the server-side Gemini 3.5 engine to craft summary statements, metrics, and instant cover letters.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-300 text-left max-w-md mx-auto lg:mx-0">
            {[
              { icon: FileText, label: "40 Professional Templates" },
              { icon: Bot, label: "ATS Optimization Scoring" },
              { icon: Globe, label: "One-Click Web Portfolios" },
              { icon: Shield, label: "Secure Sandbox Authentication" }
            ].map((feat, i) => (
              <div key={i} className="flex items-center gap-2.5 bg-white/5 p-3 rounded-xl border border-white/10 backdrop-blur-md shadow-sm">
                <feat.icon className="w-5 h-5 text-indigo-400 shrink-0" />
                <span className="font-medium text-slate-200">{feat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Auth Card Column */}
        <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl flex flex-col justify-between shrink-0">
          <div className="space-y-4">
            <div className="text-center space-y-1.5">
              <h3 className="font-display font-bold text-white text-lg">Secure Identity Vault</h3>
              <p className="text-xs text-slate-400">Sign in using your Google credentials. Safe, seamless, and instantly synced.</p>
            </div>

            <div className="h-px bg-white/10"></div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Auto-save drafts to Firestore</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>10 Complimentary AI credits on register</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Public secure rules validation protection</span>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <button
              onClick={signInWithGoogle}
              disabled={loading}
              className="w-full py-3 bg-white hover:bg-slate-100 text-[#0f172a] font-bold rounded-xl transition active:scale-95 flex items-center justify-center gap-2.5 shadow-lg shadow-indigo-500/10 text-xs"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
              </svg>
              <span>Authenticate with Google</span>
            </button>

            <p className="text-[10px] text-center text-slate-500 leading-normal">
              By authenticating, you agree to our <span className="underline hover:text-slate-400 cursor-pointer">Terms of Service</span> and <span className="underline hover:text-slate-400 cursor-pointer">Privacy Policy</span>.
            </p>
          </div>
        </div>
      </div>

      {/* Footer copyright */}
      <footer className="px-6 py-4 border-t border-white/5 text-center text-[10px] text-slate-500 z-10 shrink-0">
        © 2026 ResumeAI Pro Systems. Deployed on secure sandboxed container.
      </footer>
    </div>
  );
};
