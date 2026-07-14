import React, { useState } from "react";
import { 
  Briefcase, MapPin, DollarSign, Bookmark, Search, SlidersHorizontal, 
  Send, ShieldCheck, CheckCircle2, Building, Sparkles, Building2, 
  UserCheck, Download, Plus, Star, Users, PhoneCall, Mail 
} from "lucide-react";
import { ResumeData } from "../../types";

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: "Full-time" | "Part-time" | "Internship" | "Contract";
  experience: string;
  salary: string;
  skills: string[];
  remote: boolean;
  sponsored: boolean;
  description: string;
}

const JOBS_DATA: Job[] = [
  {
    id: "job-1",
    title: "Senior Full Stack Engineer (React/Node)",
    company: "Stripe",
    location: "San Francisco, CA",
    type: "Full-time",
    experience: "5+ Years",
    salary: "$160k - $210k",
    skills: ["React", "Node", "TypeScript", "PostgreSQL"],
    remote: true,
    sponsored: true,
    description: "Build next-generation payment interfaces and API endpoints. Work on high-performance SDKs and core billing logic."
  },
  {
    id: "job-2",
    title: "AI Product & Growth Specialist",
    company: "Anthropic",
    location: "Seattle, WA",
    type: "Full-time",
    experience: "2+ Years",
    salary: "$130k - $175k",
    skills: ["AI Models", "Growth Hacking", "Python", "Product Design"],
    remote: false,
    sponsored: false,
    description: "Drive user acquisition and core feature engagement for our cutting-edge Claude AI workflows and assistant systems."
  },
  {
    id: "job-3",
    title: "Cyber Security Analyst Associate",
    company: "Palo Alto Networks",
    location: "Bengaluru, India",
    type: "Internship",
    experience: "Freshers / Students",
    salary: "₹45,000 / month",
    skills: ["Network Security", "Linux", "Penetration Testing"],
    remote: false,
    sponsored: true,
    description: "Monitor network traffic, assist in threat defense modeling, and build defensive scripts for cloud service boundaries."
  },
  {
    id: "job-4",
    title: "Frontend Developer (Tailwind & motion)",
    company: "Vercel",
    location: "Remote",
    type: "Full-time",
    experience: "3+ Years",
    salary: "$110k - $145k",
    skills: ["React", "Tailwind", "Next.js", "motion"],
    remote: true,
    sponsored: false,
    description: "Craft stunning visual platforms, responsive dashboards, and interactive user flows for developer deployment tools."
  },
  {
    id: "job-5",
    title: "Machine Learning Engineering Intern",
    company: "Google DeepMind",
    location: "London, UK",
    type: "Internship",
    experience: "Students",
    salary: "£4,200 / month",
    skills: ["Python", "TensorFlow", "PyTorch", "MLOps"],
    remote: true,
    sponsored: false,
    description: "Work alongside premier research scientists to implement, tune, and test next-generation multimodal neural networks."
  }
];

interface JobPortalProps {
  resumes: ResumeData[];
  onApplySuccess?: () => void;
}

