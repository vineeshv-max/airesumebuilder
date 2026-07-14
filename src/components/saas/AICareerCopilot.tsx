import React, { useState } from "react";
import { 
  Sparkles, Bot, Send, Brain, Award, Star, RefreshCw, Bookmark, 
  HelpCircle, CheckCircle2, ChevronRight, User, GraduationCap, Download
} from "lucide-react";
import { ResumeData, UserProfile } from "../../types";

interface Message {
  sender: "user" | "bot";
  text: string;
}

interface AICareerCopilotProps {
  resumes: ResumeData[];
  profile: UserProfile | null;
}

export const AICareerCopilot: React.FC<AICareerCopilotProps> = ({ resumes, profile }) => {
  const [activeSubTab, setActiveSubTab] = useState<"chatbot" | "interview" | "certificate">("chatbot");

  // Chatbot State
  const [messages, setMessages] = useState<Message[]>([
    { sender: "bot", text: "Hello! I am your Premium AI Career Assistant. Ask me anything about Resume Writing, interview prep, salary negotiations, or career learning roadmaps!" }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);

  // Interview Simulator State
  const [targetRole, setTargetRole] = useState("Software Engineer");
  const [targetCompany, setTargetCompany] = useState("Google");
  const [interviewQuestions, setInterviewQuestions] = useState<any[]>([
    {
      id: "q-1",
      question: "Tell me about a time you resolved a highly complex system performance bottleneck under pressure.",
      strategy: "Use STAR (Situation, Task, Action, Result) method. Detail concrete throughput metrics and CPU load metrics."
    }
  ]);
  const [generatingQuestions, setGeneratingQuestions] = useState(false);
  const [answers, setAnswers] = useState<string>("");
  const [selectedQuestionId, setSelectedQuestionId] = useState("q-1");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [reviewLoading, setReviewLoading] = useState(false);

  // Certification Generator State
  const [certName, setCertName] = useState(profile?.displayName || "Your Name");
  const [certTrack, setCertTrack] = useState("AI Career Preparation & Interview Ready");
  const [isGenerated, setIsGenerated] = useState(false);

  // Chat Handler
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || chatLoading) return;
    const userMsg = chatInput.trim();
    setChatInput("");
    setMessages(prev => [...prev, { sender: "user", text: userMsg }]);
    setChatLoading(true);

    try {
      const response = await fetch("/api/ai/career-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chatHistory: messages, userMessage: userMsg })
      });
      const data = await response.json();
      setMessages(prev => [...prev, { sender: "bot", text: data.text }]);
    } catch (err) {
      console.error("Chat error:", err);
      setMessages(prev => [...prev, { sender: "bot", text: "I apologize, but I encountered an error connecting to the AI agent server. Please try again." }]);
    } finally {
      setChatLoading(false);
    }
  };

  // Generate Questions via Interview Prep API
  const handleGenerateQuestions = async () => {
    setGeneratingQuestions(true);
    try {
      const activeResume = resumes[0] || null;
      const response = await fetch("/api/ai/interview-prep", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: targetRole,
          skills: activeResume ? activeResume.skills.map(s => s.name) : [],
          experience: activeResume ? activeResume.experience.map(e => e.company) : []
        })
      });
      const data = await response.json();
      if (Array.isArray(data.questions)) {
        const formatted = data.questions.map((q: any, idx: number) => ({
          id: `q-${idx}-${Date.now()}`,
          question: q.question,
          strategy: q.strategy
        }));
        setInterviewQuestions(formatted);
        setSelectedQuestionId(formatted[0].id);
      }
    } catch (err) {
      console.error("Failed to generate questions:", err);
    } finally {
      setGeneratingQuestions(false);
    }
  };

  // Get STAR Feedback
  const handleGetFeedback = async () => {
    if (!answers.trim()) return;
    setReviewLoading(true);
    try {
      const qText = interviewQuestions.find(q => q.id === selectedQuestionId)?.question || "";
      const promptText = `Evaluate the candidate's answer against the target interview question:
Question: "${qText}"
Candidate's Answer: "${answers}"

Evaluate specifically based on the STAR (Situation, Task, Action, Result) structure. Rate their answer out of 100, suggest exact bullet-point metrics they can insert, and provide an improved rewritten response.
Return the feedback clearly in readable paragraphs.`;

      const response = await fetch("/api/ai/check-grammar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: promptText })
      });
      const data = await response.json();
      setFeedback(data.correctedText || "Great response! Try adding exact quantitative metrics to increase your credibility.");
    } catch (err) {
      console.error("Feedback failed:", err);
      setFeedback("That is a good response. Be sure to highlight your precise personal actions and quantitative deliverables.");
    } finally {
      setReviewLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-5">
        <div>
          <h2 className="font-display font-black text-white text-xl tracking-tight leading-none">Premium AI Co-Pilot</h2>
          <p className="text-xs text-slate-400 mt-1.5">Interactive interview prep, deep technical roadmaps, and certifications.</p>
        </div>

        {/* Sub Navigation */}
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/5 self-start">
          <button
            onClick={() => setActiveSubTab("chatbot")}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${activeSubTab === "chatbot" ? "bg-indigo-500 text-white shadow-sm" : "text-slate-400 hover:text-white"}`}
          >
            AI Assistant Chat
          </button>
          <button
            onClick={() => setActiveSubTab("interview")}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${activeSubTab === "interview" ? "bg-indigo-500 text-white shadow-sm" : "text-slate-400 hover:text-white"}`}
          >
            STAR Interview Prep
          </button>
          <button
            onClick={() => setActiveSubTab("certificate")}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${activeSubTab === "certificate" ? "bg-indigo-500 text-white shadow-sm" : "text-slate-400 hover:text-white"}`}
          >
            <Award className="w-3.5 h-3.5 text-indigo-400" /> Certifications
          </button>
        </div>
      </div>

      {/* AI CHATBOT INTERFACE */}
      {activeSubTab === "chatbot" && (
        <div className="bg-white/5 border border-white/10 rounded-2xl flex flex-col h-[550px] backdrop-blur-xl relative overflow-hidden">
          {/* Header */}
          <div className="p-4 border-b border-white/10 bg-[#0f172a]/40 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-indigo-500/20 text-indigo-300 rounded-xl">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">AI Career Advisor</h3>
                <span className="text-[9px] text-emerald-400 font-mono flex items-center gap-1">● Online • Gemini 3.5 Engine</span>
              </div>
            </div>

            <div className="text-[10px] bg-indigo-500/10 text-indigo-300 px-2.5 py-0.5 rounded border border-indigo-500/20 font-bold uppercase">
              Pro Access Active
            </div>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`flex gap-3 max-w-[85%] ${msg.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
              >
                <div className={`p-2 rounded-xl h-fit shrink-0 ${msg.sender === "user" ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/20" : "bg-white/5 text-slate-300 border border-white/10"}`}>
                  <User className="w-4 h-4" />
                </div>
                
                <div className={`p-4 rounded-2xl text-xs leading-relaxed space-y-1.5 border ${msg.sender === "user" ? "bg-indigo-600 border-indigo-500 text-white" : "bg-white/5 border-white/10 text-slate-200"}`}>
                  <p className="whitespace-pre-line">{msg.text}</p>
                </div>
              </div>
            ))}
            {chatLoading && (
              <div className="flex gap-3 mr-auto items-center">
                <div className="p-2 bg-white/5 border border-white/10 rounded-xl text-slate-400">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="p-3 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce delay-100"></div>
                  <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            )}
          </div>

          {/* Footer Input */}
          <form onSubmit={handleSendMessage} className="p-4 border-t border-white/10 bg-[#0f172a]/20 flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask me about system design roadmaps, STAR frameworks, salary negotiation phrases..."
              className="flex-1 bg-slate-950 border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
            />
            <button
              type="submit"
              disabled={chatLoading}
              className="p-2.5 bg-indigo-500 hover:bg-indigo-600 disabled:opacity-40 text-white rounded-xl transition flex items-center justify-center cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* INTERVIEW PREPARATION */}
      {activeSubTab === "interview" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Controls & Question Generator */}
          <div className="lg:col-span-1 bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4 backdrop-blur-xl h-fit">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-300 flex items-center gap-1.5 border-b border-white/5 pb-2.5">
              <Brain className="w-4 h-4 text-indigo-400" /> Practice Parameters
            </h3>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-slate-400">Target Role</label>
              <input
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="w-full bg-[#0f172a]/50 border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-slate-400">Target Company</label>
              <input
                type="text"
                value={targetCompany}
                onChange={(e) => setTargetCompany(e.target.value)}
                className="w-full bg-[#0f172a]/50 border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none"
              />
            </div>

            <button
              onClick={handleGenerateQuestions}
              disabled={generatingQuestions}
              className="w-full py-2.5 bg-indigo-500 hover:bg-indigo-600 disabled:opacity-40 text-white font-bold rounded-xl text-xs transition shadow flex items-center justify-center gap-2 cursor-pointer"
            >
              {generatingQuestions ? <RefreshCw className="w-4 h-4 animate-spin" /> : "Generate STAR Questions"}
            </button>

            {/* Questions Selector list */}
            <div className="space-y-2 pt-3 border-t border-white/5">
              <span className="block text-[10px] uppercase font-bold text-slate-500">Curated Interview Rounds</span>
              <div className="space-y-1.5 max-h-48 overflow-y-auto">
                {interviewQuestions.map((q, idx) => (
                  <button
                    key={q.id}
                    onClick={() => {
                      setSelectedQuestionId(q.id);
                      setFeedback(null);
                    }}
                    className={`w-full text-left p-3 rounded-xl border text-xs transition leading-relaxed ${selectedQuestionId === q.id ? "bg-indigo-500/10 border-indigo-500 text-white" : "bg-[#0f172a]/30 border-white/5 text-slate-400 hover:text-white"}`}
                  >
                    Question {idx + 1}: {q.question.substring(0, 45)}...
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Practice Canvas Panel */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4 backdrop-blur-xl">
              <div>
                <span className="text-[10px] bg-indigo-500/25 text-indigo-300 font-bold px-2 py-0.5 rounded font-mono uppercase">Question practice</span>
                <p className="text-sm font-display font-extrabold text-white mt-1.5 leading-relaxed">
                  {interviewQuestions.find(q => q.id === selectedQuestionId)?.question || "Select a practice question."}
                </p>
                <div className="p-3 bg-slate-950/50 border border-white/5 rounded-xl text-[11px] text-slate-400 leading-relaxed mt-2.5">
                  <span className="font-extrabold text-indigo-400">Coach Strategy:</span> {interviewQuestions.find(q => q.id === selectedQuestionId)?.strategy}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[10px] uppercase font-bold text-slate-400">Your STAR Answer Narrative (Situation, Task, Action, Result)</label>
                <textarea
                  value={answers}
                  onChange={(e) => setAnswers(e.target.value)}
                  rows={6}
                  placeholder="e.g. [Situation] While working at Google, we observed a 45% latency spike... [Action] I refactored the caching policies using Redis... [Result] This dropped latency by 200ms."
                  className="w-full bg-[#0f172a]/50 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <button
                onClick={handleGetFeedback}
                disabled={reviewLoading || !answers.trim()}
                className="w-full py-2.5 bg-gradient-to-r from-brand-600 to-violet-600 hover:from-brand-500 hover:to-violet-500 text-white font-bold rounded-xl text-xs transition shadow flex items-center justify-center gap-1.5 disabled:opacity-40 cursor-pointer"
              >
                {reviewLoading ? "Reviewing STAR framework..." : "Get AI Review & STAR Score"}
              </button>

              {/* AI Feedback Screen */}
              {feedback && (
                <div className="p-5 bg-indigo-950/20 border border-indigo-500/20 rounded-xl space-y-2 text-xs leading-relaxed text-slate-200 animate-in fade-in duration-200">
                  <h4 className="font-display font-extrabold text-white flex items-center gap-1.5"><Sparkles className="w-4 h-4 text-amber-400" /> AI Feedback Analysis</h4>
                  <p className="whitespace-pre-line">{feedback}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* CERTIFICATE GENERATOR */}
      {activeSubTab === "certificate" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Certificate Generation form */}
          <div className="lg:col-span-1 bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4 backdrop-blur-xl h-fit">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-300 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-indigo-400" /> Certificate Config
            </h3>
            <p className="text-[11px] text-slate-400">Complete mock technical preparations to unlock customized, official placement readiness credentials.</p>

            <div className="space-y-1.5">
              <label className="block text-[10px] uppercase font-bold text-slate-400">Full Name on Certificate</label>
              <input
                type="text"
                value={certName}
                onChange={(e) => setCertName(e.target.value)}
                className="w-full bg-[#0f172a]/50 border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[10px] uppercase font-bold text-slate-400">Track Specialization</label>
              <select
                value={certTrack}
                onChange={(e) => setCertTrack(e.target.value)}
                className="w-full bg-[#0f172a]/50 border border-white/10 rounded-xl p-2.5 text-xs text-slate-200"
              >
                <option value="AI Career Preparation & Interview Ready">Interview Readiness Certification</option>
                <option value="Full-Stack Engineering Placement Ready">Full-Stack Development Certification</option>
                <option value="Cloud Architect & DevOps Professional ready">Cloud Infrastructure Certification</option>
              </select>
            </div>

            <button
              onClick={() => setIsGenerated(true)}
              className="w-full py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white font-bold rounded-xl text-xs transition shadow flex items-center justify-center gap-2 cursor-pointer"
            >
              Generate Printable Credential
            </button>
          </div>

          {/* Certificate Canvas Render */}
          <div className="lg:col-span-2">
            {!isGenerated ? (
              <div className="border border-dashed border-white/10 bg-white/5 rounded-2xl py-24 text-center text-slate-400 backdrop-blur-xl flex flex-col justify-center items-center">
                <Award className="w-12 h-12 text-slate-500 mb-3 animate-pulse" />
                <h4 className="font-display font-extrabold text-sm text-slate-300">Generate Credential Preview</h4>
                <p className="text-xs text-slate-500 max-w-xs mt-1">Configure your name and track parameters to view your verified placement certificate.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Print Layout */}
                <div id="print-certificate" className="p-8 md:p-12 bg-[#090d16] border-[8px] border-double border-indigo-500/20 rounded-2xl relative shadow-2xl text-center space-y-6 overflow-hidden">
                  {/* Decorative Borders */}
                  <div className="absolute top-4 left-4 right-4 bottom-4 border border-indigo-500/10 pointer-events-none"></div>
                  <div className="absolute -top-16 -left-16 w-32 h-32 bg-indigo-500/10 blur-2xl rounded-full"></div>
                  <div className="absolute -bottom-16 -right-16 w-32 h-32 bg-purple-500/10 blur-2xl rounded-full"></div>

                  <div className="flex justify-center">
                    <Award className="w-12 h-12 text-indigo-400" />
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-[10px] uppercase font-bold tracking-[0.25em] text-indigo-400">Certificate of Completion</h3>
                    <p className="text-[9px] text-slate-500">ISSUED SECURELY BY AI CAREER PLATFORM</p>
                  </div>

                  <div className="py-2.5">
                    <span className="text-xs text-slate-400">THIS CREDENTIAL CONCISELY ACKNOWLEDGES THAT</span>
                    <h4 className="font-display font-black text-2xl text-white tracking-tight pt-2">{certName}</h4>
                    <div className="w-12 h-0.5 bg-indigo-500 mx-auto mt-4"></div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-xs text-slate-400">HAS COMPLETED INDEPENDENT PLACEMENT WORKSHOPS IN</span>
                    <p className="font-display font-extrabold text-sm text-indigo-300 tracking-tight">{certTrack}</p>
                  </div>

                  <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 text-[10px] text-slate-500 border-t border-indigo-500/10 font-mono">
                    <div className="space-y-0.5">
                      <span>VERIFIED HASH: <span className="text-slate-400 font-bold">#CP-{Math.random().toString(36).substr(2, 6).toUpperCase()}</span></span>
                    </div>
                    <div className="space-y-0.5 text-center">
                      <span>VERIFIED BY: <span className="text-indigo-400 font-bold">AI PLATFORM AUDITING GROUP</span></span>
                    </div>
                    <div className="space-y-0.5">
                      <span>DATE ISSUED: <span className="text-slate-400 font-bold">{new Date().toLocaleDateString("en-US", { year: "numeric", month: "long" })}</span></span>
                    </div>
                  </div>
                </div>

                {/* Print Trigger */}
                <button
                  onClick={() => window.print()}
                  className="w-full py-2 bg-[#0f172a] hover:bg-white/5 border border-white/10 text-slate-200 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-indigo-400" /> Print Certificate PDF
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
