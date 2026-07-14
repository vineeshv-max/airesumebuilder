import React, { useState } from "react";
import { 
  Sparkles, Star, ShieldAlert, ShoppingCart, BookOpen, ExternalLink, 
  Award, Heart, Layout, CheckCircle, FileText, BadgePercent, Lock, Check
} from "lucide-react";
import { UserProfile } from "../../types";

interface Resource {
  id: string;
  title: string;
  category: "course" | "book" | "certification";
  instructor: string;
  price: string;
  affiliateUrl: string;
  rating: number;
  image: string;
}

const RESOURCES_DATA: Resource[] = [
  {
    id: "r-1",
    title: "Mastering System Design & High Scalability",
    category: "course",
    instructor: "Alex Xu (ByteByteGo)",
    price: "$89.00",
    affiliateUrl: "https://bytebytego.com",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "r-2",
    title: "Cracking the Coding Interview",
    category: "book",
    instructor: "Gayle Laakmann McDowell",
    price: "$29.99",
    affiliateUrl: "https://amazon.com",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "r-3",
    title: "AWS Certified Solutions Architect Associate Prep",
    category: "certification",
    instructor: "Stephane Maarek",
    price: "$19.99",
    affiliateUrl: "https://udemy.com",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=200&q=80"
  }
];

interface DigitalProduct {
  id: string;
  title: string;
  description: string;
  price: number;
  rating: number;
  badge: string;
}

const DIGITAL_PRODUCTS: DigitalProduct[] = [
  {
    id: "dp-1",
    title: "Ultimate FAANG Interview cheatsheet Pack",
    description: "STAR method frameworks, complete algorithmic cheatsheets, system design templates, and recruiter call scripts.",
    price: 9.99,
    rating: 4.9,
    badge: "Best Seller"
  },
  {
    id: "dp-2",
    title: "Full-Stack Project Placement Bundle",
    description: "Complete database schemas, architectural charts, and high-fidelity project descriptions to add to your resume.",
    price: 14.99,
    rating: 4.8,
    badge: "Trending"
  }
];

interface TemplateItem {
  id: string;
  name: string;
  description: string;
  price: number;
  badge: "Creative" | "Corporate" | "ATS Friendly" | "Modern";
  imgUrl: string;
}

const TEMPLATE_STORE: TemplateItem[] = [
  {
    id: "t-1",
    name: "Cosmic Neon (Creative)",
    description: "Vibrant sidebar design with custom visual accents for modern UI designers and developers.",
    price: 4.99,
    badge: "Creative",
    imgUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "t-2",
    name: "Wall Street Classic (Corporate)",
    description: "Deep serif typography and structured margins for investment bankers, executives, and managers.",
    price: 4.99,
    badge: "Corporate",
    imgUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=200&q=80"
  }
];

interface PremiumCareerStoreProps {
  profile: UserProfile | null;
  onRefreshProfile?: () => void;
}

