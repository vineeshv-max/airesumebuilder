export interface TemplateMetadata {
  id: string;
  name: string;
  category: "professional" | "modern" | "ats" | "creative";
  fontFamily: "font-sans" | "font-serif" | "font-mono";
  defaultColor: string;
  layout: "single" | "sidebar" | "split" | "minimal";
  description: string;
}

export const TEMPLATES: TemplateMetadata[] = [
  // 10 Professional / Corporate Templates
  { id: "corp-executive", name: "Corporate Executive", category: "professional", fontFamily: "font-sans", defaultColor: "#1e3a8a", layout: "single", description: "Bold navy header with clear borders. Ideal for managers and executives." },
  { id: "slate-boardroom", name: "Slate Boardroom", category: "professional", fontFamily: "font-sans", defaultColor: "#334155", layout: "single", description: "Modern executive template with slate grey highlights and spacious padding." },
  { id: "emerald-pro", name: "Emerald Professional", category: "professional", fontFamily: "font-sans", defaultColor: "#065f46", layout: "single", description: "Polished emerald theme, excellent for finance or healthcare experts." },
  { id: "classic-indigo", name: "Classic Indigo", category: "professional", fontFamily: "font-sans", defaultColor: "#4f46e5", layout: "single", description: "Traditional elegant template using indigo separators and centered headers." },
  { id: "royal-legacy", name: "Royal Legacy", category: "professional", fontFamily: "font-serif", defaultColor: "#1d4ed8", layout: "single", description: "Serif font selection with classic right-aligned dates for traditional fields." },
  { id: "burgundy-lead", name: "Burgundy Leader", category: "professional", fontFamily: "font-sans", defaultColor: "#991b1b", layout: "single", description: "Sophisticated deep red styling for sales and marketing professionals." },
  { id: "graphite-clean", name: "Graphite Corporate", category: "professional", fontFamily: "font-sans", defaultColor: "#1f2937", layout: "single", description: "Conservative charcoal lines with bold capitalized sections." },
  { id: "ocean-consultant", name: "Ocean Consultant", category: "professional", fontFamily: "font-sans", defaultColor: "#0369a1", layout: "single", description: "Refined sky and ocean accents designed for consultants and advisors." },
  { id: "crimson-peak", name: "Crimson Peak", category: "professional", fontFamily: "font-sans", defaultColor: "#be123c", layout: "single", description: "High impact crimson bars highlighting key structural credentials." },
  { id: "forest-senior", name: "Forest Senior", category: "professional", fontFamily: "font-sans", defaultColor: "#14532d", layout: "single", description: "Traditional dark green theme symbolizing stability and growth." },

  // 10 Modern Templates
  { id: "modern-sidebar", name: "Modern Sidebar", category: "modern", fontFamily: "font-sans", defaultColor: "#7c3aed", layout: "sidebar", description: "Two-column design. Left sidebar holds contact/skills, main has experience." },
  { id: "minimal-sky", name: "Minimal Sky", category: "modern", fontFamily: "font-sans", defaultColor: "#0ea5e9", layout: "minimal", description: "Ultra-clean layout with dynamic sky-blue badges and compact spacing." },
  { id: "violet-grid", name: "Violet Grid", category: "modern", fontFamily: "font-sans", defaultColor: "#8b5cf6", layout: "split", description: "Grid alignment splitting professional details into eye-catching blocks." },
  { id: "amber-digital", name: "Amber Digital", category: "modern", fontFamily: "font-mono", defaultColor: "#d97706", layout: "sidebar", description: "Highly interactive tech style with warm amber alerts and clear tags." },
  { id: "rose-creative", name: "Rose Creative", category: "modern", fontFamily: "font-serif", defaultColor: "#db2777", layout: "sidebar", description: "Charming serif template with warm rose accents for designers and writers." },
  { id: "cyan-futuristic", name: "Cyan Tech", category: "modern", fontFamily: "font-mono", defaultColor: "#0891b2", layout: "split", description: "Futuristic dual layout focusing on programming projects and hackathons." },
  { id: "teal-asymmetry", name: "Teal Asymmetry", category: "modern", fontFamily: "font-sans", defaultColor: "#0d9488", layout: "sidebar", description: "Off-center sidebar positioning to present high levels of skills on first view." },
  { id: "fuchsia-impact", name: "Fuchsia Accent", category: "modern", fontFamily: "font-sans", defaultColor: "#c084fc", layout: "minimal", description: "Vibrant fuchsia accents for a fresh graduate with creative flair." },
  { id: "charcoal-gradient", name: "Charcoal Fusion", category: "modern", fontFamily: "font-sans", defaultColor: "#374151", layout: "split", description: "Modern charcoal splits keeping the focus on technical achievements." },
  { id: "bronze-vibe", name: "Bronze Artisan", category: "modern", fontFamily: "font-serif", defaultColor: "#b45309", layout: "minimal", description: "Earthy tones paired with classic fonts for art directors and copywriters." },

  // 10 ATS-Friendly / Resume Screener Approved Templates
  { id: "ats-standard", name: "ATS Clean Standard", category: "ats", fontFamily: "font-sans", defaultColor: "#000000", layout: "single", description: "Highly parsable, strict single-column layout without tables or icons." },
  { id: "ats-academic", name: "ATS Academic CV", category: "ats", fontFamily: "font-serif", defaultColor: "#111827", layout: "single", description: "Traditional serif styling meeting rigorous university and research standards." },
  { id: "ats-bold-title", name: "ATS Bold Title", category: "ats", fontFamily: "font-sans", defaultColor: "#000000", layout: "single", description: "Focuses on bold titles and direct summaries for mechanical parsing." },
  { id: "ats-lightweight", name: "ATS Lightweight", category: "ats", fontFamily: "font-sans", defaultColor: "#1f2937", layout: "single", description: "Extremely clean, minimal margins to pack 2 pages into 1 parseable flow." },
  { id: "ats-engineering", name: "ATS Software Engineer", category: "ats", fontFamily: "font-mono", defaultColor: "#0f172a", layout: "single", description: "Strict mono-styled spacing ideal for developers going through tech portals." },
  { id: "ats-minimalist", name: "ATS Minimalist Black", category: "ats", fontFamily: "font-sans", defaultColor: "#000000", layout: "single", description: "No visual distractions, perfect hierarchy optimized for high volume applications." },
  { id: "ats-corporate-navy", name: "ATS Corporate Navy", category: "ats", fontFamily: "font-sans", defaultColor: "#1e3a8a", layout: "single", description: "Clean navy titles with standard separators allowed by ATS readers." },
  { id: "ats-simple-border", name: "ATS Simple Border", category: "ats", fontFamily: "font-sans", defaultColor: "#374151", layout: "single", description: "Includes highly readable dividers between education and work history." },
  { id: "ats-executive-pure", name: "ATS Executive Pure", category: "ats", fontFamily: "font-serif", defaultColor: "#000000", layout: "single", description: "Pure Times New Roman style with bold and italic contrasts for key milestones." },
  { id: "ats-product-owner", name: "ATS Product Owner", category: "ats", fontFamily: "font-sans", defaultColor: "#0284c7", layout: "single", description: "Sky blue section titles with strict linear structure for rapid reading." },

  // 10 Creative / Portfolio-first Templates
  { id: "creative-neon", name: "Creative Neon", category: "creative", fontFamily: "font-mono", defaultColor: "#ec4899", layout: "split", description: "High contrast neon elements for content creators and web developers." },
  { id: "editorial-serif", name: "Editorial Serif", category: "creative", fontFamily: "font-serif", defaultColor: "#7c2d12", layout: "minimal", description: "Magazine editorial layout with massive serif name and custom summary spacing." },
  { id: "orange-pop", name: "Orange Pop", category: "creative", fontFamily: "font-sans", defaultColor: "#f97316", layout: "sidebar", description: "Bright energetic layout for product designers and startup staff." },
  { id: "lime-creative", name: "Lime Creative", category: "creative", fontFamily: "font-mono", defaultColor: "#84cc16", layout: "split", description: "Avant-garde developer layout with lime-green highlight cards." },
  { id: "warm-earth", name: "Warm Earth", category: "creative", fontFamily: "font-serif", defaultColor: "#854d0e", layout: "sidebar", description: "Soft cream visual backgrounds with earth-colored headings." },
  { id: "retro-console", name: "Retro Terminal", category: "creative", fontFamily: "font-mono", defaultColor: "#10b981", layout: "single", description: "Designed to look like a terminal interface, perfect for Linux pros." },
  { id: "sunset-gold", name: "Sunset Gold", category: "creative", fontFamily: "font-sans", defaultColor: "#ca8a04", layout: "split", description: "Warm sunset highlights emphasizing certifications and media projects." },
  { id: "lavender-soft", name: "Lavender Soft", category: "creative", fontFamily: "font-sans", defaultColor: "#a855f7", layout: "minimal", description: "Calm lavender details for mental health pros or instructional designers." },
  { id: "coral-adventure", name: "Coral Adventure", category: "creative", fontFamily: "font-sans", defaultColor: "#f43f5e", layout: "sidebar", description: "Bold coral layout for social media managers and travel bloggers." },
  { id: "nordic-chill", name: "Nordic Frost", category: "creative", fontFamily: "font-sans", defaultColor: "#14b8a6", layout: "split", description: "Teal and ice-grey bento styled sections matching scandinavian design." }
];
