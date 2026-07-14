import React, { useState } from "react";
import { MessageSquare, Heart, Share2, Send, HelpCircle, Flame, Plus, CheckCircle2 } from "lucide-react";

interface DiscussionThread {
  id: string;
  category: "placement" | "success" | "qna";
  title: string;
  author: string;
  date: string;
  content: string;
  likes: number;
  commentsCount: number;
  comments: Array<{ author: string; text: string; date: string }>;
}

const FORUM_THREADS: DiscussionThread[] = [
  {
    id: "thread-1",
    category: "placement",
    title: "How I landed my senior React role at Stripe in 3 rounds!",
    author: "Vineesh Vinil (Stripe Engineer)",
    date: "2 hours ago",
    content: "The 1st round was a standard coding check. Focus on standard array mapping and optimization. The 2nd round was highly system design heavy — focus on API design, CDN edge caching, and real-time ledger sync. The 3rd round was behavioral. Use STAR framework precisely!",
    likes: 24,
    commentsCount: 2,
    comments: [
      { author: "Rahul S.", text: "Congrats! Did you get questions on system bottlenecks?", date: "1 hour ago" },
      { author: "Vineesh Vinil", text: "Yes! They asked about optimizing a database transaction lock. Be ready for that.", date: "45 min ago" }
    ]
  },
  {
    id: "thread-2",
    category: "qna",
    title: "Should I include college projects if I have 2 years of work exp?",
    author: "Alisha K.",
    date: "1 day ago",
    content: "I have 2 years of work experience as a frontend associate, but I did some great blockchain work in college. Should I preserve them or delete them for more detailed professional bullets?",
    likes: 8,
    commentsCount: 1,
    comments: [
      { author: "David Vance", text: "If the blockchain projects are highly relevant to your target job, keep them. Otherwise, prioritize professional bullet metrics.", date: "12 hours ago" }
    ]
  }
];

