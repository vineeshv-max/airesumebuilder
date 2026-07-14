import React, { useState, useEffect } from "react";
import { ResumeData, UserProfile, FeedbackLog, PaymentLog } from "../types";
import { useFirebase } from "./FirebaseContext";
import { collection, query, getDocs, doc, setDoc, deleteDoc, serverTimestamp, getDoc } from "firebase/firestore";
import { db, handleFirestoreError, OperationType } from "../lib/firebase";
import { 
  Plus, FileText, Settings, CreditCard, LogOut, ShieldAlert, Sparkles, 
  Trash2, Globe, ExternalLink, Calendar, CheckCircle2, ChevronRight, 
  MessageSquare, Star, Users, Download, DollarSign, ListFilter, Send, 
  Clock, Shield, BarChart3, AlertCircle, Copy, Check, Briefcase, BookOpen, 
  Award, Heart, Wallet, Flame, Bot, Gift, ShieldCheck, User, Mail, Scale
} from "lucide-react";

// SaaS Modules Imports
import { JobPortal } from "./saas/JobPortal";
import { PremiumCareerStore } from "./saas/PremiumCareerStore";
import { AICareerCopilot } from "./saas/AICareerCopilot";
import { CareerSEOBlog } from "./saas/CareerSEOBlog";
import { CareerLounge } from "./saas/CareerLounge";
import { ReferAndEarn } from "./saas/ReferAndEarn";
import { AICreditWallet } from "./saas/AICreditWallet";
import { AboutUs } from "./saas/AboutUs";
import { PrivacyPolicy } from "./saas/PrivacyPolicy";
import { TermsConditions } from "./saas/TermsConditions";
import { ContactUs } from "./saas/ContactUs";

