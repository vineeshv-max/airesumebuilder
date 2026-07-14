import React from "react";
import { Shield, Lock, Eye, EyeOff, CheckCircle, HelpCircle, FileText, Globe } from "lucide-react";

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="space-y-8 max-w-4xl mx-auto animate-in fade-in duration-300" id="privacy-policy-root">
      {/* Header Banner */}
      <div>
        <h2 className="font-display font-black text-white text-xl tracking-tight leading-none" id="privacy-header-title">
          Privacy Policy
        </h2>
        <p className="text-xs text-slate-400 mt-1.5 font-medium" id="privacy-header-sub">
          Effective Date: July 14, 2026. Learn how we safeguard your personal data, resume records, and AI credentials.
        </p>
      </div>

      {/* Main Privacy Core Statement */}
      <div className="bg-gradient-to-br from-indigo-950/20 to-slate-900/40 border border-indigo-500/10 rounded-2xl p-6 backdrop-blur-xl relative overflow-hidden" id="privacy-intro-card">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-2xl rounded-full"></div>
        <div className="flex gap-4 items-start relative z-10">
          <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20 shrink-0">
            <Shield className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="font-display font-bold text-white text-sm">Our Privacy Promise</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              We believe your career history is strictly confidential. We do not sell your personal data, resume drafts, or contact information to recruiters, advertising partners, or external brokers. Every document you compile in our system is private by default and hosted in enterprise-secure cloud infrastructure.
            </p>
          </div>
        </div>
      </div>

      {/* Core Privacy Sections */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="privacy-summary-pillars">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-xl space-y-2.5">
          <Lock className="w-5 h-5 text-indigo-400" />
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Secure Storage</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Your data is stored using high-grade Firestore systems with active security rules. Only your authenticated user account has direct read/write permissions for your custom-built resumes.
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-xl space-y-2.5">
          <Eye className="w-5 h-5 text-indigo-400" />
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Zero AI Training Use</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            We use Google Gemini APIs for ATS optimization and Cover Letter compilation. Your inputs are transmitted via secure API calls and are **never** used to train commercial foundation LLMs.
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-xl space-y-2.5">
          <Globe className="w-5 h-5 text-indigo-400" />
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Your Control</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            You hold total authorship. You can delete individual documents, wipe your portfolio cache, or terminate your complete profile instantly from the billing/settings console at any time.
          </p>
        </div>
      </div>

      {/* Full Content Breakdown */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl space-y-6" id="privacy-detailed-breakdown">
        <div className="border-b border-white/5 pb-3">
          <h3 className="font-display font-extrabold text-white text-sm flex items-center gap-2">
            <FileText className="w-4 h-4 text-indigo-400" /> Detailed Privacy Disclosures
          </h3>
        </div>

        <div className="space-y-5 text-xs text-slate-300 leading-relaxed">
          <div className="space-y-1.5">
            <h4 className="font-bold text-white text-[13px]">1. Data We Collect</h4>
            <p>
              When you use our platform, we collect information essential to operate your profile and generate your documents:
            </p>
            <ul className="list-disc pl-5 space-y-1 mt-1 text-slate-400">
              <li><strong>Profile Data</strong>: Your name, email address, and profile picture (supplied during secure Auth registration).</li>
              <li><strong>Resume Content</strong>: Contact info, work history, milestones, skills, and metrics that you actively input to generate documents.</li>
              <li><strong>Transaction Data</strong>: Local billing logs, subscriptions status, and token credit history linked to your unique user ID.</li>
            </ul>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-bold text-white text-[13px]">2. How We Use Your Data</h4>
            <p>
              Your data is accessed exclusively to fulfill requested application services:
            </p>
            <ul className="list-disc pl-5 space-y-1 mt-1 text-slate-400">
              <li>Generating polished resume outputs and dynamic cover letters using secure prompt logic.</li>
              <li>Facilitating referral calculations, leaderboard points, and priority token deposits.</li>
              <li>Responding to support tickets, system feedback forms, and technical troubleshooting requests.</li>
            </ul>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-bold text-white text-[13px]">3. Data Sharing & Third-Party Processors</h4>
            <p>
              We restrict third-party access to the absolute minimum required for operations:
            </p>
            <ul className="list-disc pl-5 space-y-1 mt-1 text-slate-400">
              <li><strong>Google Firebase</strong>: Handles authentication and core NoSQL document hosting with strict firewall security.</li>
              <li><strong>Stripe</strong>: Manages secure checkout operations. We do not receive, store, or view your credit card details.</li>
              <li><strong>Google Gemini API</strong>: Processes AI ATS audits and summaries. Content is cleared from processing registers immediately post-query.</li>
            </ul>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-bold text-white text-[13px]">4. Contact Our Data Compliance Team</h4>
            <p>
              If you have any questions about this Privacy Policy, wish to extract a backup JSON of your storage nodes, or request a complete permanent account purging, please write to our Lead Developer team via the <strong>Contact Us</strong> form or directly at <span className="text-indigo-400 font-mono font-bold">vineeshvinil55@gmail.com</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
