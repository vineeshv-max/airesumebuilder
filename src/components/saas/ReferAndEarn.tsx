import React, { useState } from "react";
import { Award, Share2, Copy, Check, Users, Gift, Star, BadgePercent } from "lucide-react";
import { UserProfile } from "../../types";

interface LeaderboardEntry {
  rank: number;
  name: string;
  referrals: number;
  creditsEarned: number;
}

const LEADERBOARD_DATA: LeaderboardEntry[] = [
  { rank: 1, name: "Pranav M.", referrals: 48, creditsEarned: 240 },
  { rank: 2, name: "Siddharth R.", referrals: 32, creditsEarned: 160 },
  { rank: 3, name: "Anjali S.", referrals: 24, creditsEarned: 120 },
  { rank: 4, name: "You (Candidate)", referrals: 12, creditsEarned: 60 }
];

interface ReferAndEarnProps {
  profile: UserProfile | null;
}

export const ReferAndEarn: React.FC<ReferAndEarnProps> = ({ profile }) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCoupon, setCopiedCoupon] = useState<{ [key: string]: boolean }>({});

  const userUid = profile?.uid || "candidate-uid";
  const referralLink = `${window.location.origin}/?ref=${userUid}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(referralLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCopyCoupon = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCoupon({ ...copiedCoupon, [code]: true });
    setTimeout(() => setCopiedCoupon({ ...copiedCoupon, [code]: false }), 2000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header Banner */}
      <div>
        <h2 className="font-display font-black text-white text-xl tracking-tight leading-none">Refer & Earn Program</h2>
        <p className="text-xs text-slate-400 mt-1.5 font-medium">Earn 5 free AI Credits for every developer friend you invite who signs up.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Referral Link & Stats Card */}
        <div className="md:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl space-y-5 flex flex-col justify-between">
          <div className="space-y-3">
            <h3 className="font-display font-extrabold text-white text-sm flex items-center gap-1.5"><Gift className="w-5 h-5 text-indigo-400" /> Share Referral Link</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Copy and share your unique referral link below. When peers join, both of you are instantly credited with 5 AI Credits in your wallet!</p>
            
            <div className="flex bg-slate-950/80 border border-white/10 rounded-xl overflow-hidden p-1 gap-2 items-center">
              <input
                type="text"
                readOnly
                value={referralLink}
                className="bg-transparent border-none focus:outline-none flex-1 text-xs px-3 text-indigo-300 font-mono select-all"
              />
              <button
                onClick={handleCopyLink}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition shrink-0 ${copiedLink ? "bg-emerald-500 text-white" : "bg-indigo-500 hover:bg-indigo-600 text-white"}`}
              >
                {copiedLink ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5 text-center">
            <div className="p-3 bg-[#0f172a]/30 border border-white/5 rounded-xl">
              <span className="text-[10px] text-slate-500 uppercase font-mono">My Invites</span>
              <p className="text-lg font-black text-white mt-1">12</p>
            </div>
            <div className="p-3 bg-[#0f172a]/30 border border-white/5 rounded-xl">
              <span className="text-[10px] text-slate-500 uppercase font-mono">Credits Gained</span>
              <p className="text-lg font-black text-indigo-400 mt-1">60</p>
            </div>
            <div className="p-3 bg-[#0f172a]/30 border border-white/5 rounded-xl">
              <span className="text-[10px] text-slate-500 uppercase font-mono">Active Ranking</span>
              <p className="text-lg font-black text-emerald-400 mt-1">#4</p>
            </div>
          </div>
        </div>

        {/* Coupon Codes List */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-xl space-y-4 h-fit">
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-300 flex items-center gap-1.5"><BadgePercent className="w-4 h-4 text-indigo-400" /> Checkout Coupons</h3>
          <p className="text-[11px] text-slate-400">Apply these verified promo codes during checkout to claim discounts:</p>
          
          <div className="space-y-2.5">
            {[
              { code: "STUDENT50", disc: "50% Student Discount" },
              { code: "LAUNCH50", disc: "50% Launch Promo" },
              { code: "FESTIVAL30", disc: "30% Festival discount" }
            ].map(cp => (
              <div key={cp.code} className="p-3 bg-[#0f172a]/40 border border-dashed border-white/10 rounded-xl flex items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-xs font-black text-indigo-400 uppercase tracking-wider">{cp.code}</span>
                  <p className="text-[9px] text-slate-500">{cp.disc}</p>
                </div>

                <button
                  onClick={() => handleCopyCoupon(cp.code)}
                  className={`px-3 py-1 text-[10px] font-bold rounded-lg border transition ${copiedCoupon[cp.code] ? "bg-emerald-500/20 border-emerald-500/30 text-emerald-400" : "bg-white/5 border-white/10 text-slate-300 hover:text-white"}`}
                >
                  {copiedCoupon[cp.code] ? "Copied" : "Copy"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Invites Leaderboard */}
      <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-3.5 backdrop-blur-xl">
        <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-300 flex items-center gap-1.5"><Award className="w-4.5 h-4.5 text-indigo-400" /> Leaderboard (Invitations)</h3>
        
        <div className="space-y-2">
          {LEADERBOARD_DATA.map(user => (
            <div 
              key={user.rank} 
              className={`p-3 rounded-xl flex items-center justify-between text-xs font-medium border ${user.name.includes("You") ? "bg-indigo-500/10 border-indigo-500/30" : "bg-[#0f172a]/40 border-white/5"}`}
            >
              <div className="flex items-center gap-3">
                <span className={`font-mono font-bold w-6 text-center ${user.rank === 1 ? "text-amber-400" : user.rank === 2 ? "text-slate-400" : "text-slate-500"}`}>{user.rank}</span>
                <span className={user.name.includes("You") ? "text-indigo-300 font-bold" : "text-white"}>{user.name}</span>
              </div>
              
              <div className="flex items-center gap-6">
                <span className="text-slate-400"><span className="text-white font-bold">{user.referrals}</span> invites</span>
                <span className="text-indigo-400 font-bold">+{user.creditsEarned} Credits</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