export const JobPortal: React.FC<JobPortalProps> = ({ resumes }) => {
  const [activeSubTab, setActiveSubTab] = useState<"find" | "saved" | "recruiter">("find");
  const [search, setSearch] = useState("");
  const [locationFilter, setLocationFilter] = useState("all");
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [skillFilter, setSkillFilter] = useState("all");
  
  // Bookmarked / Saved Jobs State
  const [savedJobIds, setSavedJobIds] = useState<string[]>(["job-1"]);
  const [appliedJobIds, setAppliedJobIds] = useState<string[]>([]);
  
  // Application Modal
  const [applyingJob, setApplyingJob] = useState<Job | null>(null);
  const [selectedResumeId, setSelectedResumeId] = useState("");
  const [applicationSent, setApplicationSent] = useState(false);

  // Recruiter States
  const [postedJobs, setPostedJobs] = useState<Job[]>([
    {
      id: "posted-1",
      title: "Backend Engineer (Go)",
      company: "Your Startup Inc.",
      location: "San Francisco, CA",
      type: "Full-time",
      experience: "3+ Years",
      salary: "$120k - $150k",
      skills: ["Go", "Kubernetes", "Redis"],
      remote: true,
      sponsored: false,
      description: "Build scalable gRPC services and high-throughput background worker jobs."
    }
  ]);
  const [newTitle, setNewTitle] = useState("");
  const [newLocation, setNewLocation] = useState("");
  const [newSalary, setNewSalary] = useState("");
  const [newSkills, setNewSkills] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [postSuccess, setPostSuccess] = useState(false);

  const toggleBookmark = (id: string) => {
    if (savedJobIds.includes(id)) {
      setSavedJobIds(savedJobIds.filter(jId => jId !== id));
    } else {
      setSavedJobIds([...savedJobIds, id]);
    }
  };

  const handleApplyClick = (job: Job) => {
    setApplyingJob(job);
    setApplicationSent(false);
    if (resumes.length > 0) {
      setSelectedResumeId(resumes[0].id);
    }
  };

  const submitApplication = () => {
    if (!applyingJob) return;
    setAppliedJobIds([...appliedJobIds, applyingJob.id]);
    setApplicationSent(true);
    setTimeout(() => {
      setApplyingJob(null);
    }, 1500);
  };

  const handlePostJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDesc) return;
    const newJob: Job = {
      id: `posted-${Date.now()}`,
      title: newTitle,
      company: "Your Startup Inc.",
      location: newLocation || "Remote",
      type: "Full-time",
      experience: "Entry/Mid Level",
      salary: newSalary || "$100k",
      skills: newSkills.split(",").map(s => s.trim()).filter(Boolean),
      remote: true,
      sponsored: false,
      description: newDesc
    };
    setPostedJobs([...postedJobs, newJob]);
    setPostSuccess(true);
    setNewTitle("");
    setNewLocation("");
    setNewSalary("");
    setNewSkills("");
    setNewDesc("");
    setTimeout(() => setPostSuccess(false), 3000);
  };

  // Filter Logic
  const filteredJobs = JOBS_DATA.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(search.toLowerCase()) || 
                          job.company.toLowerCase().includes(search.toLowerCase()) ||
                          job.description.toLowerCase().includes(search.toLowerCase());
    const matchesLocation = locationFilter === "all" || job.location.toLowerCase().includes(locationFilter);
    const matchesRemote = !remoteOnly || job.remote;
    const matchesSkill = skillFilter === "all" || job.skills.some(s => s.toLowerCase().includes(skillFilter));
    return matchesSearch && matchesLocation && matchesRemote && matchesSkill;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-5">
        <div>
          <h2 className="font-display font-black text-white text-xl tracking-tight leading-none">Curated Opportunity Hub</h2>
          <p className="text-xs text-slate-400 mt-1.5">Direct resume matching, certified applications, and enterprise recruiting.</p>
        </div>

        {/* Sub Navigation */}
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/5 self-start">
          <button
            onClick={() => setActiveSubTab("find")}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${activeSubTab === "find" ? "bg-indigo-500 text-white shadow-sm" : "text-slate-400 hover:text-white"}`}
          >
            Find Opportunities
          </button>
          <button
            onClick={() => setActiveSubTab("saved")}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition relative ${activeSubTab === "saved" ? "bg-indigo-500 text-white shadow-sm" : "text-slate-400 hover:text-white"}`}
          >
            Saved ({savedJobIds.length})
          </button>
          <button
            onClick={() => setActiveSubTab("recruiter")}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${activeSubTab === "recruiter" ? "bg-indigo-500 text-white shadow-sm" : "text-rose-400 hover:bg-rose-950/20"}`}
          >
            <Building2 className="w-3.5 h-3.5 text-rose-400" /> Recruiter Console
          </button>
        </div>
      </div>

      {/* FIND OPPORTUNITIES PANEL */}
      {activeSubTab === "find" && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Filtering Sidebar */}
          <div className="lg:col-span-1 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 space-y-4 h-fit">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-300 flex items-center gap-1.5 border-b border-white/5 pb-2.5">
              <SlidersHorizontal className="w-4 h-4 text-indigo-400" /> Filters
            </h3>

            {/* Keyword Search */}
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-slate-400">Keyword Search</label>
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-500" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="React, engineer, cyber..."
                  className="w-full bg-[#0f172a]/50 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Location Selector */}
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-slate-400">Location</label>
              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="w-full bg-[#0f172a]/50 border border-white/10 rounded-xl p-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
              >
                <option value="all">All Locations</option>
                <option value="san francisco">San Francisco</option>
                <option value="london">London</option>
                <option value="bengaluru">Bengaluru</option>
                <option value="seattle">Seattle</option>
              </select>
            </div>

            {/* Core Tech Skills Selector */}
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-slate-400">Technology / Skill</label>
              <select
                value={skillFilter}
                onChange={(e) => setSkillFilter(e.target.value)}
                className="w-full bg-[#0f172a]/50 border border-white/10 rounded-xl p-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
              >
                <option value="all">All Tech Skills</option>
                <option value="react">React</option>
                <option value="node">Node / Go</option>
                <option value="cyber">Cyber Security</option>
                <option value="ai">AI / ML</option>
              </select>
            </div>

            {/* Remote Slider */}
            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-slate-300 font-semibold">Remote Jobs Only</span>
              <button
                onClick={() => setRemoteOnly(!remoteOnly)}
                className={`w-9 h-5 rounded-full p-0.5 transition ${remoteOnly ? "bg-indigo-500" : "bg-white/10"}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full transition transform ${remoteOnly ? "translate-x-4" : "translate-x-0"}`}></div>
              </button>
            </div>
          </div>

          {/* Jobs Listing Column */}
          <div className="lg:col-span-3 space-y-4">
            {filteredJobs.length === 0 ? (
              <div className="text-center py-16 bg-white/5 border border-dashed border-white/10 rounded-2xl backdrop-blur-md">
                <Briefcase className="w-12 h-12 text-slate-500 mx-auto" />
                <h3 className="font-display font-bold text-slate-300 text-sm mt-3">No Openings Found</h3>
                <p className="text-xs text-slate-400 max-w-xs mx-auto mt-1">Adjust your location or technology filters to view more listings.</p>
              </div>
            ) : (
              filteredJobs.map(job => (
                <div 
                  key={job.id} 
                  className={`p-5 backdrop-blur-xl border rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 transition hover:shadow-lg hover:border-indigo-500/40 relative ${job.sponsored ? "bg-indigo-950/25 border-indigo-500/30" : "bg-white/5 border-white/10"}`}
                >
                  {job.sponsored && (
                    <span className="absolute top-0 right-10 -translate-y-1/2 bg-gradient-to-r from-amber-500 to-indigo-500 text-white text-[8px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full shadow-lg">
                      Sponsored
                    </span>
                  )}

                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-display font-extrabold text-white text-base tracking-tight">{job.title}</h4>
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded ${job.type === "Internship" ? "bg-emerald-500/25 text-emerald-300" : "bg-indigo-500/25 text-indigo-300"}`}>{job.type}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-300">
                      <span className="flex items-center gap-1"><Building className="w-3.5 h-3.5 text-slate-400" /> {job.company}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {job.location}</span>
                      <span className="flex items-center gap-1"><DollarSign className="w-3.5 h-3.5 text-slate-400" /> {job.salary}</span>
                    </div>

                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed pt-1">{job.description}</p>

                    <div className="flex flex-wrap gap-1 pt-1">
                      {job.skills.map((s, idx) => (
                        <span key={idx} className="bg-white/5 text-[9px] px-2.5 py-0.5 rounded border border-white/10 font-mono text-slate-300">{s}</span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0 self-end md:self-center">
                    <button
                      onClick={() => toggleBookmark(job.id)}
                      className={`p-2.5 rounded-xl border transition ${savedJobIds.includes(job.id) ? "bg-amber-500/10 border-amber-500/30 text-amber-400" : "bg-white/5 border-white/10 text-slate-400 hover:text-white"}`}
                    >
                      <Bookmark className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleApplyClick(job)}
                      disabled={appliedJobIds.includes(job.id)}
                      className={`px-4 py-2 text-xs font-bold rounded-xl transition shadow ${appliedJobIds.includes(job.id) ? "bg-white/5 border border-white/10 text-slate-400 shadow-none cursor-default" : "bg-indigo-500 hover:bg-indigo-600 text-white cursor-pointer"}`}
                    >
                      {appliedJobIds.includes(job.id) ? "Applied" : "One-Click Apply"}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* SAVED OPPORTUNITIES PANEL */}
      {activeSubTab === "saved" && (
        <div className="space-y-4 max-w-4xl">
          <div className="border border-white/10 bg-white/5 p-4 rounded-xl flex items-center justify-between">
            <span className="text-xs text-slate-300">Your Bookmarked/Saved Careers:</span>
            <span className="text-[10px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/20 px-2 py-0.5 rounded font-bold">{savedJobIds.length} Active saved listings</span>
          </div>

          {JOBS_DATA.filter(j => savedJobIds.includes(j.id)).length === 0 ? (
            <div className="text-center py-16 bg-white/5 border border-dashed border-white/10 rounded-2xl backdrop-blur-md">
              <Bookmark className="w-12 h-12 text-slate-500 mx-auto" />
              <h3 className="font-display font-bold text-slate-300 text-sm mt-3">No Saved Jobs</h3>
              <p className="text-xs text-slate-400 max-w-xs mx-auto mt-1">Bookmark high-paying jobs in the search tab to track them here.</p>
            </div>
          ) : (
            JOBS_DATA.filter(j => savedJobIds.includes(j.id)).map(job => (
              <div key={job.id} className="p-5 bg-white/5 border border-white/10 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 transition hover:border-indigo-500/40">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-display font-bold text-white text-base">{job.title}</h4>
                    <span className="text-[9px] font-bold bg-indigo-500/25 text-indigo-300 px-2 py-0.5 rounded">{job.type}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 text-xs text-slate-300">
                    <span>{job.company}</span> • <span>{job.location}</span> • <span>{job.salary}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => toggleBookmark(job.id)}
                    className="p-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 rounded-xl text-xs transition"
                  >
                    Remove
                  </button>
                  <button
                    onClick={() => handleApplyClick(job)}
                    disabled={appliedJobIds.includes(job.id)}
                    className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-bold rounded-xl transition shadow"
                  >
                    {appliedJobIds.includes(job.id) ? "Applied" : "Apply Now"}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* RECRUITER CONSOLE PANEL */}
      {activeSubTab === "recruiter" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Post Job Form */}
          <div className="lg:col-span-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 space-y-5">
            <div className="flex justify-between items-center border-b border-white/5 pb-3">
              <div>
                <h3 className="font-display font-extrabold text-white text-sm">Post a New Job Opening</h3>
                <p className="text-[11px] text-slate-400 mt-0.5">Reach certified platform developers instantly.</p>
              </div>
              <span className="text-[10px] bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold px-2 py-0.5 rounded uppercase">Recruiter Plan Active</span>
            </div>

            {postSuccess && (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4.5 h-4.5" /> Job posted successfully to candidate stream!
              </div>
            )}

            <form onSubmit={handlePostJob} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Job Title*</label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. Lead React Developer"
                    className="w-full bg-[#0f172a]/50 border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Location / Remote status*</label>
                  <input
                    type="text"
                    required
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    placeholder="e.g. SF, CA or Remote"
                    className="w-full bg-[#0f172a]/50 border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Estimated Annual Salary</label>
                  <input
                    type="text"
                    value={newSalary}
                    onChange={(e) => setNewSalary(e.target.value)}
                    placeholder="e.g. $130,000 - $160,000"
                    className="w-full bg-[#0f172a]/50 border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Skills (Comma separated)</label>
                  <input
                    type="text"
                    value={newSkills}
                    onChange={(e) => setNewSkills(e.target.value)}
                    placeholder="React, TypeScript, AWS"
                    className="w-full bg-[#0f172a]/50 border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Job Requirements & Description*</label>
                <textarea
                  required
                  rows={4}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Describe roles and tech constraints..."
                  className="w-full bg-[#0f172a]/50 border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-bold rounded-xl text-xs transition shadow-lg shadow-rose-500/20 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Publish Job Opening
              </button>
            </form>
          </div>

          {/* Candidates Search & Recruiter plans */}
          <div className="space-y-6">
            {/* Candidate database lookup */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 space-y-4">
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-300 flex items-center gap-1.5">
                <UserCheck className="w-4 h-4 text-rose-400" /> Search Candidate Pool
              </h3>
              <p className="text-[11px] text-slate-400">Search profiles of registered users with published web resumes.</p>
              <input
                type="text"
                placeholder="Search skills e.g. Cyber Security..."
                className="w-full bg-[#0f172a]/50 border border-white/10 rounded-xl p-2 text-xs text-slate-200 focus:outline-none"
              />
              
              <div className="space-y-2 pt-2 border-t border-white/5">
                <div className="p-3 bg-[#0f172a]/40 border border-white/5 rounded-xl space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white">Vineesh Vinil</span>
                    <span className="bg-indigo-500/20 text-indigo-300 font-bold font-mono text-[9px] px-1.5 py-0.5 rounded">ATS Score: 89</span>
                  </div>
                  <p className="text-[10px] text-slate-400">Full Stack Web Engineer • React, Node, TypeScript, Cloud Functions</p>
                  <div className="flex items-center justify-between pt-1">
                    <button className="text-[10px] text-indigo-400 font-bold hover:underline flex items-center gap-1"><Download className="w-3 h-3" /> Get PDF</button>
                    <button className="text-[10px] text-rose-400 font-bold hover:underline flex items-center gap-1"><Mail className="w-3 h-3" /> Send Offer</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Paid Recruiter subscription */}
            <div className="bg-gradient-to-br from-indigo-950/20 to-purple-950/20 backdrop-blur-xl border border-rose-500/20 rounded-2xl p-5 space-y-3 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-rose-500 text-white font-bold text-[8px] uppercase px-2.5 py-0.5 rounded-bl">Enterprise</div>
              <h4 className="font-display font-black text-rose-400 text-xs uppercase tracking-widest">Enterprise Recruiter Pro</h4>
              <p className="text-[11px] text-slate-300 leading-relaxed">Direct Candidate CRM integration, auto-matches active candidates, and premium headhunting.</p>
              <div className="flex items-baseline gap-1 py-1">
                <span className="text-xl font-black text-white">$149</span>
                <span className="text-xs text-slate-400">/ month</span>
              </div>
              <button disabled className="w-full py-2 bg-rose-500/20 text-rose-300 font-bold rounded-xl border border-rose-500/30 text-xs">
                Your Company Plan Active ✓
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ONE-CLICK APPLY MODAL */}
      {applyingJob && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl p-5 space-y-4">
            {applicationSent ? (
              <div className="py-6 text-center space-y-3">
                <div className="w-12 h-12 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center mx-auto animate-bounce">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-display font-extrabold text-white text-base">Application Submitted!</h3>
                <p className="text-xs text-slate-400 max-w-xs mx-auto">Your resume and profile are transmitted directly to the HR hiring pipeline of {applyingJob.company}.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <h3 className="font-display font-extrabold text-white text-sm">Submit Job Application</h3>
                  <p className="text-xs text-slate-400 mt-1">Applying for <span className="text-indigo-400 font-bold">{applyingJob.title}</span> at {applyingJob.company}.</p>
                </div>

                {resumes.length === 0 ? (
                  <div className="p-4 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-xl text-xs space-y-1.5">
                    <p className="font-semibold">No Resumes Found!</p>
                    <p className="text-[11px] text-slate-300">You must create at least one resume first before completing job applications.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <label className="block text-[10px] uppercase font-bold text-slate-400">Select Resume Credentials</label>
                    <select
                      value={selectedResumeId}
                      onChange={(e) => setSelectedResumeId(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none"
                    >
                      {resumes.map(r => (
                        <option key={r.id} value={r.id}>{r.title} (Score: {r.score})</option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                  <button
                    onClick={() => setApplyingJob(null)}
                    className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={submitApplication}
                    disabled={resumes.length === 0}
                    className="flex-1 py-2 bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-bold rounded-xl disabled:opacity-40"
                  >
                    Transmit Application
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
