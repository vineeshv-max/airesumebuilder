import React, { useState, useEffect, useRef } from "react";
import { ResumeData, Experience, Education, Skill, Project, Certificate, Language, Reference } from "../types";
import { ResumePreview } from "./ResumePreview";
import { TEMPLATES } from "../lib/templates";
import { useFirebase } from "./FirebaseContext";
import { collection, doc, setDoc, serverTimestamp, deleteDoc } from "firebase/firestore";
import { db, handleFirestoreError, OperationType } from "../lib/firebase";
import { 
  Sparkles, Save, Undo2, Redo2, Download, Eye, Layout, Type, Palette, 
  Trash2, Plus, ArrowLeft, CheckCircle2, AlertTriangle, HelpCircle, 
  ChevronDown, ChevronUp, User, GraduationCap, Briefcase, Code, Folder, 
  Award, Globe, Link2, BookOpen, UserCheck, FileText, Bot
} from "lucide-react";

interface ResumeBuilderProps {
  initialResume: ResumeData;
  onBack: () => void;
}

export const ResumeBuilder: React.FC<ResumeBuilderProps> = ({ initialResume, onBack }) => {
  const { profile, useCredit } = useFirebase();
  const [resume, setResume] = useState<ResumeData>(initialResume);
  const [activeTab, setActiveTab] = useState<string>("personal");
  
  // History stack for Undo/Redo
  const [history, setHistory] = useState<ResumeData[]>([initialResume]);
  const [historyIndex, setHistoryIndex] = useState<number>(0);
  const isUpdatingHistory = useRef(false);

  // Auto-Save indicator
  const [saveStatus, setSaveStatus] = useState<"Saved" | "Saving..." | "Unsaved Changes">("Saved");

  // AI Loaders
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [aiOptions, setAiOptions] = useState<string[]>([]);
  const [aiDialog, setAiDialog] = useState<{ open: boolean; type: "summary" | "bullet" | "ats" | "interview" | "linkedin"; fieldId?: string }>({ open: false, type: "summary" });
  
  // ATS Audit state
  const [targetJD, setTargetJD] = useState<string>("");
  const [atsResult, setAtsResult] = useState<{
    score: number;
    matchingKeywords: string[];
    missingKeywords: string[];
    formattingIssues: string[];
    improvementSuggestions: string[];
  } | null>(null);

  // Collapsible sections helper
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  // Auto-save effect
  useEffect(() => {
    if (saveStatus === "Unsaved Changes") {
      const timer = setTimeout(async () => {
        await handleSave();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [resume, saveStatus]);

  // Handle local state updates with history tracking
  const updateResume = (updated: ResumeData) => {
    setResume(updated);
    setSaveStatus("Unsaved Changes");

    if (isUpdatingHistory.current) {
      isUpdatingHistory.current = false;
      return;
    }

    const nextHistory = history.slice(0, historyIndex + 1);
    setHistory([...nextHistory, updated]);
    setHistoryIndex(nextHistory.length);
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      isUpdatingHistory.current = true;
      const prevIndex = historyIndex - 1;
      setHistoryIndex(prevIndex);
      setResume(history[prevIndex]);
      setSaveStatus("Unsaved Changes");
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      isUpdatingHistory.current = true;
      const nextIndex = historyIndex + 1;
      setHistoryIndex(nextIndex);
      setResume(history[nextIndex]);
      setSaveStatus("Unsaved Changes");
    }
  };

  const handleSave = async () => {
    setSaveStatus("Saving...");
    try {
      const resumeRef = doc(db, "users", resume.userId, "resumes", resume.id);
      
      const dbResume = {
        ...resume,
        createdAt: resume.createdAt ? new Date(resume.createdAt) : serverTimestamp(),
        updatedAt: serverTimestamp()
      };

      await setDoc(resumeRef, dbResume, { merge: true });
      setSaveStatus("Saved");
    } catch (err) {
      console.error("Auto save failed:", err);
      setSaveStatus("Unsaved Changes");
      try {
        handleFirestoreError(err, OperationType.WRITE, `users/${resume.userId}/resumes/${resume.id}`);
      } catch (logErr) {
        // Logged the detailed error
      }
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // ----------------------------------------------------
  // FORM MUTATORS
  // ----------------------------------------------------
  const handlePersonalInfoChange = (field: string, value: string) => {
    const updated = {
      ...resume,
      personalInfo: {
        ...resume.personalInfo,
        [field]: value
      }
    };
    updateResume(updated);
  };

  // List additions
  const addExperience = () => {
    const newItem: Experience = {
      id: Math.random().toString(36).substr(2, 9),
      company: "",
      role: "",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      description: [""]
    };
    updateResume({
      ...resume,
      experience: [...resume.experience, newItem]
    });
    setExpandedSection(newItem.id);
  };

  const updateExperience = (id: string, field: keyof Experience, value: any) => {
    const updated = resume.experience.map(item => {
      if (item.id === id) {
        return { ...item, [field]: value };
      }
      return item;
    });
    updateResume({ ...resume, experience: updated });
  };

  const deleteExperience = (id: string) => {
    updateResume({
      ...resume,
      experience: resume.experience.filter(item => item.id !== id)
    });
  };

  const addEducation = () => {
    const newItem: Education = {
      id: Math.random().toString(36).substr(2, 9),
      institution: "",
      degree: "",
      fieldOfStudy: "",
      startDate: "",
      endDate: "",
      current: false,
      gpa: "",
      description: ""
    };
    updateResume({
      ...resume,
      education: [...resume.education, newItem]
    });
    setExpandedSection(newItem.id);
  };

  const updateEducation = (id: string, field: keyof Education, value: any) => {
    const updated = resume.education.map(item => {
      if (item.id === id) {
        return { ...item, [field]: value };
      }
      return item;
    });
    updateResume({ ...resume, education: updated });
  };

  const addSkill = () => {
    const newItem: Skill = {
      id: Math.random().toString(36).substr(2, 9),
      name: "",
      category: "Technical",
      level: "Intermediate"
    };
    updateResume({
      ...resume,
      skills: [...resume.skills, newItem]
    });
  };

  const addProject = () => {
    const newItem: Project = {
      id: Math.random().toString(36).substr(2, 9),
      name: "",
      description: "",
      url: "",
      technologies: ""
    };
    updateResume({
      ...resume,
      projects: [...resume.projects, newItem]
    });
    setExpandedSection(newItem.id);
  };

  const addCertificate = () => {
    const newItem: Certificate = {
      id: Math.random().toString(36).substr(2, 9),
      name: "",
      issuer: "",
      date: "",
      url: ""
    };
    updateResume({
      ...resume,
      certificates: [...resume.certificates, newItem]
    });
  };

  const addLanguage = () => {
    const newItem: Language = {
      id: Math.random().toString(36).substr(2, 9),
      name: "",
      proficiency: "Fluent"
    };
    updateResume({
      ...resume,
      languages: [...resume.languages, newItem]
    });
  };

  // ----------------------------------------------------
  // AI INTEGRATIONS (Express Endpoints Client Proxy)
  // ----------------------------------------------------
  const handleAIGenerateSummary = async () => {
    const hasCredit = await useCredit();
    if (!hasCredit) {
      alert("No credits left! Upgrade to Premium for unlimited AI access.");
      return;
    }

    setAiLoading(true);
    setAiOptions([]);
    setAiDialog({ open: true, type: "summary" });

    try {
      const response = await fetch("/api/ai/generate-summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: resume.personalInfo.title || "Professional",
          experience: resume.experience.map(e => `${e.role} at ${e.company}`),
          skills: resume.skills.map(s => s.name)
        })
      });

      const data = await response.json();
      if (data.result) {
        setAiOptions(data.result);
      } else {
        throw new Error(data.error || "Generation returned empty response");
      }
    } catch (err) {
      console.error("AI Error:", err);
      alert("AI Summary service failed: " + (err instanceof Error ? err.message : String(err)));
    } finally {
      setAiLoading(false);
    }
  };

  const handleAIPolishBullet = async (expId: string, bulletIdx: number, currentBullet: string) => {
    const hasCredit = await useCredit();
    if (!hasCredit) {
      alert("No credits left! Upgrade to Premium for unlimited AI access.");
      return;
    }

    setAiLoading(true);
    setAiOptions([]);
    setAiDialog({ open: true, type: "bullet", fieldId: `${expId}:${bulletIdx}` });

    try {
      const response = await fetch("/api/ai/improve-bullet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bullet: currentBullet,
          role: resume.personalInfo.title,
          industry: "Technology / Business"
        })
      });

      const data = await response.json();
      if (data.result) {
        setAiOptions(data.result);
      } else {
        throw new Error("Empty response from AI");
      }
    } catch (err) {
      console.error("AI Error:", err);
      alert("AI Polish failed: " + (err instanceof Error ? err.message : String(err)));
    } finally {
      setAiLoading(false);
    }
  };

  const handleAIAuditATS = async () => {
    if (!targetJD.trim()) {
      alert("Please paste a target Job Description to audit against.");
      return;
    }

    const hasCredit = await useCredit();
    if (!hasCredit) {
      alert("No credits left! Upgrade to Premium for unlimited AI access.");
      return;
    }

    setAiLoading(true);
    setAtsResult(null);
    setAiDialog({ open: true, type: "ats" });

    try {
      const response = await fetch("/api/ai/analyze-ats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeData: resume,
          jobDescription: targetJD
        })
      });

      const data = await response.json();
      setAtsResult(data);
      if (data.score) {
        updateResume({
          ...resume,
          score: data.score
        });
      }
    } catch (err) {
      console.error("ATS Error:", err);
      alert("ATS audit failed: " + (err instanceof Error ? err.message : String(err)));
    } finally {
      setAiLoading(false);
    }
  };

  const handleApplyAISelection = (selectedText: string) => {
    if (aiDialog.type === "summary") {
      updateResume({
        ...resume,
        summary: selectedText
      });
    } else if (aiDialog.type === "bullet" && aiDialog.fieldId) {
      const [expId, bulletIdxStr] = aiDialog.fieldId.split(":");
      const idx = parseInt(bulletIdxStr, 10);
      
      const updatedExp = resume.experience.map(exp => {
        if (exp.id === expId) {
          const newDesc = [...exp.description];
          newDesc[idx] = selectedText;
          return { ...exp, description: newDesc };
        }
        return exp;
      });
      updateResume({
        ...resume,
        experience: updatedExp
      });
    }
    setAiDialog({ ...aiDialog, open: false });
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 flex flex-col font-sans relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] bg-indigo-600/15 blur-[130px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[55%] h-[55%] bg-violet-600/15 blur-[130px] rounded-full"></div>
        <div className="absolute top-[30%] right-[20%] w-[35%] h-[35%] bg-blue-500/10 blur-[110px] rounded-full"></div>
      </div>

      {/* 1. Header Toolbar */}
      <header className="sticky top-0 z-40 bg-white/5 backdrop-blur-xl border-b border-white/10 px-4 py-3 flex flex-wrap gap-4 items-center justify-between no-print shadow-lg">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-1.5 hover:bg-white/10 rounded-xl text-slate-400 hover:text-white transition"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <input
              type="text"
              value={resume.title}
              onChange={(e) => updateResume({ ...resume, title: e.target.value })}
              className="bg-transparent border-b border-transparent hover:border-white/10 focus:border-indigo-500 focus:outline-none font-bold text-white text-base py-0.5 tracking-tight"
            />
            <div className="flex items-center gap-2 mt-0.5">
              <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${saveStatus === "Saved" ? "bg-emerald-500/20 text-emerald-400" : saveStatus === "Saving..." ? "bg-amber-500/20 text-amber-400" : "bg-red-500/20 text-red-400"}`}>
                {saveStatus}
              </span>
              {profile && (
                <span className="text-[10px] text-slate-400 font-mono">
                  Plan: <span className="text-indigo-400 font-bold uppercase">{profile.subscriptionPlan}</span> • Credits: <span className="font-bold">{profile.subscriptionPlan === "premium" ? "Unlimited" : profile.credits}</span>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Builder Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleUndo}
            disabled={historyIndex <= 0}
            className="p-1.5 hover:bg-white/10 rounded-xl text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent transition"
            title="Undo"
          >
            <Undo2 className="w-4.5 h-4.5" />
          </button>
          <button
            onClick={handleRedo}
            disabled={historyIndex >= history.length - 1}
            className="p-1.5 hover:bg-white/10 rounded-xl text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent transition"
            title="Redo"
          >
            <Redo2 className="w-4.5 h-4.5" />
          </button>

          <div className="h-6 w-px bg-white/10 mx-1"></div>

          {/* ATS Score Indicator */}
          <div className="bg-white/5 backdrop-blur-md rounded-xl px-2.5 py-1 flex items-center gap-2 border border-white/10">
            <span className="text-[10px] uppercase font-mono text-slate-400 font-bold">ATS Score</span>
            <span className={`text-xs font-black px-1.5 py-0.5 rounded ${resume.score >= 80 ? "bg-emerald-500/20 text-emerald-400" : resume.score >= 50 ? "bg-amber-500/20 text-amber-400" : "bg-rose-500/20 text-rose-400"}`}>
              {resume.score || "N/A"}
            </span>
          </div>

          <button
            onClick={handleSave}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-semibold text-slate-200 transition active:scale-95"
          >
            <Save className="w-4 h-4" /> Save
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-xs font-bold text-white transition shadow-lg shadow-indigo-500/20 active:scale-95"
          >
            <Download className="w-4 h-4" /> Export A4 PDF
          </button>
        </div>
      </header>

      {/* 2. Main Builder Workbench Split */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0 z-10 relative">
        {/* Left Control Panel / Form Fields (45% Width on Desktop) */}
        <aside className="w-full lg:w-[42%] bg-white/5 backdrop-blur-xl border-r border-white/10 flex flex-col min-h-0 no-print">
          {/* Builder Navigation Sub-tabs */}
          <nav className="flex items-center gap-1 overflow-x-auto border-b border-white/10 px-4 py-2 scrollbar-none shrink-0 bg-[#0f172a]/20 backdrop-blur-md">
            {[
              { id: "personal", label: "Identity", icon: User },
              { id: "experience", label: "Experience", icon: Briefcase },
              { id: "education", label: "Education", icon: GraduationCap },
              { id: "skills", label: "Skills", icon: Code },
              { id: "projects", label: "Projects", icon: Folder },
              { id: "design", label: "Styling", icon: Palette },
              { id: "ai", label: "AI Engine", icon: Bot }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition whitespace-nowrap ${activeTab === tab.id ? "bg-white/15 border border-white/10 text-white shadow-sm" : "text-slate-400 border border-transparent hover:text-white hover:bg-white/5"}`}
              >
                <tab.icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Form Scroll Container */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
            
            {/* Identity/Personal Info Tab */}
            {activeTab === "personal" && (
              <div className="space-y-4">
                <div className="border-b border-white/10 pb-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 font-display flex items-center gap-2">
                    <User className="w-4 h-4 text-indigo-400" /> Personal Details
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">Let employers reach you easily by providing accurate coordinates.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-slate-400 font-semibold mb-1">Full Name</label>
                    <input
                      type="text"
                      value={resume.personalInfo.fullName}
                      onChange={(e) => handlePersonalInfoChange("fullName", e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full bg-[#0f172a]/40 border border-white/10 rounded-xl p-2.5 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/30 transition shadow-inner"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 font-semibold mb-1">Target Professional Title</label>
                    <input
                      type="text"
                      value={resume.personalInfo.title}
                      onChange={(e) => handlePersonalInfoChange("title", e.target.value)}
                      placeholder="Senior Full Stack Engineer"
                      className="w-full bg-[#0f172a]/40 border border-white/10 rounded-xl p-2.5 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/30 transition shadow-inner"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 font-semibold mb-1">Email Address</label>
                    <input
                      type="email"
                      value={resume.personalInfo.email}
                      onChange={(e) => handlePersonalInfoChange("email", e.target.value)}
                      placeholder="jane.doe@gmail.com"
                      className="w-full bg-[#0f172a]/40 border border-white/10 rounded-xl p-2.5 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/30 transition shadow-inner"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 font-semibold mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={resume.personalInfo.phone}
                      onChange={(e) => handlePersonalInfoChange("phone", e.target.value)}
                      placeholder="+1 (555) 019-2834"
                      className="w-full bg-[#0f172a]/40 border border-white/10 rounded-xl p-2.5 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/30 transition shadow-inner"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 font-semibold mb-1">Location</label>
                    <input
                      type="text"
                      value={resume.personalInfo.location}
                      onChange={(e) => handlePersonalInfoChange("location", e.target.value)}
                      placeholder="San Francisco, CA"
                      className="w-full bg-[#0f172a]/40 border border-white/10 rounded-xl p-2.5 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/30 transition shadow-inner"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 font-semibold mb-1">Personal Website</label>
                    <input
                      type="text"
                      value={resume.personalInfo.website}
                      onChange={(e) => handlePersonalInfoChange("website", e.target.value)}
                      placeholder="https://janedoe.com"
                      className="w-full bg-[#0f172a]/40 border border-white/10 rounded-xl p-2.5 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/30 transition shadow-inner"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 font-semibold mb-1">GitHub Profile</label>
                    <input
                      type="text"
                      value={resume.personalInfo.github}
                      onChange={(e) => handlePersonalInfoChange("github", e.target.value)}
                      placeholder="github.com/janedoe"
                      className="w-full bg-[#0f172a]/40 border border-white/10 rounded-xl p-2.5 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/30 transition shadow-inner"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 font-semibold mb-1">LinkedIn Profile</label>
                    <input
                      type="text"
                      value={resume.personalInfo.linkedin}
                      onChange={(e) => handlePersonalInfoChange("linkedin", e.target.value)}
                      placeholder="linkedin.com/in/janedoe"
                      className="w-full bg-[#0f172a]/40 border border-white/10 rounded-xl p-2.5 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/30 transition shadow-inner"
                    />
                  </div>
                </div>

                {/* Profile Photo URL upload placeholder */}
                <div>
                  <label className="block text-xs text-slate-400 font-semibold mb-1">Avatar Photo URL</label>
                  <input
                    type="text"
                    value={resume.personalInfo.photoURL}
                    onChange={(e) => handlePersonalInfoChange("photoURL", e.target.value)}
                    placeholder="https://images.unsplash.com/photo-..."
                    className="w-full bg-[#0f172a]/40 border border-white/10 rounded-xl p-2.5 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/30 transition shadow-inner"
                  />
                  <p className="text-[10px] text-slate-500 mt-1">Provide a public direct link to your photo or standard Gravatar link.</p>
                </div>

                <div className="h-px bg-white/10 my-4"></div>

                {/* Professional Summary */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs text-slate-400 font-semibold">Professional Summary</label>
                    <button
                      type="button"
                      onClick={handleAIGenerateSummary}
                      className="flex items-center gap-1 text-[11px] font-bold text-indigo-400 hover:text-indigo-300 transition"
                    >
                      <Sparkles className="w-3.5 h-3.5" /> AI Generate
                    </button>
                  </div>
                  <textarea
                    value={resume.summary}
                    onChange={(e) => updateResume({ ...resume, summary: e.target.value })}
                    rows={4}
                    placeholder="Write a concise executive overview of your career accomplishments, key skills, and passion..."
                    className="w-full bg-[#0f172a]/40 border border-white/10 rounded-xl p-2.5 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/30 transition shadow-inner"
                  />
                </div>
              </div>
            )}

            {/* Work Experience Tab */}
            {activeTab === "experience" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-white/10 pb-3">
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 font-display flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-indigo-400" /> Work History
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-0.5">Focus on metrics, tech stacks, and team achievements.</p>
                  </div>
                  <button
                    onClick={addExperience}
                    className="flex items-center gap-1 text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-xl transition shadow-lg shadow-indigo-500/20"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add
                  </button>
                </div>

                {resume.experience.length === 0 ? (
                  <div className="text-center py-8 bg-white/5 rounded-2xl border border-dashed border-white/10">
                    <Briefcase className="w-8 h-8 text-slate-500 mx-auto" />
                    <p className="text-xs text-slate-400 mt-2 font-medium">No experience added yet. Click Add to insert a new entry.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {resume.experience.map((exp, idx) => (
                      <div key={exp.id} className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-3 backdrop-blur-md">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-mono text-slate-400">Record #{idx + 1}</span>
                          <button
                            onClick={() => deleteExperience(exp.id)}
                            className="p-1 hover:bg-slate-800 rounded text-rose-400 hover:text-rose-300 transition"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[10px] text-slate-400 font-semibold mb-1">Company</label>
                            <input
                              type="text"
                              value={exp.company}
                              onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                              placeholder="Google"
                              className="w-full bg-[#0f172a]/40 border border-white/10 rounded-xl p-2.5 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/30 transition shadow-inner"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] text-slate-400 font-semibold mb-1">Role / Job Title</label>
                            <input
                              type="text"
                              value={exp.role}
                              onChange={(e) => updateExperience(exp.id, "role", e.target.value)}
                              placeholder="Senior Software Engineer"
                              className="w-full bg-[#0f172a]/40 border border-white/10 rounded-xl p-2.5 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/30 transition shadow-inner"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] text-slate-400 font-semibold mb-1">Location</label>
                            <input
                              type="text"
                              value={exp.location}
                              onChange={(e) => updateExperience(exp.id, "location", e.target.value)}
                              placeholder="Mountain View, CA"
                              className="w-full bg-[#0f172a]/40 border border-white/10 rounded-xl p-2.5 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/30 transition shadow-inner"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-[10px] text-slate-400 font-semibold mb-1">Start Date</label>
                              <input
                                type="text"
                                value={exp.startDate}
                                onChange={(e) => updateExperience(exp.id, "startDate", e.target.value)}
                                placeholder="Jan 2021"
                                className="w-full bg-[#0f172a]/40 border border-white/10 rounded-xl p-2.5 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/30 transition shadow-inner"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] text-slate-400 font-semibold mb-1">End Date</label>
                              <input
                                type="text"
                                value={exp.endDate}
                                disabled={exp.current}
                                onChange={(e) => updateExperience(exp.id, "endDate", e.target.value)}
                                placeholder="Present"
                                className="w-full bg-[#0f172a]/40 border border-white/10 rounded-xl p-2.5 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/30 transition shadow-inner disabled:opacity-40"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            id={`current-${exp.id}`}
                            checked={exp.current}
                            onChange={(e) => updateExperience(exp.id, "current", e.target.checked)}
                            className="rounded-lg bg-[#0f172a]/40 border border-white/10 text-indigo-500 focus:ring-0"
                          />
                          <label htmlFor={`current-${exp.id}`} className="text-xs text-slate-400 font-medium">I currently work here</label>
                        </div>

                        {/* Bullets editor */}
                        <div className="space-y-1.5">
                          <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Responsibilities & Key Metrics</label>
                          {exp.description.map((bullet, bIdx) => (
                            <div key={bIdx} className="flex gap-2">
                              <textarea
                                value={bullet}
                                onChange={(e) => {
                                  const newDesc = [...exp.description];
                                  newDesc[bIdx] = e.target.value;
                                  updateExperience(exp.id, "description", newDesc);
                                }}
                                rows={2}
                                placeholder="Led design and integration of backend search modules, cutting API latency by 45%..."
                                className="w-full bg-[#0f172a]/40 border border-white/10 rounded-xl p-2.5 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/30 transition shadow-inner"
                              />
                              <div className="flex flex-col justify-between shrink-0 gap-1">
                                <button
                                  onClick={() => handleAIPolishBullet(exp.id, bIdx, bullet)}
                                  className="p-1 hover:bg-white/10 rounded-xl text-indigo-400 hover:text-indigo-300 transition"
                                  title="AI Polish bullet point"
                                >
                                  <Sparkles className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => {
                                    const newDesc = exp.description.filter((_, idx) => idx !== bIdx);
                                    updateExperience(exp.id, "description", newDesc);
                                  }}
                                  className="p-1 hover:bg-white/10 rounded-xl text-rose-400 hover:text-rose-300 transition"
                                  title="Delete bullet"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={() => {
                              updateExperience(exp.id, "description", [...exp.description, ""]);
                            }}
                            className="flex items-center gap-1 text-[11px] font-bold text-slate-400 hover:text-white transition mt-1"
                          >
                            <Plus className="w-3.5 h-3.5" /> Add Metric Bullet
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Education Tab */}
            {activeTab === "education" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 font-display">Academic History</h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">Degrees, coursework, and honors.</p>
                  </div>
                  <button
                    onClick={addEducation}
                    className="flex items-center gap-1 text-xs font-bold bg-brand-600 hover:bg-brand-500 text-white px-2.5 py-1.5 rounded transition"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add
                  </button>
                </div>

                {resume.education.length === 0 ? (
                  <div className="text-center py-8 bg-slate-900/40 rounded border border-dashed border-slate-800">
                    <GraduationCap className="w-8 h-8 text-slate-600 mx-auto" />
                    <p className="text-xs text-slate-500 mt-2 font-medium">No education added yet. Click Add to insert a new school.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {resume.education.map((edu, idx) => (
                      <div key={edu.id} className="bg-slate-900/60 border border-slate-800 rounded-lg p-4 space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-mono text-slate-500">Academic #{idx + 1}</span>
                          <button
                            onClick={() => {
                              updateResume({
                                ...resume,
                                education: resume.education.filter(item => item.id !== edu.id)
                              });
                            }}
                            className="p-1 hover:bg-slate-800 rounded text-rose-400 hover:text-rose-300"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div className="md:col-span-2">
                            <label className="block text-[10px] text-slate-400 font-semibold mb-1">Institution Name</label>
                            <input
                              type="text"
                              value={edu.institution}
                              onChange={(e) => updateEducation(edu.id, "institution", e.target.value)}
                              placeholder="Stanford University"
                              className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] text-slate-400 font-semibold mb-1">Degree Earned</label>
                            <input
                              type="text"
                              value={edu.degree}
                              onChange={(e) => updateEducation(edu.id, "degree", e.target.value)}
                              placeholder="Bachelor of Science"
                              className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] text-slate-400 font-semibold mb-1">Field of Study</label>
                            <input
                              type="text"
                              value={edu.fieldOfStudy}
                              onChange={(e) => updateEducation(edu.id, "fieldOfStudy", e.target.value)}
                              placeholder="Computer Science"
                              className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] text-slate-400 font-semibold mb-1">GPA (optional)</label>
                            <input
                              type="text"
                              value={edu.gpa}
                              onChange={(e) => updateEducation(edu.id, "gpa", e.target.value)}
                              placeholder="3.92/4.00"
                              className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-xs"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-[10px] text-slate-400 font-semibold mb-1">Start Year</label>
                              <input
                                type="text"
                                value={edu.startDate}
                                onChange={(e) => updateEducation(edu.id, "startDate", e.target.value)}
                                placeholder="2016"
                                className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-xs"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] text-slate-400 font-semibold mb-1">Graduation Year</label>
                              <input
                                type="text"
                                value={edu.endDate}
                                disabled={edu.current}
                                onChange={(e) => updateEducation(edu.id, "endDate", e.target.value)}
                                placeholder="2020"
                                className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-xs disabled:opacity-40"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Skills Tab */}
            {activeTab === "skills" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 font-display">Skills & Expertise</h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">List tech tags and core specialties.</p>
                  </div>
                  <button
                    onClick={addSkill}
                    className="flex items-center gap-1 text-xs font-bold bg-brand-600 hover:bg-brand-500 text-white px-2.5 py-1.5 rounded transition"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Skill
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {resume.skills.map((skill, sIdx) => (
                    <div key={skill.id} className="bg-slate-900/60 border border-slate-800 rounded p-3 flex flex-col gap-2 relative">
                      <button
                        onClick={() => {
                          updateResume({
                            ...resume,
                            skills: resume.skills.filter(s => s.id !== skill.id)
                          });
                        }}
                        className="absolute top-2 right-2 text-slate-500 hover:text-rose-400 transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      <div>
                        <label className="block text-[9px] text-slate-400 font-semibold uppercase mb-0.5">Skill Name</label>
                        <input
                          type="text"
                          value={skill.name}
                          onChange={(e) => {
                            const updated = resume.skills.map(s => s.id === skill.id ? { ...s, name: e.target.value } : s);
                            updateResume({ ...resume, skills: updated });
                          }}
                          placeholder="TypeScript"
                          className="w-full bg-slate-950 border border-slate-800 rounded px-2 py-1 text-xs"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-1.5 mt-1">
                        <div>
                          <label className="block text-[9px] text-slate-400 uppercase mb-0.5">Level</label>
                          <select
                            value={skill.level}
                            onChange={(e) => {
                              const updated = resume.skills.map(s => s.id === skill.id ? { ...s, level: e.target.value as any } : s);
                              updateResume({ ...resume, skills: updated });
                            }}
                            className="w-full bg-slate-950 border border-slate-800 rounded px-1.5 py-1 text-[10px] text-slate-300"
                          >
                            <option>Beginner</option>
                            <option>Intermediate</option>
                            <option>Expert</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[9px] text-slate-400 uppercase mb-0.5">Category</label>
                          <input
                            type="text"
                            value={skill.category}
                            onChange={(e) => {
                              const updated = resume.skills.map(s => s.id === skill.id ? { ...s, category: e.target.value } : s);
                              updateResume({ ...resume, skills: updated });
                            }}
                            placeholder="Frontend"
                            className="w-full bg-slate-950 border border-slate-800 rounded px-1.5 py-1 text-[10px]"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Key Projects Tab */}
            {activeTab === "projects" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 font-display">Portfolio Projects</h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">Demonstrate independent or workplace achievements.</p>
                  </div>
                  <button
                    onClick={addProject}
                    className="flex items-center gap-1 text-xs font-bold bg-brand-600 hover:bg-brand-500 text-white px-2.5 py-1.5 rounded transition"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Project
                  </button>
                </div>

                {resume.projects.length === 0 ? (
                  <div className="text-center py-8 bg-slate-900/40 rounded border border-dashed border-slate-800">
                    <Folder className="w-8 h-8 text-slate-600 mx-auto" />
                    <p className="text-xs text-slate-500 mt-2 font-medium">No projects added yet. Click Add to insert a project.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {resume.projects.map((proj, idx) => (
                      <div key={proj.id} className="bg-slate-900/60 border border-slate-800 rounded-lg p-4 space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-mono text-slate-500">Project #{idx + 1}</span>
                          <button
                            onClick={() => {
                              updateResume({
                                ...resume,
                                projects: resume.projects.filter(p => p.id !== proj.id)
                              });
                            }}
                            className="p-1 hover:bg-slate-800 rounded text-rose-400 hover:text-rose-300"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div className="md:col-span-2">
                            <label className="block text-[10px] text-slate-400 font-semibold mb-1">Project Name</label>
                            <input
                              type="text"
                              value={proj.name}
                              onChange={(e) => {
                                const updated = resume.projects.map(p => p.id === proj.id ? { ...p, name: e.target.value } : p);
                                updateResume({ ...resume, projects: updated });
                              }}
                              placeholder="AI Financial Forecaster"
                              className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] text-slate-400 font-semibold mb-1">Live/Repo URL</label>
                            <input
                              type="text"
                              value={proj.url}
                              onChange={(e) => {
                                const updated = resume.projects.map(p => p.id === proj.id ? { ...p, url: e.target.value } : p);
                                updateResume({ ...resume, projects: updated });
                              }}
                              placeholder="https://github.com/..."
                              className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] text-slate-400 font-semibold mb-1">Technologies Used</label>
                            <input
                              type="text"
                              value={proj.technologies}
                              onChange={(e) => {
                                const updated = resume.projects.map(p => p.id === proj.id ? { ...p, technologies: e.target.value } : p);
                                updateResume({ ...resume, projects: updated });
                              }}
                              placeholder="React, Python, FastAPI"
                              className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-xs"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] text-slate-400 font-semibold mb-1">Description / Project Impact</label>
                          <textarea
                            value={proj.description}
                            onChange={(e) => {
                              const updated = resume.projects.map(p => p.id === proj.id ? { ...p, description: e.target.value } : p);
                              updateResume({ ...resume, projects: updated });
                            }}
                            rows={3}
                            placeholder="Architected a predictive algorithm processing 1M historical records, scoring 94% prediction accuracy..."
                            className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-xs focus:outline-none"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Styling/Design Tab */}
            {activeTab === "design" && (
              <div className="space-y-5">
                <div className="border-b border-white/10 pb-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 font-display flex items-center gap-2">
                    <Palette className="w-4 h-4 text-indigo-400" /> Aesthetic Customizer
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">Control typography, palettes, and structural layouts.</p>
                </div>

                {/* Template Preset Selector */}
                <div className="space-y-2">
                  <label className="block text-xs text-slate-400 font-semibold">Select Design Preset</label>
                  <div className="grid grid-cols-2 gap-2">
                    {TEMPLATES.slice(0, 8).map((temp) => (
                      <button
                        key={temp.id}
                        type="button"
                        onClick={() => {
                          updateResume({
                            ...resume,
                            templateId: temp.id,
                            fontFamily: temp.fontFamily,
                            themeColor: temp.defaultColor
                          });
                        }}
                        className={`p-2.5 rounded-xl border text-left flex flex-col justify-between transition ${resume.templateId === temp.id ? "bg-indigo-500/20 border-indigo-500" : "bg-[#0f172a]/40 border-white/10 hover:border-white/20"}`}
                      >
                        <span className="text-xs font-bold text-slate-200">{temp.name}</span>
                        <span className="text-[10px] text-slate-400 capitalize mt-1">{temp.category} • {temp.layout}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Font Selector */}
                <div className="space-y-2">
                  <label className="block text-xs text-slate-400 font-semibold">Typography Family</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: "font-sans", label: "Inter (Sans-Serif)", font: "font-sans" },
                      { id: "font-serif", label: "Editorial (Serif)", font: "font-serif" },
                      { id: "font-mono", label: "Tech (Monospace)", font: "font-mono" }
                    ].map((fontItem) => (
                      <button
                        key={fontItem.id}
                        type="button"
                        onClick={() => updateResume({ ...resume, fontFamily: fontItem.font as any })}
                        className={`p-2 rounded-xl border text-center text-xs font-semibold ${resume.fontFamily === fontItem.font ? "bg-indigo-500/20 border-indigo-500 text-white" : "bg-[#0f172a]/40 border-white/10 text-slate-400 hover:text-white hover:bg-white/5"}`}
                      >
                        <span className={fontItem.font}>{fontItem.label.split(" ")[0]}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Font Size Selector */}
                <div className="space-y-2">
                  <label className="block text-xs text-slate-400 font-semibold">Text Scaling</label>
                  <div className="grid grid-cols-3 gap-2">
                    {["sm", "md", "lg"].map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => updateResume({ ...resume, fontSize: sz as any })}
                        className={`p-1.5 rounded-xl border text-center text-xs font-semibold capitalize ${resume.fontSize === sz ? "bg-indigo-500/20 border-indigo-500 text-white" : "bg-[#0f172a]/40 border-white/10 text-slate-400 hover:text-white hover:bg-white/5"}`}
                      >
                        {sz === "sm" ? "Compact" : sz === "md" ? "Standard" : "Spacious"}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Primary Theme Color Palette */}
                <div className="space-y-2">
                  <label className="block text-xs text-slate-400 font-semibold">Accent Branding Color</label>
                  <div className="flex flex-wrap gap-2.5">
                    {[
                      "#7c3aed", // violet
                      "#1e3a8a", // corporate navy
                      "#0f172a", // rich black
                      "#0ea5e9", // sky blue
                      "#0d9488", // teal
                      "#065f46", // forest emerald
                      "#ca8a04", // mustard gold
                      "#991b1b", // burgundy crimson
                      "#be123c", // pink rose
                      "#334155"  // slate gray
                    ].map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        onClick={() => updateResume({ ...resume, themeColor: hex })}
                        className={`w-7 h-7 rounded-full border-2 transition transform active:scale-90 ${resume.themeColor === hex ? "scale-110 shadow-lg border-white" : "border-transparent"}`}
                        style={{ backgroundColor: hex }}
                        title={hex}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* AI Tools Tab */}
            {activeTab === "ai" && (
              <div className="space-y-5">
                <div className="border-b border-slate-800 pb-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 font-display">AI Copilot Center</h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">Optimize your resume using server-side Gemini models.</p>
                </div>

                {/* ATS Auditing Tool */}
                <div className="bg-slate-900/60 border border-slate-800 rounded-lg p-4 space-y-3">
                  <div className="flex items-center gap-2 text-brand-400">
                    <Sparkles className="w-5 h-5 shrink-0 animate-pulse" />
                    <h4 className="text-xs font-bold uppercase tracking-wider">ATS Score & Audit</h4>
                  </div>
                  <p className="text-[11px] text-slate-400">Paste your target job description below to score and audit your compatibility.</p>
                  
                  <textarea
                    value={targetJD}
                    onChange={(e) => setTargetJD(e.target.value)}
                    rows={4}
                    placeholder="We are looking for a Senior Software Engineer proficient in React, Node, and TypeScript, with experience writing secure cloud database queries..."
                    className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-xs focus:outline-none"
                  />

                  <button
                    onClick={handleAIAuditATS}
                    disabled={aiLoading}
                    className="w-full py-2 bg-gradient-to-r from-brand-600 to-violet-600 hover:from-brand-500 hover:to-violet-500 text-white rounded text-xs font-bold transition flex items-center justify-center gap-1.5 disabled:opacity-40"
                  >
                    {aiLoading ? "Auditing Resume..." : "Run AI ATS Audit"}
                  </button>
                </div>
              </div>
            )}

          </div>
        </aside>

        {/* Right Preview Panel (58% Width on Desktop) */}
        <section className="flex-1 bg-transparent p-4 md:p-8 overflow-y-auto min-h-0 flex justify-center items-start border-t lg:border-t-0 border-white/10 z-10">
          <div className="w-full max-w-4xl shrink-0 my-auto">
            <div className="flex justify-between items-center mb-4 no-print px-1">
              <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                <Eye className="w-4 h-4 text-indigo-400" />
                <span>Page Preview (Scales dynamically)</span>
              </div>
              <span className="text-[10px] text-slate-500 font-mono">Format: Standard A4 Sheet</span>
            </div>
            
            <div className="shadow-2xl hover:shadow-indigo-500/5 transition duration-500 overflow-hidden">
              <ResumePreview data={resume} />
            </div>
          </div>
        </section>
      </div>

      {/* 3. AI Interactive Popups / Modals */}
      {aiDialog.open && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
            {/* Modal Header */}
            <div className="bg-slate-950 px-5 py-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2 text-brand-400">
                <Sparkles className="w-5 h-5 animate-spin-slow" />
                <h3 className="font-display font-bold text-slate-200 text-sm capitalize">
                  AI {aiDialog.type === "ats" ? "ATS Audit Results" : "Writer Assistant"}
                </h3>
              </div>
              <button
                onClick={() => setAiDialog({ ...aiDialog, open: false })}
                className="text-slate-400 hover:text-white font-mono text-sm"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 max-h-[450px] overflow-y-auto space-y-4">
              {aiLoading ? (
                <div className="py-12 flex flex-col items-center justify-center space-y-3">
                  <div className="h-10 w-10 animate-spin rounded-full border-2 border-solid border-brand-500 border-t-transparent"></div>
                  <p className="text-xs text-slate-400 font-mono animate-pulse">Running server-side Gemini 3.5...</p>
                </div>
              ) : aiDialog.type === "ats" && atsResult ? (
                <div className="space-y-4 text-xs font-sans">
                  {/* ATS Score Row */}
                  <div className="bg-slate-950 p-4 rounded-lg flex items-center justify-between border border-slate-800">
                    <div>
                      <h4 className="font-bold text-slate-300">Target Compatibility Score</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5">Based on formatting, parsing rules, and keywords.</p>
                    </div>
                    <div className={`text-2xl font-black px-4 py-2 rounded-lg ${atsResult.score >= 80 ? "bg-emerald-500/20 text-emerald-400" : atsResult.score >= 50 ? "bg-amber-500/20 text-amber-400" : "bg-rose-500/20 text-rose-400"}`}>
                      {atsResult.score}/100
                    </div>
                  </div>

                  {/* Matching & Missing Keywords */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <span className="font-bold text-emerald-400 flex items-center gap-1">✓ Matching Keywords ({atsResult.matchingKeywords.length})</span>
                      <div className="flex flex-wrap gap-1">
                        {atsResult.matchingKeywords.map((kw, i) => (
                          <span key={i} className="bg-emerald-500/10 text-emerald-300 text-[10px] px-2 py-0.5 rounded border border-emerald-500/20">{kw}</span>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <span className="font-bold text-amber-400 flex items-center gap-1">⚠ Missing Keywords ({atsResult.missingKeywords.length})</span>
                      <div className="flex flex-wrap gap-1">
                        {atsResult.missingKeywords.map((kw, i) => (
                          <span key={i} className="bg-amber-500/10 text-amber-300 text-[10px] px-2 py-0.5 rounded border border-amber-500/20">{kw}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Formatting Issues */}
                  {atsResult.formattingIssues.length > 0 && (
                    <div className="space-y-1">
                      <span className="font-bold text-rose-400 flex items-center gap-1">✕ Parsing Blockers ({atsResult.formattingIssues.length})</span>
                      <ul className="list-disc pl-4 text-slate-400 text-[11px] space-y-1">
                        {atsResult.formattingIssues.map((issue, i) => <li key={i}>{issue}</li>)}
                      </ul>
                    </div>
                  )}

                  {/* Improvement Suggestions */}
                  <div className="space-y-1">
                    <span className="font-bold text-brand-400 flex items-center gap-1">✨ Actionable AI Suggestions</span>
                    <ul className="list-disc pl-4 text-slate-300 text-[11px] space-y-1">
                      {atsResult.improvementSuggestions.map((suggestion, i) => <li key={i}>{suggestion}</li>)}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs text-slate-400">Choose one of the AI-generated candidates below to overwrite or fill your form field:</p>
                  <div className="flex flex-col gap-3">
                    {aiOptions.map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => handleApplyAISelection(opt)}
                        className="text-left p-3.5 bg-slate-950 hover:bg-slate-800/80 border border-slate-800 hover:border-brand-500 rounded-lg text-xs leading-relaxed text-slate-300 transition"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="bg-slate-950 px-5 py-3 border-t border-slate-800 flex justify-end">
              <button
                onClick={() => setAiDialog({ ...aiDialog, open: false })}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-xs font-semibold transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
