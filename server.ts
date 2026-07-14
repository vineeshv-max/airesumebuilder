import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  app.use(express.json());
  const PORT = 3000;

  // Initialize Gemini SDK with telemetry header
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // ----------------------------------------------------
  // AI ENDPOINTS
  // ----------------------------------------------------

  // 1. Generate Summary
  app.post("/api/ai/generate-summary", async (req, res) => {
    try {
      const { title, experience, skills } = req.body;
      const prompt = `Generate a highly professional, ATS-optimized resume summary for a candidate with the target title "${title || "Professional"}".
Their experience includes: ${JSON.stringify(experience || [])}.
Their skills are: ${JSON.stringify(skills || [])}.

Generate 3 distinct resume summary options. Keep each summary concise, action-oriented, and limited to 2-3 sentences.
Return the response strictly as a JSON array of strings. Do not include markdown block ticks like \`\`\`json outside of the JSON output. Example output: ["Summary 1", "Summary 2", "Summary 3"]`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const text = response.text || "[]";
      res.json({ result: JSON.parse(text) });
    } catch (error) {
      console.error("Generate Summary Error:", error);
      res.status(500).json({ error: error instanceof Error ? error.message : String(error) });
    }
  });

  // 2. Improve Resume Bullet Points / Content
  app.post("/api/ai/improve-bullet", async (req, res) => {
    try {
      const { bullet, role, industry } = req.body;
      const prompt = `Improve this professional resume bullet point to make it more impactful, metric-driven, and ATS-friendly:
"${bullet}"
For role: "${role || "Professional"}" in industry: "${industry || "General"}".

Provide 3 distinct improved alternatives using strong action verbs and quantifying achievements if possible (give representative placeholders like [X]% or $[X] if real numbers are missing).
Return the response strictly as a JSON array of strings. Do not include markdown block ticks.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const text = response.text || "[]";
      res.json({ result: JSON.parse(text) });
    } catch (error) {
      console.error("Improve Bullet Error:", error);
      res.status(500).json({ error: error instanceof Error ? error.message : String(error) });
    }
  });

  // 3. Grammar Correction
  app.post("/api/ai/check-grammar", async (req, res) => {
    try {
      const { text } = req.body;
      const prompt = `Review the following text for spelling, grammar, and professional tone issues:
"${text}"

Provide the corrected text and a brief bullet list of explanation/notes for what was corrected.
Return the response strictly as a JSON object with this shape:
{
  "correctedText": "...",
  "notes": ["note 1", "note 2"]
}
Do not include markdown block ticks outside the JSON output.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const result = response.text || "{}";
      res.json(JSON.parse(result));
    } catch (error) {
      console.error("Check Grammar Error:", error);
      res.status(500).json({ error: error instanceof Error ? error.message : String(error) });
    }
  });

  // 4. ATS Optimization, Keyword Suggestions, and Scoring
  app.post("/api/ai/analyze-ats", async (req, res) => {
    try {
      const { resumeData, jobDescription } = req.body;
      const prompt = `You are an expert ATS (Applicant Tracking System) recruiter. Review this resume data against the provided target job description.

Resume Data:
${JSON.stringify(resumeData)}

Target Job Description:
${jobDescription || "Not provided. Analyze generally for modern standards."}

Provide a comprehensive ATS audit.
Return the response strictly as a JSON object with the following schema:
{
  "score": 75, // integer out of 100
  "matchingKeywords": ["keyword1", "keyword2"], // keywords found in both
  "missingKeywords": ["keyword3", "keyword4"], // important keywords in JD missing from resume
  "formattingIssues": ["issue 1", "issue 2"], // layout or font compatibility issues
  "improvementSuggestions": ["suggestion 1", "suggestion 2"] // actionable improvements
}
Do not include markdown block ticks outside the JSON output.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const result = response.text || "{}";
      res.json(JSON.parse(result));
    } catch (error) {
      console.error("Analyze ATS Error:", error);
      res.status(500).json({ error: error instanceof Error ? error.message : String(error) });
    }
  });

  // 5. Interview Tips & Career Suggestions
  app.post("/api/ai/interview-prep", async (req, res) => {
    try {
      const { title, skills, experience } = req.body;
      const prompt = `Given the candidate's professional profile:
Title: "${title || "Candidate"}"
Skills: ${JSON.stringify(skills || [])}
Experience: ${JSON.stringify(experience || [])}

Provide:
1. 3 tailored, behavior-based or technical interview questions.
2. The optimal strategy to answer each question (using STAR method).
3. 3 specific career paths or growth suggestions based on this profile.

Return the response strictly as a JSON object with this schema:
{
  "questions": [
    {
      "question": "...",
      "strategy": "..."
    }
  ],
  "careerSuggestions": ["suggestion 1", "suggestion 2", "suggestion 3"]
}
Do not include markdown block ticks outside the JSON output.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const result = response.text || "{}";
      res.json(JSON.parse(result));
    } catch (error) {
      console.error("Interview Prep Error:", error);
      res.status(500).json({ error: error instanceof Error ? error.message : String(error) });
    }
  });

  // 6. Cover Letter Generator
  app.post("/api/ai/generate-cover-letter", async (req, res) => {
    try {
      const { resumeData, companyName, jobTitle, jobDescription } = req.body;
      const prompt = `You are a professional cover letter writer. Draft an engaging, highly persuasive cover letter based on this candidate's resume and the target company:

Candidate Resume:
${JSON.stringify(resumeData)}

Target Job:
- Title: "${jobTitle || "Professional"}"
- Company: "${companyName || "Target Company"}"
- Job Description: "${jobDescription || "General Role"}"

Format the output cleanly in plain text with appropriate placeholders (like [Date], [Hiring Manager Name] if not known). Ensure it has:
- A compelling opening hook
- A middle paragraph linking candidate's specific metrics & projects to the job
- A strong call-to-action closing

Return the response strictly as a JSON object with this schema:
{
  "subject": "Cover Letter: [Job Title] - [Candidate Name]",
  "body": "Full body of the letter..."
}
Do not include markdown block ticks outside the JSON output.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const result = response.text || "{}";
      res.json(JSON.parse(result));
    } catch (error) {
      console.error("Cover Letter Error:", error);
      res.status(500).json({ error: error instanceof Error ? error.message : String(error) });
    }
  });

  // 7. LinkedIn Summary Generator
  app.post("/api/ai/generate-linkedin-summary", async (req, res) => {
    try {
      const { resumeData } = req.body;
      const prompt = `Generate a compelling, highly clickable, and friendly LinkedIn "About" summary based on this resume:
${JSON.stringify(resumeData)}

Provide 3 style options:
1. "Storytelling & Passionate" (engaging narrative format)
2. "Impact & Metrics" (bullet-heavy, focused on results)
3. "Modern & Short" (concise, high energy)

Return the response strictly as a JSON object with this schema:
{
  "storytelling": "...",
  "impact": "...",
  "modern": "..."
}
Do not include markdown block ticks outside the JSON output.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const result = response.text || "{}";
      res.json(JSON.parse(result));
    } catch (error) {
      console.error("LinkedIn Summary Error:", error);
      res.status(500).json({ error: error instanceof Error ? error.message : String(error) });
    }
  });

  // 8. Premium AI Career Assistant Chat
  app.post("/api/ai/career-chat", async (req, res) => {
    try {
      const { chatHistory, userMessage } = req.body;
      
      const systemInstruction = `You are a world-class Senior Career Coach, Talent Acquisition Expert, and Startup Mentor.
Your role is to help candidates build careers, prepare for interviews, master salary negotiations, design concrete learning roadmaps, find jobs, and refine resumes.

Deliver highly specific, actionable, encouraging, and deeply technical career coaching advice.
Ensure formatting is clean and structural, using bold terms, small bullet lists, and easy readability.
If the candidate asks about learning roadmaps, provide detailed step-by-step technological progressions.
If they ask about salary negotiations, provide exact word-for-word templates and conversation scripts they can use.`;

      // Build context from history
      let context = systemInstruction + "\n\n";
      if (Array.isArray(chatHistory)) {
        chatHistory.forEach((msg: any) => {
          const senderName = msg.sender === "user" ? "Candidate" : "Coach";
          context += `${senderName}: ${msg.text}\n`;
        });
      }
      context += `Candidate: ${userMessage}\nCoach:`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: context,
      });

      res.json({ text: response.text || "I apologize, I'm having trouble formulating a response. Please ask me again." });
    } catch (error) {
      console.error("Career Chat Error:", error);
      res.status(500).json({ error: error instanceof Error ? error.message : String(error) });
    }
  });

  // ----------------------------------------------------
  // VITE OR STATIC FILE MIDDLEWARE
  // ----------------------------------------------------
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