interface DashboardProps {
  onEditResume: (resume: ResumeData) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onEditResume }) => {
  const { user, profile, logOut, refreshProfile } = useFirebase();
  const [resumes, setResumes] = useState<ResumeData[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<string>("resumes");

  // Cover Letter state
  const [clCompany, setClCompany] = useState("");
  const [clRole, setClRole] = useState("");
  const [clJD, setClJD] = useState("");
  const [clLetter, setClLetter] = useState<{ subject: string; body: string } | null>(null);
  const [clLoading, setClLoading] = useState(false);

  // Feedback state
  const [feedMessage, setFeedMessage] = useState("");
  const [feedRating, setFeedRating] = useState(5);
  const [feedStatus, setFeedStatus] = useState<"idle" | "sending" | "sent">("idle");

  // Clipboard copies
  const [copiedSlug, setCopiedSlug] = useState(false);

  // Billing checkouts
  const [billingLoading, setBillingLoading] = useState(false);

  // Admin states
  const [adminUsers, setAdminUsers] = useState<UserProfile[]>([]);
  const [adminFeedback, setAdminFeedback] = useState<FeedbackLog[]>([]);
  const [adminPayments, setAdminPayments] = useState<PaymentLog[]>([]);
  const [adminLoading, setAdminLoading] = useState(false);

  // Pay-Per-Download / Credits paywall states and handlers
  const [ppdResume, setPpdResume] = useState<ResumeData | null>(null);
  const [ppdSuccess, setPpdSuccess] = useState(false);

  const handleDownloadTrigger = (resume: ResumeData) => {
    if (profile?.subscriptionPlan === "premium") {
      window.print();
    } else {
      setPpdResume(resume);
      setPpdSuccess(false);
    }
  };

  const handleDeductCreditsForDownload = async () => {
    if (!user || !profile || !ppdResume) return;
    if (profile.credits < 2) {
      alert("⚠️ Insufficient credit balance! Please purchase credits in the Wallet tab or upgrade to Premium.");
      return;
    }

    try {
      const userRef = doc(db, "users", user.uid);
      const originalDoc = await getDoc(userRef);
      const origData = originalDoc.data();
      
      const updatedCredits = (profile.credits || 0) - 2;

      await setDoc(userRef, {
        ...origData,
        credits: updatedCredits,
        updatedAt: serverTimestamp()
      }, { merge: true });

      setPpdSuccess(true);
      await refreshProfile();
      
      setTimeout(() => {
        setPpdResume(null);
        window.print();
      }, 1500);
    } catch (err) {
      console.error("Failed to deduct credits:", err);
      alert("Deduction failed. Please try again.");
    }
  };

  const handlePpdPaymentSuccess = async () => {
    if (!user || !profile || !ppdResume) return;
    try {
      const paymentId = Math.random().toString(36).substr(2, 9);
      const paymentRef = doc(db, "users", user.uid, "payments", paymentId);
      await setDoc(paymentRef, {
        id: paymentId,
        userId: user.uid,
        amount: 1.99,
        currency: "USD",
        plan: `Single PDF Export: ${ppdResume.title}`,
        status: "success",
        provider: "stripe",
        timestamp: serverTimestamp()
      });

      setPpdSuccess(true);
      setTimeout(() => {
        setPpdResume(null);
        window.print();
      }, 1500);
    } catch (err) {
      console.error("PPD checkout failed:", err);
      alert("Payment processing failed. Please try again.");
    }
  };

  // Load user resumes
  const loadResumes = async () => {
    if (!user) return;
    try {
      const q = collection(db, "users", user.uid, "resumes");
      const snap = await getDocs(q);
      const list: ResumeData[] = [];
      snap.forEach((doc) => {
        const d = doc.data();
        list.push({
          id: d.id,
          userId: d.userId,
          title: d.title,
          templateId: d.templateId,
          themeColor: d.themeColor,
          fontFamily: d.fontFamily,
          fontSize: d.fontSize || "md",
          personalInfo: d.personalInfo || {},
          education: d.education || [],
          experience: d.experience || [],
          skills: d.skills || [],
          projects: d.projects || [],
          certificates: d.certificates || [],
          languages: d.languages || [],
          achievements: d.achievements || [],
          interests: d.interests || [],
          references: d.references || [],
          summary: d.summary || "",
          score: d.score || 0,
          isPublished: d.isPublished || false,
          portfolioUrl: d.portfolioUrl || "",
          createdAt: d.createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
          updatedAt: d.updatedAt?.toDate?.()?.toISOString() || new Date().toISOString()
        });
      });
      setResumes(list);
    } catch (err) {
      console.error("Failed to load resumes:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadResumes();
  }, [user]);

  // Load Admin Data if admin
  useEffect(() => {
    if (activeTab === "admin" && profile?.role === "admin") {
      loadAdminStats();
    }
  }, [activeTab, profile]);

  const loadAdminStats = async () => {
    setAdminLoading(true);
    try {
      // 1. Fetch Users
      const usersSnap = await getDocs(collection(db, "users"));
      const usersList: UserProfile[] = [];
      usersSnap.forEach((doc) => {
        const d = doc.data();
        usersList.push({
          uid: d.uid,
          email: d.email,
          displayName: d.displayName || "User",
          photoURL: d.photoURL || "",
          role: d.role || "user",
          subscriptionPlan: d.subscriptionPlan || "free",
          credits: d.credits || 0,
          createdAt: d.createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
          updatedAt: d.updatedAt?.toDate?.()?.toISOString() || new Date().toISOString()
        });
      });
      setAdminUsers(usersList);

      // 2. Fetch Feedback
      const feedSnap = await getDocs(collection(db, "feedback"));
      const feedList: FeedbackLog[] = [];
      feedSnap.forEach((doc) => {
        const d = doc.data();
        feedList.push({
          id: d.id,
          userId: d.userId,
          email: d.email,
          message: d.message,
          rating: d.rating,
          timestamp: d.timestamp?.toDate?.()?.toISOString() || new Date().toISOString()
        });
      });
      setAdminFeedback(feedList);
    } catch (err) {
      console.error("Admin stats failed:", err);
    } finally {
      setAdminLoading(false);
    }
  };

  // Create new blank resume
  const handleCreateResume = async () => {
    if (!user) return;
    const newId = Math.random().toString(36).substr(2, 9);
    const newResume: ResumeData = {
      id: newId,
      userId: user.uid,
      title: "My Professional Resume",
      templateId: "corp-executive",
      themeColor: "#7c3aed",
      fontFamily: "font-sans",
      fontSize: "md",
      personalInfo: {
        fullName: profile?.displayName || user.displayName || "Jane Doe",
        title: "Senior Software Engineer",
        email: user.email || "jane.doe@gmail.com",
        phone: "+1 (555) 019-2834",
        location: "San Francisco, CA",
        website: "",
        github: "",
        linkedin: "",
        photoURL: profile?.photoURL || ""
      },
      education: [],
      experience: [],
      skills: [],
      projects: [],
      certificates: [],
      languages: [],
      achievements: [],
      interests: [],
      references: [],
      summary: "",
      score: 0,
      isPublished: false,
      portfolioUrl: `portfolio-${newId}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    try {
      setLoading(true);
      const docRef = doc(db, "users", user.uid, "resumes", newId);
      await setDoc(docRef, {
        ...newResume,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      await loadResumes();
      onEditResume(newResume);
    } catch (err) {
      console.error("Failed to create resume:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteResume = async (resumeId: string) => {
    if (!user) return;
    if (!confirm("Are you sure you want to delete this resume permanently?")) return;

    try {
      setLoading(true);
      await deleteDoc(doc(db, "users", user.uid, "resumes", resumeId));
      await loadResumes();
    } catch (err) {
      console.error("Delete resume failed:", err);
    } finally {
      setLoading(false);
    }
  };

  // Publish / Portfolio slug save
  const handleTogglePublish = async (res: ResumeData) => {
    if (!user) return;
    try {
      const updated = {
        ...res,
        isPublished: !res.isPublished,
        updatedAt: new Date().toISOString()
      };
      
      const docRef = doc(db, "users", user.uid, "resumes", res.id);
      await setDoc(docRef, {
        ...updated,
        createdAt: res.createdAt ? new Date(res.createdAt) : serverTimestamp(),
        updatedAt: serverTimestamp()
      }, { merge: true });

      setResumes(prev => prev.map(item => item.id === res.id ? updated : item));
    } catch (err) {
      console.error("Publish toggle failed:", err);
      try {
        handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}/resumes/${res.id}`);
      } catch (logErr) {
        // Logged the detailed error
      }
    }
  };

  // Simulated subscription billing checkout
  const handleSimulatedUpgrade = async () => {
    if (!user || !profile) return;
    setBillingLoading(true);
    try {
      const userRef = doc(db, "users", user.uid);
      
      // Update role/plan in Firestore
      await setDoc(userRef, {
        ...profile,
        subscriptionPlan: "premium",
        createdAt: profile.createdAt ? new Date(profile.createdAt) : serverTimestamp(),
        updatedAt: serverTimestamp()
      }, { merge: true });

      // Save a payment history document for auditing
      const paymentId = Math.random().toString(36).substr(2, 9);
      const paymentRef = doc(db, "users", user.uid, "payments", paymentId);
      await setDoc(paymentRef, {
        id: paymentId,
        userId: user.uid,
        amount: 29.00,
        currency: "USD",
        plan: "Premium Yearly",
        status: "success",
        provider: "stripe",
        timestamp: serverTimestamp()
      });

      await refreshProfile();
      alert("🎉 Congratulation! You have successfully upgraded to AI Premium plan. Enjoy unlimited templates, PDF downloads, and premium AI features!");
    } catch (err) {
      console.error("Upgrade checkout failed:", err);
      try {
        handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}`);
      } catch (logErr) {
        // Logged the detailed error
      }
    } finally {
      setBillingLoading(false);
    }
  };

  // Submit Feedback
  const handleSubmitFeedback = async () => {
    if (!user || !feedMessage.trim()) return;
    setFeedStatus("sending");
    try {
      const feedId = Math.random().toString(36).substr(2, 9);
      await setDoc(doc(db, "feedback", feedId), {
        id: feedId,
        userId: user.uid,
        email: user.email || "anonymous",
        message: feedMessage,
        rating: feedRating,
        timestamp: serverTimestamp()
      });
      setFeedStatus("sent");
      setFeedMessage("");
      setTimeout(() => setFeedStatus("idle"), 3000);
    } catch (err) {
      console.error("Feedback submit failed:", err);
      setFeedStatus("idle");
    }
  };

  // Cover Letter generator AI trigger
  const handleGenerateCoverLetter = async () => {
    if (resumes.length === 0) {
      alert("Please create at least one resume before drafting a cover letter.");
      return;
    }
    if (!clCompany.trim() || !clRole.trim()) {
      alert("Please specify the Company Name and Job Title.");
      return;
    }

    setClLoading(true);
    setClLetter(null);

    try {
      const targetResume = resumes[0]; // use the first resume as the source
      const response = await fetch("/api/ai/generate-cover-letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeData: targetResume,
          companyName: clCompany,
          jobTitle: clRole,
          jobDescription: clJD
        })
      });

      const data = await response.json();
      if (data.body) {
        setClLetter(data);
      } else {
        throw new Error(data.error || "Failed to generate Cover Letter");
      }
    } catch (err) {
      console.error("Cover letter error:", err);
      alert("AI generator failed: " + (err instanceof Error ? err.message : String(err)));
    } finally {
      setClLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 flex flex-col md:flex-row font-sans relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] bg-indigo-600/15 blur-[130px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[55%] h-[55%] bg-violet-600/15 blur-[130px] rounded-full"></div>
        <div className="absolute top-[30%] right-[20%] w-[35%] h-[35%] bg-blue-500/10 blur-[110px] rounded-full"></div>
      </div>

      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-white/5 backdrop-blur-xl border-r border-white/10 flex flex-col shrink-0 z-10">
        {/* Brand Banner */}
        <div className="p-6 border-b border-white/5 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center text-white font-display font-black text-sm shadow-lg shadow-indigo-500/20">AI</div>
          <div>
            <h1 className="font-display font-extrabold text-white tracking-tight text-sm leading-tight">ResumeAI<span className="text-indigo-400">Pro</span></h1>
            <span className="text-[10px] text-slate-400 font-medium tracking-widest uppercase">ATS Sandbox Edition</span>
          </div>
        </div>

        {/* User Mini Profile */}
        <div className="p-4 mx-4 my-3 bg-white/5 rounded-xl border border-white/10 flex items-center gap-3 backdrop-blur-md">
          {profile?.photoURL ? (
            <img src={profile.photoURL} alt="User" referrerPolicy="no-referrer" className="w-10 h-10 rounded-full border border-white/10 object-cover" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 flex items-center justify-center font-display font-bold text-sm">U</div>
          )}
          <div className="min-w-0 flex-1">
            <h4 className="text-xs font-bold text-slate-100 truncate">{profile?.displayName || "Developer"}</h4>
            <span className="text-[10px] font-semibold text-slate-400 capitalize">{profile?.subscriptionPlan || "Free"} Account</span>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 px-3 space-y-1 overflow-y-auto max-h-[calc(100vh-230px)] scrollbar-thin">
          {[
            { id: "resumes", label: "My Resumes", icon: FileText },
            { id: "cover-letters", label: "AI Cover Letters", icon: Sparkles },
            { id: "portfolios", label: "Web Portfolios", icon: Globe },
            { id: "ai-assistant", label: "AI Career Co-Pilot", icon: Bot },
            { id: "jobs", label: "Opportunity Hub", icon: Briefcase },
            { id: "marketplace", label: "Premium Career Store", icon: Gift },
            { id: "community", label: "Career Lounge", icon: Flame },
            { id: "blog", label: "SEO Career Guides", icon: BookOpen },
            { id: "referrals", label: "Refer & Earn", icon: Award },
            { id: "wallet", label: "AI Credit Wallet", icon: Wallet },
            { id: "billing", label: "Billing & Plans", icon: CreditCard },
            { id: "feedback", label: "Give Feedback", icon: MessageSquare },
            { id: "about", label: "About Us", icon: User },
            { id: "privacy", label: "Privacy Policy", icon: ShieldCheck },
            { id: "terms", label: "Terms & Conditions", icon: Scale },
            { id: "contact", label: "Contact Us", icon: Mail }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all border ${activeTab === tab.id ? "bg-white/10 text-white border-white/10 shadow-sm" : "text-slate-300 border-transparent hover:bg-white/5 hover:text-white"}`}
            >
              <div className="flex items-center gap-2.5">
                <tab.icon className="w-4 h-4 text-slate-300" />
                <span>{tab.label}</span>
              </div>
              <ChevronRight className={`w-3.5 h-3.5 opacity-60 ${activeTab === tab.id ? "block" : "hidden"}`} />
            </button>
          ))}

          {profile?.role === "admin" && (
            <button
              onClick={() => setActiveTab("admin")}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold transition-all mt-4 border border-dashed ${activeTab === "admin" ? "bg-rose-500/10 text-rose-300 border-rose-500/30" : "text-rose-400 border-rose-800/30 hover:bg-rose-950/20"}`}
            >
              <Shield className="w-4 h-4 text-rose-400" />
              <span>Admin Board</span>
            </button>
          )}
        </nav>

        {/* Footer Logout */}
        <div className="p-4 border-t border-white/5 bg-white/5 backdrop-blur-md shrink-0">
          <button
            onClick={logOut}
            className="w-full flex items-center justify-center gap-2 py-2 bg-white/5 hover:bg-white/10 hover:text-rose-400 text-xs font-bold text-slate-200 rounded-xl border border-white/10 transition"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 bg-transparent p-6 md:p-10 overflow-y-auto z-10 relative">
        
        {/* RESUMES TAB */}
        {activeTab === "resumes" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display font-black text-white text-xl tracking-tight leading-none">My Professional Resumes</h2>
                <p className="text-xs text-slate-400 mt-1.5">Draft, publish, and download high-quality, parsable documents.</p>
              </div>
              <button
                onClick={handleCreateResume}
                className="flex items-center gap-1.5 bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shadow-lg shadow-indigo-500/20 active:scale-95 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Create New Resume
              </button>
            </div>

            {loading ? (
              <div className="py-20 flex flex-col items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-solid border-indigo-500 border-t-transparent"></div>
              </div>
            ) : resumes.length === 0 ? (
              <div className="text-center py-16 bg-white/5 border border-dashed border-white/10 rounded-2xl backdrop-blur-md">
                <FileText className="w-12 h-12 text-slate-500 mx-auto" />
                <h3 className="font-display font-bold text-slate-300 text-sm mt-3">No Resumes Found</h3>
                <p className="text-xs text-slate-400 max-w-xs mx-auto mt-1">Get started by creating your very first ATS-optimized profile resume using our designer presets.</p>
                <button
                  onClick={handleCreateResume}
                  className="mt-4 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold text-slate-200 transition cursor-pointer"
                >
                  Create Resume Now
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {resumes.map(res => (
                  <div key={res.id} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden flex flex-col transition hover:border-indigo-500/50 shadow-lg group">
                    {/* Visual Card Top */}
                    <div className="p-5 border-b border-white/5 bg-transparent flex-1">
                      <div className="flex justify-between items-start">
                        <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: res.themeColor }}></div>
                        <span className="text-[10px] bg-white/10 border border-white/10 font-mono text-slate-200 px-2.5 py-0.5 rounded-lg">
                          ATS Score: {res.score || "Unranked"}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-white text-base mt-4 truncate">{res.title}</h3>
                      <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mt-1 truncate">
                        {res.personalInfo.fullName || "Untitled Owner"}
                      </p>
                      
                      <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mt-5">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Saved: {new Date(res.updatedAt).toLocaleDateString()}</span>
                      </div>
                    </div>

                    {/* Published toggle banner */}
                    <div className="px-5 py-2.5 bg-white/5 border-b border-white/5 flex justify-between items-center text-xs backdrop-blur-md">
                      <span className="text-slate-300 flex items-center gap-1.5">
                        <Globe className="w-4 h-4 text-indigo-400" /> Published Web Page
                      </span>
                      <button
                        onClick={() => handleTogglePublish(res)}
                        className={`px-2.5 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition ${res.isPublished ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "bg-white/5 border border-white/10 text-slate-400"}`}
                      >
                        {res.isPublished ? "Active" : "Inactive"}
                      </button>
                    </div>

                    {/* Card Actions Footer */}
                    <div className="p-3.5 bg-white/5 flex items-center justify-between gap-2 shrink-0 border-t border-white/5">
                      <button
                        onClick={() => onEditResume(res)}
                        className="flex-1 py-2 bg-white hover:bg-slate-100 text-[#0f172a] text-xs font-bold rounded-xl transition text-center shadow-md shadow-indigo-500/15 cursor-pointer"
                      >
                        Edit Resume
                      </button>
                      <button
                        onClick={() => handleDownloadTrigger(res)}
                        className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl transition flex items-center gap-1 shadow cursor-pointer"
                        title="Export high quality print PDF"
                      >
                        <Download className="w-3.5 h-3.5" /> Export
                      </button>
                      <button
                        onClick={() => handleDeleteResume(res.id)}
                        className="p-2 bg-white/5 hover:bg-rose-500/20 text-rose-400 hover:text-rose-200 rounded-xl border border-white/10 transition cursor-pointer"
                        title="Delete resume"
                      >
                        <Trash2 className="w-4.5 h-4.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* AI COVER LETTERS TAB */}
        {activeTab === "cover-letters" && (
          <div className="space-y-6 max-w-4xl">
            <div>
              <h2 className="font-display font-black text-white text-xl tracking-tight leading-none">AI Cover Letter Generator</h2>
              <p className="text-xs text-slate-400 mt-1.5">Draft professional, targeted cover letters using your resume as the key experience credentials.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Controls Column */}
              <div className="md:col-span-1 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 space-y-4 h-fit">
                <div>
                  <label className="block text-xs text-slate-300 font-semibold mb-1">Target Company</label>
                  <input
                    type="text"
                    value={clCompany}
                    onChange={(e) => setClCompany(e.target.value)}
                    placeholder="Stripe"
                    className="w-full bg-[#0f172a]/40 border border-white/10 rounded-xl p-2.5 text-xs focus:outline-none focus:border-indigo-500 text-white placeholder-slate-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-300 font-semibold mb-1">Target Job Title</label>
                  <input
                    type="text"
                    value={clRole}
                    onChange={(e) => setClRole(e.target.value)}
                    placeholder="Staff Solutions Engineer"
                    className="w-full bg-[#0f172a]/40 border border-white/10 rounded-xl p-2.5 text-xs focus:outline-none focus:border-indigo-500 text-white placeholder-slate-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-300 font-semibold mb-1">Job Description (Optional)</label>
                  <textarea
                    value={clJD}
                    onChange={(e) => setClJD(e.target.value)}
                    rows={4}
                    placeholder="Paste role description or key requirements here to maximize professional alignment..."
                    className="w-full bg-[#0f172a]/40 border border-white/10 rounded-xl p-2.5 text-xs focus:outline-none focus:border-indigo-500 text-white placeholder-slate-500"
                  />
                </div>
                <button
                  onClick={handleGenerateCoverLetter}
                  disabled={clLoading}
                  className="w-full py-2.5 bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5 disabled:opacity-40 shadow-lg shadow-indigo-500/20 cursor-pointer"
                >
                  {clLoading ? "Drafting Cover Letter..." : "Generate Cover Letter"}
                </button>
              </div>

              {/* Display Result Column */}
              <div className="md:col-span-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 flex flex-col min-h-[350px]">
                {clLetter ? (
                  <div className="space-y-4 flex-1 flex flex-col">
                    <div className="flex justify-between items-center bg-[#0f172a]/30 p-3.5 rounded-xl border border-white/10 shrink-0">
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-mono">Suggested Subject</span>
                        <h4 className="text-xs font-bold text-white">{clLetter.subject}</h4>
                      </div>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(clLetter.body);
                          alert("Cover Letter copied to clipboard!");
                        }}
                        className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-semibold rounded-xl border border-white/10 transition cursor-pointer"
                      >
                        Copy Body
                      </button>
                    </div>
                    <textarea
                      value={clLetter.body}
                      readOnly
                      rows={14}
                      className="w-full bg-[#0f172a]/40 border border-white/10 rounded-xl p-4 text-xs font-mono text-slate-300 leading-relaxed focus:outline-none flex-1 resize-none"
                    />
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center text-center">
                    <Sparkles className="w-8 h-8 text-slate-500 animate-pulse" />
                    <p className="text-xs text-slate-400 mt-2 font-medium">Your custom drafted letter will appear here once generated.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* WEB PORTFOLIOS TAB */}
        {activeTab === "portfolios" && (
          <div className="space-y-6 max-w-4xl">
            <div>
              <h2 className="font-display font-black text-white text-xl tracking-tight leading-none">Web Portfolio Generator</h2>
              <p className="text-xs text-slate-400 mt-1.5">Instantly publish your published resume to the web as a fully responsive portfolio page.</p>
            </div>

            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-3">
                <Globe className="w-6 h-6 text-indigo-400" />
                <div>
                  <h3 className="font-display font-bold text-slate-100 text-sm">Automatic Portfolios</h3>
                  <p className="text-[11px] text-slate-400">Every published resume automatically gets a unique, public, browser-renderable link.</p>
                </div>
              </div>

              <div className="h-px bg-white/10"></div>

              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider font-display">Active Published Portfolios</h4>
                {resumes.filter(r => r.isPublished).length === 0 ? (
                  <p className="text-xs text-slate-400 italic">No published portfolios yet. Go to your resumes list and click published slider.</p>
                ) : (
                  <div className="space-y-3">
                    {resumes.filter(r => r.isPublished).map(res => {
                      const shareLink = `${window.location.origin}/?uid=${res.userId}&portfolio=${res.id}`;
                      return (
                        <div key={res.id} className="bg-[#0f172a]/30 p-4 rounded-xl border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-3">
                          <div className="min-w-0">
                            <h4 className="text-xs font-bold text-white truncate">{res.title}</h4>
                            <span className="text-[10px] text-slate-400 font-mono select-all truncate block mt-0.5">
                              {shareLink}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              onClick={() => {
                                navigator.clipboard.writeText(shareLink);
                                alert("Link copied to clipboard!");
                              }}
                              className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-semibold rounded-xl border border-white/10 transition flex items-center gap-1 cursor-pointer"
                            >
                              <Copy className="w-3.5 h-3.5" /> Copy Link
                            </button>
                            <a
                              href={shareLink}
                              target="_blank"
                              rel="noreferrer"
                              className="px-3 py-1.5 bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-bold rounded-xl transition flex items-center gap-1 shadow-lg shadow-indigo-500/20"
                            >
                              View Live <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* BILLING & PLANS TAB */}
        {activeTab === "billing" && (
          <div className="space-y-6 max-w-4xl">
            <div>
              <h2 className="font-display font-black text-white text-xl tracking-tight leading-none">Billing & Premium Plans</h2>
              <p className="text-xs text-slate-400 mt-1.5">Upgrade your account to unlock full SaaS features including advanced templates, PDF export, and unlimited AI.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Free Plan Card */}
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex flex-col justify-between shadow-lg">
                <div>
                  <span className="text-[10px] font-extrabold uppercase bg-white/10 text-slate-300 px-2.5 py-1 rounded-full">Basic Starter</span>
                  <h3 className="font-display font-extrabold text-white text-lg mt-3">Free Tier</h3>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className="text-2xl font-black text-white">$0</span>
                    <span className="text-xs text-slate-400">forever</span>
                  </div>
                  <ul className="mt-6 space-y-2.5 text-xs text-slate-300">
                    <li className="flex items-center gap-2">✓ 1 Active Resume Draft</li>
                    <li className="flex items-center gap-2">✓ A4 standard layout</li>
                    <li className="flex items-center gap-2">✓ 10 Complimentary AI Credits</li>
                    <li className="flex items-center gap-2 text-slate-500">✕ Custom branding accents</li>
                    <li className="flex items-center gap-2 text-slate-500">✕ Unlimited PDF downloads</li>
                  </ul>
                </div>
                <div className="mt-8">
                  {profile?.subscriptionPlan === "free" ? (
                    <span className="block text-center w-full py-2 bg-white/5 text-slate-300 text-xs font-bold rounded-xl border border-white/10">
                      Your Active Plan
                    </span>
                  ) : (
                    <button disabled className="w-full py-2 bg-white/5 text-slate-500 text-xs font-bold rounded-xl border border-white/5">
                      Free Plan
                    </button>
                  )}
                </div>
              </div>

              {/* Premium Plan Card */}
              <div className="bg-white/5 backdrop-blur-xl border-2 border-indigo-500 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden shadow-xl shadow-indigo-500/5">
                <div className="absolute top-0 right-0 bg-indigo-500 text-white font-black text-[9px] uppercase px-3 py-1 rounded-bl-lg tracking-wider">
                  SaaS Best Value
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase bg-indigo-500/20 text-indigo-300 px-2.5 py-1 rounded-full">AI Unlimited</span>
                  <h3 className="font-display font-extrabold text-white text-lg mt-3">Premium Pro</h3>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className="text-2xl font-black text-white">$29</span>
                    <span className="text-xs text-slate-300">/ year</span>
                  </div>
                  <ul className="mt-6 space-y-2.5 text-xs text-slate-200">
                    <li className="flex items-center gap-2">✓ Unlimited Resumes & Portfolios</li>
                    <li className="flex items-center gap-2">✓ Full Access to 40 Beautiful Templates</li>
                    <li className="flex items-center gap-2">✓ Unlimited AI Resume Summaries</li>
                    <li className="flex items-center gap-2">✓ ATS Audits and Missing Keywords</li>
                    <li className="flex items-center gap-2">✓ Unlimited high quality PDF print exports</li>
                    <li className="flex items-center gap-2">✓ Standard invoices & priority support</li>
                  </ul>
                </div>
                <div className="mt-8">
                  {profile?.subscriptionPlan === "premium" ? (
                    <span className="block text-center w-full py-2 bg-indigo-500/20 text-indigo-300 text-xs font-bold rounded-xl border border-indigo-500/30">
                      Active Subscriber ✓
                    </span>
                  ) : (
                    <button
                      onClick={handleSimulatedUpgrade}
                      disabled={billingLoading}
                      className="w-full py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-black rounded-xl transition active:scale-95 flex items-center justify-center gap-1 shadow-lg shadow-indigo-500/25 cursor-pointer"
                    >
                      {billingLoading ? "Checking out..." : "Simulate Payment Checkout ($29)"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* FEEDBACK TAB */}
        {activeTab === "feedback" && (
          <div className="space-y-6 max-w-lg">
            <div>
              <h2 className="font-display font-black text-white text-xl tracking-tight leading-none">Submit Feedback</h2>
              <p className="text-xs text-slate-400 mt-1.5">Have a feature request or bug report? Send it directly to our database.</p>
            </div>

            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 space-y-4 shadow-lg">
              <div>
                <label className="block text-xs text-slate-300 font-semibold mb-1">Overall Rating</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setFeedRating(star)}
                      className="text-amber-500 hover:scale-110 transition cursor-pointer"
                    >
                      <Star className={`w-6 h-6 ${star <= feedRating ? "fill-amber-500 text-amber-500" : "opacity-30 text-slate-500"}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-300 font-semibold mb-1">Your Message</label>
                <textarea
                  value={feedMessage}
                  onChange={(e) => setFeedMessage(e.target.value)}
                  rows={4}
                  placeholder="I love the AI Summary generator! Would love to see additional creative templates in the next release..."
                  className="w-full bg-[#0f172a]/40 border border-white/10 rounded-xl p-2.5 text-xs focus:outline-none focus:border-indigo-500 text-white placeholder-slate-500"
                />
              </div>

              <button
                onClick={handleSubmitFeedback}
                disabled={feedStatus === "sending" || !feedMessage.trim()}
                className="w-full py-2.5 bg-indigo-500 hover:bg-indigo-600 disabled:opacity-40 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-1 shadow-lg shadow-indigo-500/20 cursor-pointer"
              >
                {feedStatus === "sending" ? "Submitting..." : feedStatus === "sent" ? "Feedback Submitted ✓" : "Send Feedback"}
              </button>
            </div>
          </div>
        )}

        {/* ADMIN TAB */}
        {activeTab === "admin" && profile?.role === "admin" && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display font-black text-white text-xl tracking-tight leading-none flex items-center gap-2">
                <Shield className="w-6 h-6 text-rose-500" /> Secure Admin Panel
              </h2>
              <p className="text-xs text-slate-400 mt-1.5">Overview of database records, logs, feedback submissions, and system registrations.</p>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-4 rounded-2xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-mono">Total Platform Users</span>
                  <h3 className="font-display font-black text-white text-xl mt-1">{adminUsers.length}</h3>
                </div>
                <Users className="w-8 h-8 text-indigo-500/20" />
              </div>
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-4 rounded-2xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-mono">Premium Users</span>
                  <h3 className="font-display font-black text-white text-xl mt-1">
                    {adminUsers.filter(u => u.subscriptionPlan === "premium").length}
                  </h3>
                </div>
                <DollarSign className="w-8 h-8 text-emerald-500/20" />
              </div>
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-4 rounded-2xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-mono">Feedback Reports</span>
                  <h3 className="font-display font-black text-white text-xl mt-1">{adminFeedback.length}</h3>
                </div>
                <MessageSquare className="w-8 h-8 text-rose-500/20" />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
              {/* Users list table */}
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <ListFilter className="w-4 h-4" /> Platform Registered Users
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left text-slate-300">
                    <thead className="bg-[#0f172a]/40 text-slate-400 uppercase text-[9px]">
                      <tr>
                        <th className="p-2.5">User Details</th>
                        <th className="p-2.5">Plan</th>
                        <th className="p-2.5">Credits</th>
                        <th className="p-2.5">Registered</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {adminUsers.map(u => (
                        <tr key={u.uid} className="hover:bg-white/5">
                          <td className="p-2.5 font-semibold text-white truncate max-w-[150px]">{u.displayName || "Unknown"}<span className="block text-[9px] text-slate-400">{u.email}</span></td>
                          <td className="p-2.5"><span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${u.subscriptionPlan === "premium" ? "bg-indigo-500/20 text-indigo-300" : "bg-white/5 text-slate-400"}`}>{u.subscriptionPlan}</span></td>
                          <td className="p-2.5 font-mono text-slate-200">{u.credits}</td>
                          <td className="p-2.5 text-[10px] text-slate-400">{new Date(u.createdAt).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Feedback Reports list */}
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-indigo-400" /> Feedback & Issues Log
                </h3>
                <div className="space-y-3 max-h-[300px] overflow-y-auto">
                  {adminFeedback.map(item => (
                    <div key={item.id} className="bg-[#0f172a]/30 p-3.5 rounded-xl border border-white/10 space-y-1.5">
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="font-bold text-slate-300">{item.email}</span>
                        <div className="flex items-center text-amber-500">
                          {Array.from({ length: item.rating }).map((_, i) => <Star key={i} className="w-3 h-3 fill-amber-500 text-amber-500" />)}
                        </div>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed italic">"{item.message}"</p>
                      <span className="block text-[9px] text-slate-500 font-mono text-right">{new Date(item.timestamp).toLocaleDateString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SAAS ADDITIONAL TABS */}
        {activeTab === "ai-assistant" && (
          <AICareerCopilot resumes={resumes} profile={profile} />
        )}

        {activeTab === "jobs" && (
          <JobPortal resumes={resumes} profile={profile} />
        )}

        {activeTab === "marketplace" && (
          <PremiumCareerStore profile={profile} onRefreshProfile={refreshProfile} />
        )}

        {activeTab === "community" && (
          <CareerLounge />
        )}

        {activeTab === "blog" && (
          <CareerSEOBlog />
        )}

        {activeTab === "referrals" && (
          <ReferAndEarn profile={profile} />
        )}

        {activeTab === "wallet" && (
          <AICreditWallet profile={profile} onRefreshProfile={refreshProfile} />
        )}

        {activeTab === "about" && (
          <AboutUs />
        )}

        {activeTab === "privacy" && (
          <PrivacyPolicy />
        )}

        {activeTab === "terms" && (
          <TermsConditions />
        )}

        {activeTab === "contact" && (
          <ContactUs />
        )}

        {/* PAY PER DOWNLOAD PAYWALL DIALOG */}
        {ppdResume && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl p-6 space-y-5 animate-in zoom-in duration-200">
              {ppdSuccess ? (
                <div className="py-6 text-center space-y-3">
                  <div className="w-12 h-12 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center mx-auto animate-bounce">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-extrabold text-white text-base">Payment Transmitted!</h3>
                  <p className="text-xs text-slate-400 max-w-xs mx-auto">Export cleared. Starting high-quality print PDF compilation...</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="border-b border-white/5 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] bg-indigo-500/20 text-indigo-300 px-2.5 py-0.5 rounded font-black uppercase tracking-wider">Premium feature</span>
                    </div>
                    <h3 className="font-display font-black text-white text-base mt-2">Unlock PDF Print Download</h3>
                    <p className="text-xs text-slate-400 mt-1">Exporting: <span className="text-indigo-400 font-bold">{ppdResume.title}</span> in pristine print format.</p>
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    {/* Option 1: AI Credits */}
                    <div 
                      onClick={handleDeductCreditsForDownload}
                      className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl flex items-center justify-between cursor-pointer transition"
                    >
                      <div>
                        <h4 className="text-xs font-bold text-white">Deduct 2 AI Credits</h4>
                        <p className="text-[10px] text-slate-400">Current balance: {profile?.credits || 0} credits</p>
                      </div>
                      <span className="text-xs font-mono font-bold text-indigo-400">Deduct 2 ✓</span>
                    </div>

                    {/* Option 2: Pay-Per-Download */}
                    <div 
                      onClick={handlePpdPaymentSuccess}
                      className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl flex items-center justify-between cursor-pointer transition"
                    >
                      <div>
                        <h4 className="text-xs font-bold text-white">One-Time Download Access</h4>
                        <p className="text-[10px] text-slate-400">Simulate single Stripe checkout</p>
                      </div>
                      <span className="text-xs font-bold text-emerald-400">$1.99</span>
                    </div>

                    {/* Option 3: Upgrade to Pro */}
                    <div 
                      onClick={() => {
                        setPpdResume(null);
                        setActiveTab("billing");
                      }}
                      className="p-3 bg-indigo-500/10 hover:bg-indigo-500/25 border border-indigo-500/30 rounded-xl flex items-center justify-between cursor-pointer transition"
                    >
                      <div>
                        <h4 className="text-xs font-bold text-indigo-300">Upgrade to Premium Pro</h4>
                        <p className="text-[10px] text-slate-400">Unlimited PDF exports + advanced templates</p>
                      </div>
                      <span className="text-xs font-bold text-indigo-400 font-mono">Best Value</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setPpdResume(null)}
                    className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl transition"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

      </main>
    </div>
  );
};
