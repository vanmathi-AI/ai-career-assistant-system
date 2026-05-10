import { GoogleGenAI, Type } from "@google/genai";
import { ATSAnalysis, ResumeData, SkillGapRoadmap, InterviewQuestions } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const geminiService = {
  async extractResumeInfo(text: string): Promise<ResumeData> {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Extract the following information from this resume text and return it in JSON format:
      Technical Skills, Soft Skills, Programming Languages, Frameworks, Tools, Projects, Education.
      
      Resume text:
      ${text}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            skills: {
              type: Type.OBJECT,
              properties: {
                technical: { type: Type.ARRAY, items: { type: Type.STRING } },
                soft: { type: Type.ARRAY, items: { type: Type.STRING } },
                programming: { type: Type.ARRAY, items: { type: Type.STRING } },
                frameworks: { type: Type.ARRAY, items: { type: Type.STRING } },
                tools: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ["technical", "soft", "programming", "frameworks", "tools"]
            },
            projects: { type: Type.ARRAY, items: { type: Type.STRING } },
            education: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["skills", "projects", "education"]
        }
      }
    });

    const data = JSON.parse(response.text || '{}');
    return { ...data, text };
  },

  async analyzeATS(resumeText: string, jobDescription: string): Promise<ATSAnalysis> {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze the resume against the job description and provide:
      - ATS score (0-100)
      - matching skills
      - missing skills
      - strengths
      - weaknesses
      - suggestions
      
      Resume:
      ${resumeText}
      
      Job Description:
      ${jobDescription}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER },
            matchingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
            missingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
            suggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["score", "matchingSkills", "missingSkills", "strengths", "weaknesses", "suggestions"]
        }
      }
    });

    return JSON.parse(response.text || '{}');
  },

  async generateSkillGapRoadmap(resumeText: string, targetRole: string): Promise<SkillGapRoadmap> {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Identify missing skills and generate a learning roadmap for becoming a ${targetRole} based on this resume.
      Provide: missing technologies, a step-by-step roadmap with descriptions and resources, priority skills, and recommended projects.
      
      Resume:
      ${resumeText}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            missingTech: { type: Type.ARRAY, items: { type: Type.STRING } },
            roadmap: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  step: { type: Type.STRING },
                  description: { type: Type.STRING },
                  resources: { type: Type.ARRAY, items: { type: Type.STRING } }
                },
                required: ["step", "description", "resources"]
              }
            },
            prioritySkills: { type: Type.ARRAY, items: { type: Type.STRING } },
            recommendedProjects: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["missingTech", "roadmap", "prioritySkills", "recommendedProjects"]
        }
      }
    });

    return JSON.parse(response.text || '{}');
  },

  async improveResume(resumeText: string, targetRole: string): Promise<string> {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Rewrite this resume professionally for ${targetRole} roles with strong action verbs and ATS-friendly wording.
      Focus on improving summary, project descriptions, and overall compatibility.
      Keep it high quality and structured.
      
      Resume:
      ${resumeText}`,
    });

    return response.text || '';
  },

  async generateInterviewQuestions(resumeText: string, targetRole: string): Promise<InterviewQuestions> {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate HR, technical, project-based, and AI/ML fresher interview questions for a candidate with this resume applying for a ${targetRole} role.
      
      Resume:
      ${resumeText}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            hr: { type: Type.ARRAY, items: { type: Type.STRING } },
            technical: { type: Type.ARRAY, items: { type: Type.STRING } },
            projectBased: { type: Type.ARRAY, items: { type: Type.STRING } },
            aiMlSpecific: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["hr", "technical", "projectBased", "aiMlSpecific"]
        }
      }
    });

    return JSON.parse(response.text || '{}');
  }
};