export const PremiumCareerStore: React.FC<PremiumCareerStoreProps> = ({ profile, onRefreshProfile }) => {
  const [activeSubTab, setActiveSubTab] = useState<"products" | "resources" | "templates">("products");
  
  // Checkout simulations
  const [cartItem, setCartItem] = useState<any | null>(null);
  const [buySuccess, setBuySuccess] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);

  const handlePurchaseClick = (item: any, type: "digital" | "template") => {
    setCartItem({ ...item, type });
    setBuySuccess(false);
    setPromoCode("");
    setDiscountPercent(0);
  };

  const applyPromo = () => {
    const codeClean = promoCode.toUpperCase().trim();
    if (codeClean === "STUDENT50" || codeClean === "LAUNCH50") {
      setDiscountPercent(50);
    } else if (codeClean === "FESTIVAL30") {
      setDiscountPercent(30);
    } else {
      alert("Invalid coupon code! Try STUDENT50 or LAUNCH50");
    }
  };

  const executeSimulatedCheckout = () => {
    if (!cartItem) return;
    setBuySuccess(true);
    if (onRefreshProfile) {
      setTimeout(() => onRefreshProfile(), 1500);
    }
    setTimeout(() => {
      setCartItem(null);
    }, 1500);
  };

  const finalPrice = cartItem ? Math.max(0, cartItem.price * (1 - discountPercent / 100)) : 0;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-5">
        <div>
          <h2 className="font-display font-black text-white text-xl tracking-tight leading-none">Premium Career Store</h2>
          <p className="text-xs text-slate-400 mt-1.5">Accelerate your progression with specific guides, custom templates, and direct resources.</p>
        </div>

        {/* Sub Navigation */}
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/5 self-start">
          <button
            onClick={() => setActiveSubTab("products")}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${activeSubTab === "products" ? "bg-indigo-500 text-white shadow-sm" : "text-slate-400 hover:text-white"}`}
          >
            Digital Kits & Marketplace
          </button>
          <button
            onClick={() => setActiveSubTab("resources")}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${activeSubTab === "resources" ? "bg-indigo-500 text-white shadow-sm" : "text-slate-400 hover:text-white"}`}
          >
            Recommended Courses
          </button>
          <button
            onClick={() => setActiveSubTab("templates")}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${activeSubTab === "templates" ? "bg-indigo-500 text-white shadow-sm" : "text-slate-400 hover:text-white"}`}
          >
            Resume Templates Store
          </button>
        </div>
      </div>

      {/* PRODUCTS & MARKETPLACE */}
      {activeSubTab === "products" && (
        <div className="space-y-8">
          {/* Digital Kits */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DIGITAL_PRODUCTS.map(product => (
              <div key={product.id} className="p-6 bg-white/5 border border-white/10 rounded-2xl flex flex-col justify-between space-y-4 hover:border-indigo-500/30 transition shadow-lg backdrop-blur-xl relative overflow-hidden">
                <span className="absolute top-4 right-4 bg-indigo-500/20 text-indigo-300 font-bold text-[8px] uppercase tracking-widest px-2 py-0.5 rounded-md border border-indigo-500/30">{product.badge}</span>
                
                <div className="space-y-2">
                  <h3 className="font-display font-extrabold text-white text-sm">{product.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{product.description}</p>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-black text-white">${product.price}</span>
                    <span className="text-[10px] text-slate-500">one-time download</span>
                  </div>

                  <button
                    onClick={() => handlePurchaseClick(product, "digital")}
                    className="px-4 py-2 bg-[#0f172a] hover:bg-white/5 text-slate-200 border border-white/10 rounded-xl text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                  >
                    <ShoppingCart className="w-3.5 h-3.5 text-indigo-400" /> Purchase Kit
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Career Consulting & Freelance Marketplace */}
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-4 backdrop-blur-xl">
            <div>
              <h3 className="font-display font-extrabold text-white text-sm">Professional Consulting & Custom Reviews</h3>
              <p className="text-xs text-slate-400 mt-0.5">Hire qualified human resume writers and FAANG mock interviewers directly.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { name: "Jessica R.", role: "Senior HR @ Stripe", rate: "$75 / hr", service: "Mock Technical/HR Interviews", rating: 5 },
                { name: "Devon M.", role: "Professional ATS Copywriter", rate: "$45 / review", service: "Full Manual ATS Resume Review", rating: 5 },
                { name: "Ananya S.", role: "Lead Career Strategist", rate: "$120 / pack", service: "1-on-1 Career Path Coaching & Roadmap", rating: 4 }
              ].map((m, idx) => (
                <div key={idx} className="p-4 bg-[#0f172a]/30 border border-white/5 rounded-xl space-y-2 flex flex-col justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">{m.name}</span>
                      <span className="text-indigo-400 font-bold font-mono text-[10px]">{m.rate}</span>
                    </div>
                    <p className="text-[10px] text-slate-400">{m.role}</p>
                    <p className="text-xs text-slate-300 leading-tight pt-1">{m.service}</p>
                  </div>
                  
                  <div className="flex items-center justify-between pt-2 border-t border-white/5">
                    <span className="flex items-center text-amber-400 text-[10px] font-bold"><Star className="w-3 h-3 fill-amber-400 mr-1" /> {m.rating}.0</span>
                    <button 
                      onClick={() => handlePurchaseClick({ title: `${m.service} with ${m.name}`, price: parseInt(m.rate.replace(/[^0-9]/g, "")) || 45 }, "digital")}
                      className="text-[10px] text-indigo-400 hover:underline font-bold"
                    >
                      Book Consult
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* RECOMMENDED COURSES */}
      {activeSubTab === "resources" && (
        <div className="space-y-6">
          <div className="border border-white/10 bg-indigo-500/10 p-4 rounded-xl text-xs text-slate-300 flex items-center justify-between">
            <span>Direct Affiliate Partners: Get up to 40% exclusive off utilizing these resources.</span>
            <span className="text-[10px] uppercase font-bold text-indigo-300 bg-indigo-500/20 px-2 py-0.5 rounded">Verified Links</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RESOURCES_DATA.map(res => (
              <div key={res.id} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-indigo-500/30 transition shadow-lg backdrop-blur-xl">
                <img src={res.image} alt={res.title} className="h-32 w-full object-cover border-b border-white/10 opacity-80" />
                
                <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded ${res.category === "course" ? "bg-indigo-500/20 text-indigo-300" : res.category === "book" ? "bg-emerald-500/20 text-emerald-300" : "bg-amber-500/20 text-amber-300"}`}>{res.category}</span>
                    <h4 className="font-display font-extrabold text-white text-xs leading-snug pt-1">{res.title}</h4>
                    <p className="text-[10px] text-slate-400">By {res.instructor}</p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-white/5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-black text-white">{res.price}</span>
                      <span className="text-amber-400 font-bold flex items-center text-[10px]"><Star className="w-3 h-3 fill-amber-400 mr-1" /> {res.rating}</span>
                    </div>

                    <a
                      href={res.affiliateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-1.5 bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 rounded-xl text-[10px] font-bold transition flex items-center justify-center gap-1 cursor-pointer"
                    >
                      Visit Course <ExternalLink className="w-3 h-3 text-indigo-400" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RESUME TEMPLATES STORE */}
      {activeSubTab === "templates" && (
        <div className="space-y-6">
          <div className="p-5 bg-gradient-to-r from-brand-600/10 to-violet-600/10 border border-indigo-500/20 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-display font-extrabold text-white text-sm">Join Premium Pro & Unlock ALL Templates</h3>
              <p className="text-xs text-slate-400">Premium members get unlimited access to all modern templates, PDF downloads, and custom styles.</p>
            </div>
            {profile?.subscriptionPlan !== "premium" && (
              <span className="text-xs font-black text-indigo-400">Upgrade for $29.00/year</span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TEMPLATE_STORE.map(temp => (
              <div key={temp.id} className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col md:flex-row gap-4 hover:border-indigo-500/30 transition">
                <img src={temp.imgUrl} alt={temp.name} className="w-24 h-24 object-cover rounded-xl border border-white/10" />
                
                <div className="flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-display font-extrabold text-white text-xs">{temp.name}</h4>
                      <span className="bg-white/5 text-[8px] border border-white/10 text-slate-300 font-bold px-1.5 py-0.5 rounded uppercase">{temp.badge}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">{temp.description}</p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/5">
                    <div className="flex items-baseline gap-1">
                      <span className="text-sm font-black text-white">${temp.price}</span>
                      <span className="text-[9px] text-slate-500">or Free in Premium</span>
                    </div>

                    {profile?.subscriptionPlan === "premium" ? (
                      <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1"><Check className="w-3.5 h-3.5" /> Unlocked in Pro</span>
                    ) : (
                      <button
                        onClick={() => handlePurchaseClick(temp, "template")}
                        className="px-3 py-1.5 bg-[#0f172a] hover:bg-white/5 text-slate-200 border border-white/10 rounded-lg text-[10px] font-bold transition cursor-pointer"
                      >
                        Buy Template
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CHECKOUT MODAL */}
      {cartItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl p-5 space-y-4">
            {buySuccess ? (
              <div className="py-6 text-center space-y-3">
                <div className="w-12 h-12 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center mx-auto animate-bounce">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <h3 className="font-display font-extrabold text-white text-base">Purchase Complete!</h3>
                <p className="text-xs text-slate-400 max-w-xs mx-auto">Your download / service has been unlocked. Receipt sent to your mail.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <h3 className="font-display font-extrabold text-white text-sm">Secure SaaS Checkout</h3>
                  <p className="text-xs text-slate-400 mt-1">Purchasing: <span className="text-indigo-400 font-bold">{cartItem.title || cartItem.name}</span></p>
                </div>

                {/* Coupon Code Selector */}
                <div className="space-y-2">
                  <label className="block text-[10px] uppercase font-bold text-slate-400">Coupon Discount Code</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="e.g. STUDENT50"
                      className="flex-1 bg-slate-950 border border-slate-800 rounded-xl p-2 text-xs text-white focus:outline-none"
                    />
                    <button
                      onClick={applyPromo}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold"
                    >
                      Apply
                    </button>
                  </div>
                  {discountPercent > 0 && (
                    <p className="text-[10px] text-emerald-400 font-bold flex items-center gap-1"><BadgePercent className="w-3.5 h-3.5" /> Coupon Applied: {discountPercent}% Off!</p>
                  )}
                </div>

                {/* Summary */}
                <div className="p-3 bg-slate-950 rounded-xl space-y-1.5 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Base Price:</span>
                    <span className="text-slate-300">${cartItem.price.toFixed(2)}</span>
                  </div>
                  {discountPercent > 0 && (
                    <div className="flex justify-between text-emerald-500">
                      <span>Discount:</span>
                      <span>-${(cartItem.price * discountPercent / 100).toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold border-t border-white/5 pt-1.5 text-white">
                    <span>Total Due:</span>
                    <span>${finalPrice.toFixed(2)}</span>
                  </div>
                </div>

                {/* Simulated Payment Providers */}
                <div className="space-y-2">
                  <span className="block text-[9px] uppercase font-bold text-slate-500">Pay securely via UPI QR / Card / Paypal</span>
                  <div className="grid grid-cols-2 gap-2">
                    <button onClick={executeSimulatedCheckout} className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5">
                      Pay with Card
                    </button>
                    <button onClick={executeSimulatedCheckout} className="p-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5">
                      GPay / UPI QR
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => setCartItem(null)}
                  className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-400 rounded-xl text-xs font-bold transition"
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