export const CareerLounge: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<"all" | "placement" | "success" | "qna">("all");
  const [threads, setThreads] = useState<DiscussionThread[]>(FORUM_THREADS);
  
  // Create Post
  const [showCreate, setShowCreate] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<"placement" | "success" | "qna">("placement");
  const [newContent, setNewContent] = useState("");
  const [postSuccess, setPostSuccess] = useState(false);

  // Active Comment Input
  const [commentInput, setCommentInput] = useState<{ [threadId: string]: string }>({});

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const newPost: DiscussionThread = {
      id: `thread-${Date.now()}`,
      category: newCategory,
      title: newTitle,
      author: "You (Candidate)",
      date: "Just now",
      content: newContent,
      likes: 1,
      commentsCount: 0,
      comments: []
    };

    setThreads([newPost, ...threads]);
    setPostSuccess(true);
    setNewTitle("");
    setNewContent("");
    setTimeout(() => {
      setPostSuccess(false);
      setShowCreate(false);
    }, 1500);
  };

  const handleLike = (id: string) => {
    setThreads(threads.map(t => t.id === id ? { ...t, likes: t.likes + 1 } : t));
  };

  const handleAddComment = (threadId: string) => {
    const text = commentInput[threadId];
    if (!text || !text.trim()) return;

    setThreads(threads.map(t => {
      if (t.id === threadId) {
        return {
          ...t,
          commentsCount: t.commentsCount + 1,
          comments: [...t.comments, { author: "You (Candidate)", text: text.trim(), date: "Just now" }]
        };
      }
      return t;
    }));

    setCommentInput({ ...commentInput, [threadId]: "" });
  };

  const filteredThreads = activeCategory === "all" 
    ? threads 
    : threads.filter(t => t.category === activeCategory);

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-5">
        <div>
          <h2 className="font-display font-black text-white text-xl tracking-tight leading-none">Career lounge Community</h2>
          <p className="text-xs text-slate-400 mt-1.5 font-medium">Interact with peers, share interview structures, and build referral networks.</p>
        </div>

        <button
          onClick={() => setShowCreate(!showCreate)}
          className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow"
        >
          <Plus className="w-4 h-4" /> Create Discussion
        </button>
      </div>

      {/* Categories Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "all", label: "All Forums" },
          { id: "placement", label: "Placement Experiences" },
          { id: "success", label: "Success Stories" },
          { id: "qna", label: "Career Q&A" }
        ].map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id as any)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition ${activeCategory === cat.id ? "bg-indigo-500 border-indigo-500 text-white" : "bg-white/5 border-white/5 text-slate-400 hover:text-white hover:bg-white/5"}`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Create Discussion Modal Form */}
      {showCreate && (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 md:p-6 backdrop-blur-xl space-y-4 animate-in fade-in duration-200">
          <div className="border-b border-white/5 pb-2.5">
            <h3 className="font-display font-extrabold text-white text-sm">Create New Discussion Thread</h3>
            <p className="text-[10px] text-slate-400">Share your placement milestones or ask detailed resume formatting questions.</p>
          </div>

          {postSuccess && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Discussion thread published successfully!
            </div>
          )}

          <form onSubmit={handleCreatePost} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Thread Title*</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Tips to crack the technical vetting at Netflix"
                  className="w-full bg-[#0f172a]/50 border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Select Category*</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as any)}
                  className="w-full bg-[#0f172a]/50 border border-white/10 rounded-xl p-2.5 text-xs text-slate-200"
                >
                  <option value="placement">Placement Experiences</option>
                  <option value="success">Success Stories</option>
                  <option value="qna">Career Q&A</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Narrative Content*</label>
              <textarea
                required
                rows={4}
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                placeholder="Share your detailed experience, technical tools, or inquiries..."
                className="w-full bg-[#0f172a]/50 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowCreate(false)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl text-xs font-bold"
              >
                Publish Thread
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Discussion Feed list */}
      <div className="space-y-4">
        {filteredThreads.map(thread => (
          <div key={thread.id} className="p-5 bg-white/5 border border-white/10 rounded-2xl space-y-4 backdrop-blur-xl">
            {/* Meta */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded ${thread.category === "placement" ? "bg-indigo-500/20 text-indigo-300" : thread.category === "success" ? "bg-emerald-500/20 text-emerald-300" : "bg-amber-500/20 text-amber-300"}`}>
                  {thread.category === "placement" ? "Vetting Experience" : thread.category === "success" ? "Success Story" : "Career Q&A"}
                </span>
                <span className="text-[10px] text-slate-500 font-mono">By {thread.author} • {thread.date}</span>
              </div>
            </div>

            {/* Title & Body */}
            <div className="space-y-1.5">
              <h3 className="font-display font-extrabold text-white text-sm">{thread.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">{thread.content}</p>
            </div>

            {/* Actions (Like / Comment) */}
            <div className="flex items-center gap-4 pt-3 border-t border-white/5 text-slate-400 text-xs font-semibold">
              <button
                onClick={() => handleLike(thread.id)}
                className="flex items-center gap-1 hover:text-rose-400 transition"
              >
                <Heart className="w-4 h-4 text-rose-500/80 hover:scale-110" /> {thread.likes}
              </button>
              <span className="flex items-center gap-1">
                <MessageSquare className="w-4 h-4 text-indigo-400" /> {thread.commentsCount} comments
              </span>
            </div>

            {/* Comments block */}
            {thread.comments.length > 0 && (
              <div className="p-4 bg-[#0f172a]/30 border border-white/5 rounded-xl space-y-2.5">
                {thread.comments.map((comment, cIdx) => (
                  <div key={cIdx} className="space-y-0.5 text-xs">
                    <div className="flex items-center gap-2 font-mono text-[10px] text-slate-500">
                      <span className="font-bold text-indigo-400">{comment.author}</span>
                      <span>• {comment.date}</span>
                    </div>
                    <p className="text-slate-300 leading-relaxed pl-1">{comment.text}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Add Comment */}
            <div className="flex gap-2">
              <input
                type="text"
                value={commentInput[thread.id] || ""}
                onChange={(e) => setCommentInput({ ...commentInput, [thread.id]: e.target.value })}
                placeholder="Write a supportive reply..."
                className="flex-1 bg-slate-950 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none"
              />
              <button
                onClick={() => handleAddComment(thread.id)}
                className="p-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl transition cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
