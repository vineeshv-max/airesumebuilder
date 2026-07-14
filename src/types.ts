export interface PersonalInfo {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  github: string;
  linkedin: string;
  photoURL: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  current: boolean;
  gpa: string;
  description: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string[]; // Bullets
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Expert";
}

export interface Project {
  id: string;
  name: string;
  description: string;
  url: string;
  technologies: string;
}

export interface Certificate {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url: string;
}

export interface Language {
  id: string;
  name: string;
  proficiency: "Native" | "Fluent" | "Professional" | "Conversational";
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
}

export interface Reference {
  id: string;
  name: string;
  relationship: string;
  company: string;
  email: string;
  phone: string;
}

export interface ResumeData {
  id: string;
  userId: string;
  title: string;
  templateId: string;
  themeColor: string;
  fontFamily: string;
  fontSize: "sm" | "md" | "lg";
  personalInfo: PersonalInfo;
  education: Education[];
  experience: Experience[];
  skills: Skill[];
  projects: Project[];
  certificates: Certificate[];
  languages: Language[];
  achievements: Achievement[];
  interests: string[];
  references: Reference[];
  summary: string;
  score: number;
  isPublished: boolean;
  portfolioUrl: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  role: "user" | "admin";
  subscriptionPlan: "free" | "premium";
  credits: number;
  createdAt: string;
  updatedAt: string;
}

export interface DownloadLog {
  id: string;
  userId: string;
  resumeId: string;
  format: "pdf" | "json";
  timestamp: string;
}

export interface FeedbackLog {
  id: string;
  userId: string;
  email: string;
  message: string;
  rating: number;
  timestamp: string;
}

export interface PaymentLog {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  plan: string;
  status: "success" | "failed" | "pending";
  provider: "stripe" | "razorpay";
  timestamp: string;
}
