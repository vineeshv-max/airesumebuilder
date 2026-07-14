import React from "react";
import { Scale, AlertTriangle, ShieldCheck, HelpCircle, FileText, Sparkles, BookOpen } from "lucide-react";

export const TermsConditions: React.FC = () => {
  return (
    <div className="space-y-8 max-w-4xl mx-auto animate-in fade-in duration-300" id="terms-root">
      {/* Header Banner */}
      <div>
        <h2 className="font-display font-black text-white text-xl tracking-tight leading-none" id="terms-header-title">
          Terms & Conditions
        </h2>
        <p className="text-xs text-slate-400 mt-1.5 font-medium" id="terms-header-sub">
          Effective Date: July 14, 2026. Please read these terms carefully before utilizing our generative resume builder systems.
        </p>
      </div>

      {/* Intro block */}
      <div className="bg-gradient-to-br from-indigo-950/20 to-slate-900/40 border border-indigo-500/10 rounded-2xl p-6 backdrop-blur-xl relative overflow-hidden" id="terms-intro-card">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-2xl rounded-full"></div>
        <div className="flex gap-4 items-start relative z-10">
          <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20 shrink-0">
            <Scale className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="font-display font-bold text-white text-sm">Agreement of Service</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              By registering an account, purchasing AI credits, or compiling resumes on this platform, you explicitly agree to comply with our code of conduct, payment rules, and service boundaries. These terms bind you legally and constitute a full-scale service agreement between you and the lead developer, VINEESH.V.
            </p>
          </div>
        </div>
      </div>

      {/* Main Core Terms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="terms-summary-grid">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-xl space-y-2.5">
          <Sparkles className="w-5 h-5 text-indigo-400" />
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">AI Credit Policy</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            AI credits represent digital platform licensing units used to run audits and compile documents. Credits have no cash conversion values, cannot be traded between different profiles, and are subject to expiration rules on legacy accounts.
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-xl space-y-2.5">
          <ShieldCheck className="w-5 h-5 text-indigo-400" />
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Account Security</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            You are entirely responsible for maintaining the privacy of your Firebase session auth credentials. Any platform actions, subscription purchases, or credit deductions initiated from your login context will be attributed solely to your profile.
          </p>
        </div>
      </div>

      {/* Detailed Sections */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl space-y-6" id="terms-detailed-breakdown">
        <div className="border-b border-white/5 pb-3">
          <h3 className="font-display font-extrabold text-white text-sm flex items-center gap-2">
            <FileText className="w-4 h-4 text-indigo-400" /> Terms of Service Breakdown
          </h3>
        </div>

        <div className="space-y-5 text-xs text-slate-300 leading-relaxed">
          <div className="space-y-1.5">
            <h4 className="font-bold text-white text-[13px]">1. Permissible Platform Use</h4>
            <p>
              Users are allowed to build, edit, and download resumes, cover letters, and career roadmaps for personal job searches. You are strictly prohibited from utilizing bots, scraper scripts, or automatic query-loops to abuse our Gemini AI integration or degrade the experience for other developers in the Career Lounge.
            </p>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-bold text-white text-[13px]">2. Output Quality & AI Limitations</h4>
            <p>
              Our automated audits and suggestions are powered by modern AI LLMs. While we design custom optimization filters, we do not guarantee specific recruitment outcomes, hiring calls, or resume acceptance by external third-party ATS parsers. The ultimate validation of factual accuracy in employment histories lies solely on the candidate.
            </p>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-bold text-white text-[13px]">3. Refund Policy</h4>
            <p>
              Purchases of AI Credit bundles, premium store bundles, and PDF export single unlock sessions represent instant digital deliveries. Due to immediate compute resources consumed by the server compiler upon generation, all Stripe transactions and credit conversions are final and non-refundable.
            </p>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-bold text-white text-[13px]">4. Governing Law & Developer Intellectual Property</h4>
            <p>
              All proprietary code templates, UX styles, database configurations, and graphic components are protected under developer copyright belonging to VINEESH.V. Any unauthorized cloning, visual mirroring, or decompiling of the application is strictly prohibited under local copyright frameworks.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
