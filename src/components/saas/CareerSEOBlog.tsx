import React, { useState } from "react";
import { BookOpen, Calendar, Clock, User, ArrowLeft, Send, CheckCircle2, Star, Sparkles } from "lucide-react";

interface Post {
  id: string;
  title: string;
  slug: string;
  summary: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  content: string;
}

const BLOG_POSTS: Post[] = [
  {
    id: "blog-resume-tips-1",
    title: "10 Essential Resume Writing Tips for 2026",
    slug: "essential-resume-writing-tips",
    summary: "Transform your resume from a boring historical log into a high-impact marketing document. These 10 battle-tested tips will immediately double your callback rates.",
    author: "Jessica Reynolds (Ex-HR Google)",
    date: "July 14, 2026",
    readTime: "6 min read",
    category: "Resume Strategy",
    content: `With companies increasingly receiving hundreds of applications per post, recruiters spend less than six seconds on their initial scan. To stand out and pass modern vetting frameworks, your resume must be crisp, quantitative, and perfectly aligned with your target role.

Here are 10 expert resume writing tips to elevate your professional profile:

1. **Write for Humans first, ATS second**: While keyword optimization is vital, humans make the final decisions. Ensure your bullet points tell a compelling story of impact.
2. **Prioritize the Top Third**: Position your strongest achievements, skills, and summary in the upper section so it's immediately visible.
3. **Use the formula 'Accomplished X, measured by Y, by doing Z'**: Focus on results and methodology rather than simple task descriptions.
4. **Lead with Dynamic Action Verbs**: Replace weak phrases like "responsible for" with active verbs such as "Orchestrated", "Accelerated", "Pioneered", and "Optimized".
5. **Ditch the Objective Statement**: Modern recruiters prefer a concise "Professional Summary" that highlights your core value proposition.
6. **Quantify Your Bullet Points**: Numbers provide scale and credibility. Instead of saying "Optimized database performance," write "Reduced SQL query response times by 42%."
7. **Curate and Tailor Aggressively**: Remove irrelevant jobs from a decade ago. Every line of your resume must argue why you are a perfect fit for this specific target role.
8. **Perfect Your Formatting**: Keep margins uniform, use high-contrast text, and ensure generous white space. Readability increases comprehension by up to 40%.
9. **Hyperlink Your Work**: Embed active links to your GitHub profile, portfolio website, or key projects so recruiters can verify your skills instantly.
10. **Proofread with an AI Audit**: Typos are instant dealbreakers. Utilize our ATS optimization audit and run multiple passes to ensure flawless grammar.`
  },
  {
    id: "blog-resume-tips-2",
    title: "How to Write a Powerful Professional Resume Summary",
    slug: "perfect-resume-summary-anatomy",
    summary: "The first thing recruiters read is your summary. Learn the exact 3-sentence formula to capture attention, define your core value, and present key metrics.",
    author: "David Vance (Technical Coach)",
    date: "July 10, 2026",
    readTime: "4 min read",
    category: "Resume Strategy",
    content: `Many job seekers waste the summary block with generic buzzwords like "passionate self-starter looking for growth." Recruiters skip these immediately. A powerful modern professional summary is highly targeted, action-oriented, and structured around your concrete value.

Use this exact 3-sentence formula to write an attention-grabbing summary:

- **Sentence 1: The Identity & Scope**: State your job title, years of experience, and your core technical focus.
  *Example*: "Results-driven Frontend Engineer with 4+ years of experience specializing in building highly responsive React/TypeScript web applications."
  
- **Sentence 2: The Core Achievement & Metric**: Highlight a high-value outcome or signature achievement that proves your ability.
  *Example*: "Pioneered the migration of a legacy rendering workflow, reducing load times by 35% and saving over $12K in monthly CDN egress costs."
  
- **Sentence 3: The Target Alignment**: State what you bring to the table and what tech stack you want to deploy for the target employer.
  *Example*: "Seeking to leverage deep expertise in modern state management and UX accessibility to drive growth at a high-scale startup."`
  },
  {
    id: "blog-1",
    title: "Cracking Modern ATS parsing Algorithms",
    slug: "modern-ats-parsing-secrets",
    summary: "Why 75% of resume formats fail before ever reaching a recruiter's inbox, and the exact styling and keyword tactics to fix it.",
    author: "Jessica Reynolds (Ex-HR Google)",
    date: "July 12, 2026",
    readTime: "5 min read",
    category: "Resume Strategy",
    content: `Modern Applicant Tracking Systems (ATS) don't actually read your resume like a human recruiter does. Instead, they parse and extract your document into structured database rows. If your resume uses double-column templates, complex tables, float frames, or custom SVG illustrations, the parsing compiler will likely merge unrelated texts, creating an unreadable mess of random words.

Here are the three foundational pillars to survive the ATS parser:

1. **Keep Layouts Single Column**: Avoid side-by-side splits if possible. The parser reads left-to-right, top-to-bottom. Double columns frequently cause chronological dates to bind to the wrong employment blocks.
2. **Standardize Font Families**: Stick to system-safe sans-serif fonts such as Inter, Arial, or standard Georgia. Custom web fonts can cause character encoding conversion errors where "a" reads as a broken symbol.
3. **Keyword Proximity Matching**: Rather than simply dumping a raw cluster of skills in the footer, integrate job-specific terms contextually within your employment bullet points. If a job description names "Redux", state "Built high-performance state management systems using Redux."`
  },
  {
    id: "blog-2",
    title: "Mastering the STAR framework for behavioral interviews",
    slug: "star-interview-framework",
    summary: "The step-by-step technique to answer situational questions with quantitative metrics, actions, and results.",
    author: "David Vance (Technical Coach)",
    date: "June 28, 2026",
    readTime: "7 min read",
    category: "Interview Prep",
    content: `Recruiters are trained to extract competencies using behavioral questions (e.g., "Tell me about a time you handled a conflict..."). The STAR method is the absolute global gold standard to organize your narrative.

- **Situation (S)**: Establish context. State the company, project scale, and the precise challenge you faced. Keep this to 15% of your total answer.
- **Task (T)**: Outline the target deliverables. What was your personal responsibility in the scenario? Keep this to 10%.
- **Action (A)**: Detail the precise engineering or structural steps YOU personally implemented. Avoid speaking in general "we" terms. Use "I". This should represent 50% of your answer.
- **Result (R)**: Deliver the quantitative business outcomes. Did throughput increase by 20%? Did load times drop by 300ms? If you do not have metrics, state the procedural improvements. This is 25% of your answer.`
  },
  {
    id: "blog-3",
    title: "10 High-Paying Remote Careers for Freshers in 2026",
    slug: "high-paying-remote-careers",
    summary: "Discover emerging remote niches including AI Growth Specialists, Smart Contract Auditing, and Technical Content Marketing.",
    author: "Sonia Patel (Startup Mentor)",
    date: "May 14, 2026",
    readTime: "6 min read",
    category: "Career Planning",
    content: `The global remote landscape has pivoted from generic operations towards specialized high-impact niches. For fresh graduates and junior builders, general front-end roles are highly competitive, but specialized fields are experiencing extreme supply shortages.

The top 3 high-paying junior remote niches are:

1. **AI Growth & Prompt Specialists**: Companies need practitioners who can configure Claude / Gemini workflows to automate customer support pipelines or write programmatic content loops.
2. **Cybersecurity associate Auditing**: With decentralized frameworks and security boundaries changing daily, junior penetration testing associates who understand Linux and Cloud Networking are in high demand.
3. **Product Growth Engineering**: This is a combination of engineering, copywriting, and marketing analytics. Writing clean JavaScript tracking codes while auditing user cohorts.`
  }
];

