export interface ResumeData {
  text: string;
  skills: {
    technical: string[];
    soft: string[];
    programming: string[];
    frameworks: string[];
    tools: string[];
  };
  projects: string[];
  education: string[];
}

export interface ATSAnalysis {
  score: number;
  matchingSkills: string[];
  missingSkills: string[];
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

export interface SkillGapRoadmap {
  missingTech: string[];
  roadmap: {
    step: string;
    description: string;
    resources: string[];
  }[];
  prioritySkills: string[];
  recommendedProjects: string[];
}

export interface InterviewQuestions {
  hr: string[];
  technical: string[];
  projectBased: string[];
  aiMlSpecific: string[];
}
