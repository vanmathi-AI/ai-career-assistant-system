# AI Career Assistant System

A professional, AI-powered career assistant built with React, Vite, and Google's Gemini 1.5 Flash. This tool helps students and freshers analyze resumes, identify skill gaps, and prepare for interviews using advanced AI models.

## Features

- **Resume Parsing**: Extract technical/soft skills, projects, and education from PDF resumes.
- **ATS Analysis**: Compare your resume with a job description and get a matching score, strengths, and weaknesses.
- **Skill Gap Analyzer**: Identify missing technologies and get a personalized learning roadmap.
- **AI Resume Optimizer**: Rewrite your resume using action verbs and ATS-friendly language.
- **Predictive Interview Prep**: Generate HR and technical questions tailored to your profile and target role.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS 4, Framer Motion
- **UI Components**: shadcn/ui
- **AI Engine**: Google Gemini 1.5 Flash (@google/genai)
- **PDF Extraction**: PDF.js (`pdfjs-dist`)

## Setup Instructions

1. **Clone the project**
2. **Install Dependencies**:
   ```bash
   npm install
   ```
3. **Configure Environment**:
   - Create a `.env` file in the root.
   - Add your Gemini API Key:
     ```env
     GEMINI_API_KEY=your_api_key_here
     ```
4. **Run the App**:
   ```bash
   npm run dev
   ```

## Project Structure

- `src/components/dashboard/`: Individual tabs and feature modules.
- `src/services/`: AI and PDF parsing logic.
- `src/types/`: TypeScript definitions for the data models.
- `src/App.tsx`: Layout and state management.

## Contributing

This was built as a modern web application demonstration for AI Studio. Feel free to fork and extend it with more features like LinkedIn integration or automated JD scraping.