export const CareerSEOBlog: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  
  // Newsletter State
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Blog Detail View */}
      {selectedPost ? (
        <div className="space-y-5 bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-xl animate-in fade-in duration-200">
          <button
            onClick={() => setSelectedPost(null)}
            className="flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 font-bold transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Career Guides
          </button>

          <div className="space-y-2 border-b border-white/5 pb-4">
            <span className="text-[10px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/20 px-2.5 py-0.5 rounded font-bold uppercase tracking-wider">
              {selectedPost.category}
            </span>
            <h2 className="font-display font-black text-white text-xl md:text-2xl tracking-tight leading-snug">
              {selectedPost.title}
            </h2>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-medium">
              <span className="flex items-center gap-1"><User className="w-3.5 h-3.5 text-slate-500" /> By {selectedPost.author}</span>
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-slate-500" /> {selectedPost.date}</span>
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-slate-500" /> {selectedPost.readTime}</span>
            </div>
          </div>

          <div className="text-xs md:text-sm text-slate-300 leading-relaxed space-y-4 whitespace-pre-line font-sans">
            {selectedPost.content}
          </div>

          {/* Inline CTA */}
          <div className="bg-[#0f172a]/80 p-5 rounded-xl border border-indigo-500/20 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] text-indigo-400 font-mono font-bold flex items-center gap-1">✨ PRO TIP</span>
              <p className="text-xs text-white font-bold leading-tight">Survive the parser instantly with our ATS Resume Audits.</p>
            </div>
            <span className="text-xs text-slate-400">Unlock inside the Resume Builder tab.</span>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Header Banner */}
          <div>
            <h2 className="font-display font-black text-white text-xl tracking-tight leading-none">SEO Career Guides & Insights</h2>
            <p className="text-xs text-slate-400 mt-1.5 font-medium">Insider secrets to beat Applicant Tracking Systems, design career roadmaps, and land offers.</p>
          </div>

          {/* Blog Listing Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BLOG_POSTS.map(post => (
              <div 
                key={post.id} 
                onClick={() => setSelectedPost(post)}
                className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-indigo-500/30 transition shadow-lg backdrop-blur-xl flex flex-col justify-between cursor-pointer group"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] bg-white/5 text-slate-300 font-bold border border-white/10 px-2.5 py-0.5 rounded uppercase">
                      {post.category}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">{post.readTime}</span>
                  </div>

                  <h3 className="font-display font-extrabold text-white text-sm group-hover:text-indigo-400 transition leading-snug">
                    {post.title}
                  </h3>
                  
                  <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                    {post.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/5 text-[11px] text-slate-400 mt-4">
                  <span>{post.author.split(" ")[0]} ...</span>
                  <span className="text-indigo-400 font-bold group-hover:underline">Read Article →</span>
                </div>
              </div>
            ))}
          </div>

          {/* Newsletter Form Container */}
          <div className="p-6 bg-gradient-to-br from-indigo-950/20 to-purple-950/20 border border-indigo-500/20 rounded-2xl backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-2xl rounded-full"></div>
            
            <div className="space-y-1.5 z-10 flex-1">
              <h4 className="font-display font-extrabold text-white text-sm">Subscribe to Career Blueprint Newsletter</h4>
              <p className="text-xs text-slate-400 leading-relaxed max-w-sm">Receive weekly ATS optimization guidelines, fresh remote job listings, and coupon code bundles directly.</p>
            </div>

            <form onSubmit={handleSubscribe} className="flex gap-2 w-full md:w-auto z-10 shrink-0">
              {subscribed ? (
                <div className="p-2.5 bg-emerald-500/15 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Subscription confirmed!
                </div>
              ) : (
                <>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="bg-slate-950 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 w-full md:w-48"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl text-xs font-bold transition shadow"
                  >
                    Subscribe
                  </button>
                </>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
