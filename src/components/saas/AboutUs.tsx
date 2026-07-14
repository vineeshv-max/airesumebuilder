import React from "react";
import { User, Code, Shield, Laptop, Mail, ExternalLink, Sparkles, Terminal, Cpu } from "lucide-react";

export const AboutUs: React.FC = () => {
  return (
    <div className="space-y-8 max-w-4xl mx-auto animate-in fade-in duration-300">
      {/* Header Banner */}
      <div>
        <h2 className="font-display font-black text-white text-xl tracking-tight leading-none">About Us & Creator Profile</h2>
        <p className="text-xs text-slate-400 mt-1.5 font-medium">
          The visionaries and engineering minds behind the AI Resume Builder platform.
        </p>
      </div>

      {/* Main Profile Showcase Card */}
      <div className="bg-gradient-to-br from-[#1e1b4b]/30 via-slate-900/50 to-slate-900/80 border border-indigo-500/20 rounded-2xl p-6 md:p-8 backdrop-blur-xl relative overflow-hidden shadow-2xl">
        {/* Abstract background blobs for a crafted aesthetic */}
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-indigo-500/10 blur-[80px] rounded-full"></div>
        <div className="absolute -bottom-16 -left-16 w-56 h-56 bg-purple-500/10 blur-[90px] rounded-full"></div>

        <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start relative z-10">
          {/* Visual Avatar / Profile Frame */}
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white shrink-0 shadow-lg border border-white/10">
            <User className="w-8 h-8 md:w-10 md:h-10 text-white" />
          </div>

          {/* Profile details */}
          <div className="space-y-4 flex-1">
            <div className="space-y-1">
              <span className="text-[9px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2.5 py-0.5 rounded font-black uppercase tracking-wider">
                Lead Creator & Developer
              </span>
              <h3 className="font-display font-black text-white text-2xl tracking-tight mt-1">
                VINEESH.V
              </h3>
              <p className="text-xs text-indigo-400 font-mono font-bold flex items-center gap-1">
                <Shield className="w-3.5 h-3.5 text-indigo-400" /> B.E CSE (CYBER SECURITY)
              </p>
            </div>

            {/* Core statement block requested by user */}
            <div className="p-4 bg-slate-950/60 rounded-xl border border-white/5 space-y-2">
              <span className="text-[10px] text-slate-500 uppercase font-mono tracking-widest flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-400" /> Mission Statement
              </span>
              <p className="text-sm md:text-base text-slate-200 font-sans leading-relaxed font-semibold">
                "Created by VINEESH.V  B.E CSE (CYBER SECURITY) , Professional websites and webapps creator"
              </p>
            </div>

            {/* Professional expertise cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3 bg-white/5 border border-white/5 rounded-xl space-y-1 flex items-start gap-2.5">
                <Laptop className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white">Full-Stack Architect</h4>
                  <p className="text-[10px] text-slate-400 leading-normal">
                    Crafting highly performant web applications, modern interfaces, and cloud-native solutions.
                  </p>
                </div>
              </div>

              <div className="p-3 bg-white/5 border border-white/5 rounded-xl space-y-1 flex items-start gap-2.5">
                <Shield className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white">Cybersecurity Mindset</h4>
                  <p className="text-[10px] text-slate-400 leading-normal">
                    Integrating elite security controls, encrypted tokens, and secure architecture into every product.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tech Stack / Frameworks Grid */}
      <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-4 backdrop-blur-xl">
        <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-300 flex items-center gap-1.5">
          <Cpu className="w-4.5 h-4.5 text-indigo-400" /> Engineering Stack & Principles
        </h3>
        
        <p className="text-xs text-slate-400 leading-relaxed">
          The AI Resume Builder is engineered using high-performance technologies to deliver standard security, real-time persistence, and sub-second compilation.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "React / Vite", desc: "Interactive Frontend" },
            { label: "Firebase / Firestore", desc: "Durable NoSQL Data" },
            { label: "Tailwind CSS", desc: "High-Fidelity Utility Design" },
            { label: "Lucide / Iconography", desc: "Crafted Vector UI Assets" }
          ].map((tech, index) => (
            <div key={index} className="p-3 bg-[#0f172a]/40 border border-white/5 rounded-xl text-center">
              <span className="block text-xs font-bold text-white">{tech.label}</span>
              <span className="block text-[9px] text-slate-500 mt-0.5">{tech.desc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Section */}
      <div className="p-6 bg-gradient-to-br from-indigo-950/20 to-purple-950/20 border border-indigo-500/20 rounded-2xl backdrop-blur-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <h4 className="font-display font-extrabold text-white text-sm">Have an ambitious project in mind?</h4>
          <p className="text-xs text-slate-400 leading-relaxed">Let's build a secure, highly scalable solution for your organization.</p>
        </div>

        <a
          href="mailto:vineeshvinil55@gmail.com"
          className="px-4 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow"
        >
          <Mail className="w-4 h-4" /> Get In Touch
        </a>
      </div>
    </div>
  );
};
