import React from "react";
import { ResumeData } from "../types";
import { Mail, Phone, MapPin, Globe, Github, Linkedin, Briefcase, GraduationCap, Award, BadgeCheck, Languages, Lightbulb, Users, FileText } from "lucide-react";

interface ResumePreviewProps {
  data: ResumeData;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({ data }) => {
  const {
    personalInfo,
    education = [],
    experience = [],
    skills = [],
    projects = [],
    certificates = [],
    languages = [],
    achievements = [],
    interests = [],
    references = [],
    summary = "",
    themeColor = "#7c3aed",
    fontFamily = "font-sans",
    fontSize = "md",
    templateId
  } = data;

  // Font sizing classes
  const fontSizes = {
    sm: {
      name: "text-lg md:text-xl",
      title: "text-sm",
      body: "text-xs",
      meta: "text-[10px]"
    },
    md: {
      name: "text-xl md:text-2xl",
      title: "text-base",
      body: "text-xs md:text-sm",
      meta: "text-xs"
    },
    lg: {
      name: "text-2xl md:text-3xl",
      title: "text-lg",
      body: "text-sm md:text-base",
      meta: "text-xs md:text-sm"
    }
  };

  const activeSize = fontSizes[fontSize] || fontSizes.md;

  // Inline theme helpers
  const txtColor = { color: themeColor };
  const borderCol = { borderColor: themeColor };
  const bgCol = { backgroundColor: themeColor };

  const getInitials = (name: string) => {
    if (!name) return "";
    return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
  };

  // 1. Sidebar Layout
  const renderSidebarLayout = () => {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Sidebar */}
        <div className="md:col-span-1 bg-slate-50 p-5 rounded-lg border border-slate-100 flex flex-col gap-6">
          {/* Profile Photo / Initials */}
          <div className="flex flex-col items-center text-center">
            {personalInfo?.photoURL ? (
              <img
                src={personalInfo.photoURL}
                alt={personalInfo.fullName}
                referrerPolicy="no-referrer"
                className="w-24 h-24 rounded-full object-cover border-2 shadow-sm"
                style={borderCol}
              />
            ) : (
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center text-white font-display font-bold text-2xl shadow-sm"
                style={bgCol}
              >
                {getInitials(personalInfo?.fullName)}
              </div>
            )}
            <h2 className="mt-3 font-display font-bold text-slate-800 tracking-tight leading-tight">
              {personalInfo?.fullName || "Your Name"}
            </h2>
            <p className="text-xs font-medium text-slate-500 mt-1 uppercase tracking-wider">
              {personalInfo?.title || "Target Job Role"}
            </p>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-2 text-slate-600 text-xs break-all">
            <h3 className="font-display font-bold text-slate-700 uppercase tracking-wider text-[10px] pb-1 border-b border-slate-200">
              Contact
            </h3>
            {personalInfo?.email && (
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 shrink-0" style={txtColor} />
                <span>{personalInfo.email}</span>
              </div>
            )}
            {personalInfo?.phone && (
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 shrink-0" style={txtColor} />
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo?.location && (
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 shrink-0" style={txtColor} />
                <span>{personalInfo.location}</span>
              </div>
            )}
            {personalInfo?.website && (
              <div className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 shrink-0" style={txtColor} />
                <span>{personalInfo.website}</span>
              </div>
            )}
            {personalInfo?.github && (
              <div className="flex items-center gap-2">
                <Github className="w-3.5 h-3.5 shrink-0" style={txtColor} />
                <span>{personalInfo.github}</span>
              </div>
            )}
            {personalInfo?.linkedin && (
              <div className="flex items-center gap-2">
                <Linkedin className="w-3.5 h-3.5 shrink-0" style={txtColor} />
                <span>{personalInfo.linkedin}</span>
              </div>
            )}
          </div>

          {/* Skills */}
          {skills.length > 0 && (
            <div className="flex flex-col gap-2">
              <h3 className="font-display font-bold text-slate-700 uppercase tracking-wider text-[10px] pb-1 border-b border-slate-200">
                Skills
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill) => (
                  <span
                    key={skill.id}
                    className="text-[10px] md:text-xs px-2 py-1 rounded bg-white border text-slate-700 border-slate-200 shadow-2xs font-medium"
                  >
                    {skill.name} <span className="opacity-60 text-[9px]">({skill.level})</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Languages */}
          {languages.length > 0 && (
            <div className="flex flex-col gap-2">
              <h3 className="font-display font-bold text-slate-700 uppercase tracking-wider text-[10px] pb-1 border-b border-slate-200">
                Languages
              </h3>
              <div className="flex flex-col gap-1.5 text-xs text-slate-600">
                {languages.map((lang) => (
                  <div key={lang.id} className="flex justify-between items-center">
                    <span className="font-medium">{lang.name}</span>
                    <span className="text-[10px] text-slate-400 font-mono">{lang.proficiency}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Interests */}
          {interests.length > 0 && (
            <div className="flex flex-col gap-2">
              <h3 className="font-display font-bold text-slate-700 uppercase tracking-wider text-[10px] pb-1 border-b border-slate-200">
                Interests
              </h3>
              <div className="flex flex-wrap gap-1">
                {interests.map((interest, idx) => (
                  <span key={idx} className="text-[10px] bg-slate-200/60 text-slate-600 px-2 py-0.5 rounded-sm font-sans">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Main Column */}
        <div className="md:col-span-2 flex flex-col gap-6">
          {/* Summary */}
          {summary && (
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2 pb-1 border-b-2" style={borderCol}>
                <FileText className="w-4 h-4" style={txtColor} />
                <h3 className="font-display font-bold text-slate-800 uppercase tracking-wider text-xs md:text-sm">
                  Professional Summary
                </h3>
              </div>
              <p className={`${activeSize.body} text-slate-600 leading-relaxed text-justify`}>
                {summary}
              </p>
            </div>
          )}

          {/* Work Experience */}
          {experience.length > 0 && (
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 pb-1 border-b-2" style={borderCol}>
                <Briefcase className="w-4 h-4" style={txtColor} />
                <h3 className="font-display font-bold text-slate-800 uppercase tracking-wider text-xs md:text-sm">
                  Professional Experience
                </h3>
              </div>
              <div className="flex flex-col gap-4">
                {experience.map((exp) => (
                  <div key={exp.id} className="flex flex-col gap-1">
                    <div className="flex justify-between items-start flex-wrap gap-1">
                      <div>
                        <h4 className="font-bold text-slate-800 text-sm md:text-base">{exp.role}</h4>
                        <p className="text-xs font-semibold text-slate-500">{exp.company} — {exp.location}</p>
                      </div>
                      <span className="text-xs font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                        {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                      </span>
                    </div>
                    <ul className="list-disc pl-5 mt-1 text-slate-600 text-xs md:text-sm flex flex-col gap-1">
                      {exp.description.map((bullet, idx) => (
                        <li key={idx} className="leading-relaxed">{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {education.length > 0 && (
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 pb-1 border-b-2" style={borderCol}>
                <GraduationCap className="w-4 h-4" style={txtColor} />
                <h3 className="font-display font-bold text-slate-800 uppercase tracking-wider text-xs md:text-sm">
                  Education
                </h3>
              </div>
              <div className="flex flex-col gap-3">
                {education.map((edu) => (
                  <div key={edu.id} className="flex flex-col gap-0.5">
                    <div className="flex justify-between items-start flex-wrap gap-1">
                      <div>
                        <h4 className="font-bold text-slate-800 text-sm">{edu.degree} in {edu.fieldOfStudy}</h4>
                        <p className="text-xs text-slate-500 font-medium">{edu.institution}</p>
                      </div>
                      <span className="text-xs font-mono text-slate-500">
                        {edu.startDate} - {edu.current ? "Present" : edu.endDate}
                      </span>
                    </div>
                    {edu.gpa && <p className="text-xs text-slate-500 font-mono">GPA: {edu.gpa}</p>}
                    {edu.description && <p className="text-xs text-slate-600 mt-0.5">{edu.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 pb-1 border-b-2" style={borderCol}>
                <Lightbulb className="w-4 h-4" style={txtColor} />
                <h3 className="font-display font-bold text-slate-800 uppercase tracking-wider text-xs md:text-sm">
                  Key Projects
                </h3>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {projects.map((proj) => (
                  <div key={proj.id} className="flex flex-col gap-0.5 border-l-2 border-slate-200 pl-3">
                    <div className="flex justify-between items-center">
                      <h4 className="font-bold text-slate-800 text-sm">{proj.name}</h4>
                      {proj.url && (
                        <a href={proj.url} target="_blank" rel="noreferrer" className="text-xs font-mono underline hover:text-slate-900" style={txtColor}>
                          Live Project
                        </a>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{proj.description}</p>
                    {proj.technologies && (
                      <p className="text-[10px] font-mono text-slate-400 mt-1">Tech Stack: {proj.technologies}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications & Achievements */}
          {(certificates.length > 0 || achievements.length > 0) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {certificates.length > 0 && (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 pb-1 border-b" style={borderCol}>
                    <BadgeCheck className="w-4 h-4" style={txtColor} />
                    <h3 className="font-display font-bold text-slate-800 uppercase tracking-wider text-xs">
                      Certificates
                    </h3>
                  </div>
                  <div className="flex flex-col gap-1.5 text-xs">
                    {certificates.map((cert) => (
                      <div key={cert.id} className="flex flex-col">
                        <span className="font-bold text-slate-700">{cert.name}</span>
                        <span className="text-[10px] text-slate-400 font-mono">{cert.issuer} ({cert.date})</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {achievements.length > 0 && (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 pb-1 border-b" style={borderCol}>
                    <Award className="w-4 h-4" style={txtColor} />
                    <h3 className="font-display font-bold text-slate-800 uppercase tracking-wider text-xs">
                      Achievements
                    </h3>
                  </div>
                  <div className="flex flex-col gap-1.5 text-xs">
                    {achievements.map((ach) => (
                      <div key={ach.id} className="flex flex-col">
                        <span className="font-bold text-slate-700">{ach.title}</span>
                        <span className="text-[10px] text-slate-500 mt-0.5">{ach.description}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* References */}
          {references.length > 0 && (
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 pb-1 border-b-2" style={borderCol}>
                <Users className="w-4 h-4" style={txtColor} />
                <h3 className="font-display font-bold text-slate-800 uppercase tracking-wider text-xs md:text-sm">
                  References
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {references.map((ref) => (
                  <div key={ref.id} className="text-xs bg-slate-50 p-2.5 rounded border border-slate-100 flex flex-col gap-0.5">
                    <span className="font-bold text-slate-700">{ref.name}</span>
                    <span className="text-slate-500 font-medium">{ref.relationship} — {ref.company}</span>
                    {ref.email && <span className="text-slate-400 font-mono">Email: {ref.email}</span>}
                    {ref.phone && <span className="text-slate-400 font-mono">Phone: {ref.phone}</span>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // 2. Single Column / Classic Layout
  const renderSingleLayout = () => {
    return (
      <div className="flex flex-col gap-6">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-4 pb-4 border-b-4" style={borderCol}>
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h1 className="font-display font-extrabold text-slate-800 tracking-tight leading-none" style={txtColor}>
              {personalInfo?.fullName || "Your Name"}
            </h1>
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-widest mt-1.5">
              {personalInfo?.title || "Target Professional Role"}
            </p>
          </div>
          <div className="flex flex-col md:items-end text-xs text-slate-500 gap-1.5 text-center md:text-right">
            {personalInfo?.email && <div className="flex items-center gap-2 md:justify-end"><Mail className="w-3.5 h-3.5 shrink-0" /> {personalInfo.email}</div>}
            {personalInfo?.phone && <div className="flex items-center gap-2 md:justify-end"><Phone className="w-3.5 h-3.5 shrink-0" /> {personalInfo.phone}</div>}
            {personalInfo?.location && <div className="flex items-center gap-2 md:justify-end"><MapPin className="w-3.5 h-3.5 shrink-0" /> {personalInfo.location}</div>}
            {(personalInfo?.website || personalInfo?.github || personalInfo?.linkedin) && (
              <div className="flex flex-wrap items-center justify-center md:justify-end gap-2.5 mt-1">
                {personalInfo.website && <a href={personalInfo.website} target="_blank" rel="noreferrer" className="hover:underline font-medium flex items-center gap-1"><Globe className="w-3.5 h-3.5" /> Site</a>}
                {personalInfo.github && <a href={personalInfo.github} target="_blank" rel="noreferrer" className="hover:underline font-medium flex items-center gap-1"><Github className="w-3.5 h-3.5" /> GitHub</a>}
                {personalInfo.linkedin && <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="hover:underline font-medium flex items-center gap-1"><Linkedin className="w-3.5 h-3.5" /> LinkedIn</a>}
              </div>
            )}
          </div>
        </div>

        {/* Summary */}
        {summary && (
          <div className="flex flex-col gap-1.5">
            <h3 className="font-display font-bold text-slate-800 uppercase tracking-wider text-xs md:text-sm" style={txtColor}>
              Professional Summary
            </h3>
            <p className={`${activeSize.body} text-slate-600 leading-relaxed text-justify`}>
              {summary}
            </p>
          </div>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <div className="flex flex-col gap-3">
            <h3 className="font-display font-bold text-slate-800 uppercase tracking-wider text-xs md:text-sm border-b pb-1" style={{ ...borderCol, color: themeColor }}>
              Experience
            </h3>
            <div className="flex flex-col gap-4">
              {experience.map((exp) => (
                <div key={exp.id} className="flex flex-col gap-1">
                  <div className="flex justify-between items-start flex-wrap gap-1">
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm md:text-base">{exp.role}</h4>
                      <p className="text-xs font-semibold text-slate-500">{exp.company} — {exp.location}</p>
                    </div>
                    <span className="text-xs font-mono text-slate-600">
                      {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                    </span>
                  </div>
                  <ul className="list-disc pl-5 mt-1 text-slate-600 text-xs md:text-sm flex flex-col gap-1">
                    {exp.description.map((bullet, idx) => (
                      <li key={idx} className="leading-relaxed">{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div className="flex flex-col gap-3">
            <h3 className="font-display font-bold text-slate-800 uppercase tracking-wider text-xs md:text-sm border-b pb-1" style={{ ...borderCol, color: themeColor }}>
              Education
            </h3>
            <div className="flex flex-col gap-3">
              {education.map((edu) => (
                <div key={edu.id} className="flex justify-between items-start flex-wrap gap-2">
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">{edu.degree} in {edu.fieldOfStudy}</h4>
                    <p className="text-xs text-slate-500 font-medium">{edu.institution} {edu.gpa && `— GPA: ${edu.gpa}`}</p>
                    {edu.description && <p className="text-xs text-slate-600 mt-1">{edu.description}</p>}
                  </div>
                  <span className="text-xs font-mono text-slate-500">
                    {edu.startDate} - {edu.current ? "Present" : edu.endDate}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <div className="flex flex-col gap-2">
            <h3 className="font-display font-bold text-slate-800 uppercase tracking-wider text-xs border-b pb-1" style={{ ...borderCol, color: themeColor }}>
              Skills & Expertise
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <span
                  key={skill.id}
                  className="text-xs bg-slate-50 border border-slate-200 px-3 py-1 rounded font-medium text-slate-700"
                >
                  {skill.name} <span className="text-[10px] text-slate-400">({skill.level})</span>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <div className="flex flex-col gap-3">
            <h3 className="font-display font-bold text-slate-800 uppercase tracking-wider text-xs border-b pb-1" style={{ ...borderCol, color: themeColor }}>
              Key Projects
            </h3>
            <div className="grid grid-cols-1 gap-3">
              {projects.map((proj) => (
                <div key={proj.id} className="flex flex-col gap-1">
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold text-slate-800 text-sm">{proj.name}</h4>
                    {proj.url && <a href={proj.url} target="_blank" rel="noreferrer" className="text-xs font-mono hover:underline" style={txtColor}>Link</a>}
                  </div>
                  <p className="text-xs text-slate-600">{proj.description}</p>
                  {proj.technologies && <p className="text-[10px] font-mono text-slate-400">Tech: {proj.technologies}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Dynamic Dual Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
          {/* Languages & Interests */}
          {(languages.length > 0 || interests.length > 0) && (
            <div className="flex flex-col gap-3">
              {languages.length > 0 && (
                <div className="flex flex-col gap-1.5">
                  <h4 className="font-display font-bold text-slate-700 uppercase tracking-wider text-xs">Languages</h4>
                  <div className="flex flex-wrap gap-2">
                    {languages.map((lang) => (
                      <span key={lang.id} className="text-xs text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                        {lang.name} ({lang.proficiency})
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {interests.length > 0 && (
                <div className="flex flex-col gap-1.5">
                  <h4 className="font-display font-bold text-slate-700 uppercase tracking-wider text-xs">Interests</h4>
                  <p className="text-xs text-slate-600">{interests.join(", ")}</p>
                </div>
              )}
            </div>
          )}

          {/* Certifications */}
          {certificates.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <h4 className="font-display font-bold text-slate-700 uppercase tracking-wider text-xs">Certifications</h4>
              <div className="flex flex-col gap-1 text-xs text-slate-600">
                {certificates.map((cert) => (
                  <span key={cert.id}>• {cert.name} — <span className="text-[10px] text-slate-400 font-mono">{cert.issuer}</span></span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // We fall back to Classic/Single Column for split and minimal modes as they serve as beautiful standard layouts
  const renderLayout = () => {
    switch (data.templateId.includes("sidebar") ? "sidebar" : "single") {
      case "sidebar":
        return renderSidebarLayout();
      case "single":
      default:
        return renderSingleLayout();
    }
  };

  return (
    <div
      id="resume-a4-preview-sheet"
      className={`w-full max-w-4xl mx-auto bg-white text-slate-800 p-6 md:p-12 shadow-xl border border-slate-200/80 rounded-md transition-all duration-300 ${fontFamily}`}
      style={{ minHeight: "1050px" }}
    >
      {renderLayout()}
    </div>
  );
};
