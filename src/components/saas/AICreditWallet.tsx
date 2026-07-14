import React, { useState } from "react";
import { 
  CreditCard, Wallet, Plus, ArrowUpRight, ArrowDownLeft, ShieldCheck, 
  HelpCircle, CheckCircle2, QrCode, Heart, Coffee, Star 
} from "lucide-react";
import { UserProfile } from "../../types";

interface Transaction {
  id: string;
  type: "credit" | "debit";
  amount: number;
  description: string;
  date: string;
}

const LEDGER_HISTORY: Transaction[] = [
  { id: "tx-1", type: "credit", amount: 60, description: "Referral Invite Reward", date: "July 12, 2026" },
  { id: "tx-2", type: "debit", amount: 5, description: "AI ATS Optimization audit", date: "July 10, 2026" },
  { id: "tx-3", type: "debit", amount: 2, description: "Cover Letter document generation", date: "July 08, 2026" },
  { id: "tx-4", type: "credit", amount: 20, description: "Initial signup bonus", date: "July 06, 2026" }
];

interface AICreditWalletProps {
  profile: UserProfile | null;
  onRefreshProfile?: () => void;
}

export const AICreditWallet: React.FC<AICreditWalletProps> = ({ profile, onRefreshProfile }) => {
  const [transactions, setTransactions] = useState<Transaction[]>(LEDGER_HISTORY);
  
  // Checkout states
  const [buyingPack, setBuyingPack] = useState<any | null>(null);
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [showQR, setShowQR] = useState(false);

  const packs = [
    { title: "SaaS Starter pack", count: 100, price: 4.99, desc: "Perfect for a single application sprint." },
    { title: "Career Hacker Pack", count: 500, price: 14.99, desc: "Best value for active jobs search and audits." },
    { title: "Elite Placement Pack", count: 1000, price: 24.99, desc: "Corporate recruitment standard." }
  ];

  const handleBuyClick = (pack: any) => {
    setBuyingPack(pack);
    setCheckoutDone(false);
  };

  const handleSimulatePayment = () => {
    if (!buyingPack) return;
    setCheckoutDone(true);
    
    // Simulate updating credits local array
    const newTx: Transaction = {
      id: `tx-new-${Date.now()}`,
      type: "credit",
      amount: buyingPack.count,
      description: `Purchased ${buyingPack.title}`,
      date: "Just now"
    };
    setTransactions([newTx, ...transactions]);

    if (onRefreshProfile) {
      setTimeout(() => onRefreshProfile(), 1500);
    }
    setTimeout(() => {
      setBuyingPack(null);
    }, 1500);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-5">
        <div>
          <h2 className="font-display font-black text-white text-xl tracking-tight leading-none">AI Credit Wallet</h2>
          <p className="text-xs text-slate-400 mt-1.5 font-medium">Verify credit balances, purchase priority packages, and explore donations.</p>
        </div>

        <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-2xl">
          <Wallet className="w-5 h-5 text-indigo-400" />
          <div>
            <span className="text-[10px] text-slate-500 uppercase font-mono">Available Balance</span>
            <p className="text-sm font-black text-white">{profile?.subscriptionPlan === "premium" ? "Unlimited" : `${profile?.credits || 0} Credits`}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Credits Purchase Blocks */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {packs.map(p => (
              <div key={p.count} className="p-5 bg-white/5 border border-white/10 rounded-2xl flex flex-col justify-between space-y-4 hover:border-indigo-500/30 transition shadow-lg backdrop-blur-xl relative">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-500">{p.title}</span>
                  <h4 className="text-xl font-black text-white">{p.count} Credits</h4>
                  <p className="text-[11px] text-slate-400 leading-normal pt-1">{p.desc}</p>
                </div>

                <div className="space-y-2 pt-2 border-t border-white/5">
                  <div className="text-base font-black text-white">${p.price}</div>
                  <button
                    onClick={() => handleBuyClick(p)}
                    className="w-full py-1.5 bg-[#0f172a] hover:bg-white/5 text-slate-300 border border-white/10 text-xs font-bold rounded-xl transition cursor-pointer"
                  >
                    Purchase Pack
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Ledger History */}
          <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-3.5 backdrop-blur-xl">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-300 flex items-center gap-1.5">Wallet Credit Ledger</h3>
            
            <div className="space-y-2 max-h-56 overflow-y-auto">
              {transactions.map(tx => (
                <div key={tx.id} className="p-3 bg-[#0f172a]/40 border border-white/5 rounded-xl flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2.5">
                    {tx.type === "credit" ? (
                      <div className="p-1.5 bg-emerald-500/10 text-emerald-400 rounded-lg"><ArrowUpRight className="w-3.5 h-3.5" /></div>
                    ) : (
                      <div className="p-1.5 bg-rose-500/10 text-rose-400 rounded-lg"><ArrowDownLeft className="w-3.5 h-3.5" /></div>
                    )}
                    <div>
                      <h4 className="font-bold text-white">{tx.description}</h4>
                      <p className="text-[9px] text-slate-500 mt-0.5">{tx.date}</p>
                    </div>
                  </div>

                  <span className={`font-mono font-bold ${tx.type === "credit" ? "text-emerald-400" : "text-rose-400"}`}>
                    {tx.type === "credit" ? "+" : "-"}{tx.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Donations & Support Developers */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-indigo-950/20 to-purple-950/20 border border-white/10 rounded-2xl p-5 space-y-4 backdrop-blur-xl relative overflow-hidden">
            <div className="absolute top-[-20%] right-[-20%] w-[50%] h-[50%] bg-indigo-500/10 blur-[80px] rounded-full"></div>
            
            <div className="space-y-1">
              <span className="text-[9px] bg-rose-500/25 text-rose-300 border border-rose-500/30 px-2 py-0.5 rounded font-bold uppercase">Funding Support</span>
              <h3 className="font-display font-extrabold text-white text-sm flex items-center gap-1.5 pt-1"><Heart className="w-4 h-4 text-rose-500" /> Support AI Dev Group</h3>
              <p className="text-xs text-slate-400 leading-relaxed">We provide top-tier free resume services to thousands. Help keep our hosting platforms fast and scalable by chipping in!</p>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => setShowQR(!showQR)}
                className="w-full py-2.5 bg-slate-950 hover:bg-slate-900 border border-white/10 text-slate-200 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <QrCode className="w-4 h-4 text-indigo-400" /> UPI Scan / GPay Donate
              </button>
              
              <a
                href="https://buymeacoffee.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow"
              >
                <Coffee className="w-4 h-4" /> Buy Me a Coffee
              </a>
            </div>

            {showQR && (
              <div className="p-4 bg-white rounded-xl border border-white/10 flex flex-col items-center space-y-2 text-center animate-in zoom-in duration-200">
                {/* Simulated QR Code Canvas */}
                <div className="w-32 h-32 bg-slate-100 flex items-center justify-center rounded-lg border">
                  <div className="p-2 border-2 border-slate-900 bg-white">
                    {/* Simulated visual QR bits */}
                    <div className="grid grid-cols-4 gap-1 w-20 h-20">
                      {[...Array(16)].map((_, i) => (
                        <div key={i} className={`w-4 h-4 ${i % 3 === 0 || i % 5 === 0 ? "bg-slate-900" : "bg-white"}`}></div>
                      ))}
                    </div>
                  </div>
                </div>
                <span className="text-[10px] text-slate-600 font-bold font-mono">UPI ID: airesumegroup@paytm</span>
                <p className="text-[9px] text-slate-500 leading-tight">Scan using GPay, PhonePe, or Paytm to deposit a direct custom donation.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* SECURE PACK PAYMENT MODAL */}
      {buyingPack && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl p-5 space-y-4">
            {checkoutDone ? (
              <div className="py-6 text-center space-y-3">
                <div className="w-12 h-12 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center mx-auto animate-bounce">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-display font-extrabold text-white text-base">Payment Transmitted!</h3>
                <p className="text-xs text-slate-400 max-w-xs mx-auto">SaaS gateway cleared successfully. {buyingPack.count} Credits are deposited in your account.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <h3 className="font-display font-extrabold text-white text-sm">Priority Credits Checkout</h3>
                  <p className="text-xs text-slate-400 mt-1">Acquiring: <span className="text-indigo-400 font-bold">{buyingPack.title} ({buyingPack.count} Credits)</span></p>
                </div>

                <div className="p-4 bg-slate-950 rounded-xl space-y-1.5 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Subtotal:</span>
                    <span className="text-white font-bold">${buyingPack.price}</span>
                  </div>
                  <div className="flex justify-between border-t border-white/5 pt-1.5">
                    <span className="text-slate-500">Total Charged:</span>
                    <span className="text-indigo-400 font-bold">${buyingPack.price}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <button onClick={handleSimulatePayment} className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition">
                    Card / Credit
                  </button>
                  <button onClick={handleSimulatePayment} className="p-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition">
                    UPI Deposit
                  </button>
                </div>

                <button
                  onClick={() => setBuyingPack(null)}
                  className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-400 rounded-xl text-xs font-bold"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
