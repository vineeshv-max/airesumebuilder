import React, { useState } from "react";
import { Mail, Send, CheckCircle2, Shield, Sparkles, MessageSquare, HelpCircle, Phone, MapPin } from "lucide-react";

export const ContactUs: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("general");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setIsSubmitting(true);
    // Simulate API storage / transport lag
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto animate-in fade-in duration-300" id="contact-root">
      {/* Header Banner */}
      <div>
        <h2 className="font-display font-black text-white text-xl tracking-tight leading-none" id="contact-header-title">
          Contact Us
        </h2>
        <p className="text-xs text-slate-400 mt-1.5 font-medium" id="contact-header-sub">
          Have queries about custom templates, payments, or corporate referral bundles? Reach out directly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="contact-body-grid">
        {/* Contact Form Block */}
        <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-5 md:p-6 backdrop-blur-xl space-y-5">
          <div className="border-b border-white/5 pb-2.5">
            <h3 className="font-display font-extrabold text-white text-sm">Send a Secure Message</h3>
            <p className="text-[10px] text-slate-400">Our support engineers and developer lead review messages on standard business schedules.</p>
          </div>

          {isSubmitted && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs flex items-center gap-2 animate-in slide-in-from-top-2 duration-200">
              <CheckCircle2 className="w-4.5 h-4.5 shrink-0" />
              <div>
                <span className="font-bold">Message Transmitted!</span> Thank you for your inquiry. We will contact you within 24 hours.
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Your Name*</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full bg-[#0f172a]/50 border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-indigo-500/80 transition"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Email Address*</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. rahul@example.com"
                  className="w-full bg-[#0f172a]/50 border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-indigo-500/80 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Inquiry Category*</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-[#0f172a]/50 border border-white/10 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500/80"
              >
                <option value="general">General Support / Inquiries</option>
                <option value="billing">Payment & Credit Wallet Issues</option>
                <option value="partnership">Sponsorship & Referral Partnerships</option>
                <option value="custom">Custom Webapp Creation Requests</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Your Message Content*</label>
              <textarea
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your detailed query, feedback, or custom project outline here..."
                className="w-full bg-[#0f172a]/50 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-indigo-500/80 transition"
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2.5 bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-500/50 text-white rounded-xl text-xs font-bold transition flex items-center gap-2 shadow"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Transmitting...
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" /> Dispatch Query
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Contact info sidebar */}
        <div className="space-y-6" id="contact-info-sidebar">
          {/* Creator card */}
          <div className="bg-gradient-to-br from-[#1e1b4b]/20 to-slate-900/60 border border-indigo-500/10 rounded-2xl p-5 space-y-4 relative overflow-hidden">
            <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/5 blur-[50px] rounded-full"></div>
            
            <div className="space-y-1">
              <span className="text-[8px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/20 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                Direct Contact
              </span>
              <h4 className="font-display font-extrabold text-white text-sm flex items-center gap-1.5 pt-1">
                <Shield className="w-4.5 h-4.5 text-indigo-400" /> Platform Developer
              </h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Need specialized web solutions or secure business portals? Hire our main creator.
              </p>
            </div>

            <div className="space-y-3 pt-2 text-xs font-mono">
              <div className="flex items-center gap-2.5 text-slate-300">
                <Mail className="w-4 h-4 text-indigo-400" />
                <span className="select-all">vineeshvinil55@gmail.com</span>
              </div>
              
              <div className="flex items-center gap-2.5 text-slate-300">
                <Phone className="w-4 h-4 text-indigo-400" />
                <span>Available Online</span>
              </div>

              <div className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <span>B.E CSE (CYBER SECURITY)<br />India</span>
              </div>
            </div>
          </div>

          {/* Quick statement */}
          <div className="p-4 bg-white/5 border border-white/5 rounded-xl text-center space-y-1">
            <span className="text-[9px] text-indigo-400 font-mono font-bold uppercase tracking-widest block">Quality Assurance</span>
            <p className="text-[10px] text-slate-400 leading-normal">
              Every system is audited for performance constraints, secure data protocols, and optimal responsive designs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
