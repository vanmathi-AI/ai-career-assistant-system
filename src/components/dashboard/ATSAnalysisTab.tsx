import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { ResumeData, ATSAnalysis } from '../../types';
import { geminiService } from '../../services/gemini';
import { CheckCircle, XCircle, AlertTriangle, Lightbulb, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function ATSAnalysisTab({ data }: { data: ResumeData }) {
  const [jobDescription, setJobDescription] = useState('');
  const [analysis, setAnalysis] = useState<ATSAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    if (!jobDescription) return;
    setIsAnalyzing(true);
    try {
      const result = await geminiService.analyzeATS(data.text, jobDescription);
      setAnalysis(result);
    } catch (error) {
      console.error('ATS Analysis error:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8">
      {!analysis ? (
        <Card className="glass max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>ATS Score Analyzer</CardTitle>
            <CardDescription>Paste the target job description to check your resume compatibility.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea 
              placeholder="Paste job description here..."
              className="min-h-[300px] glass border-white/10"
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
            />
            <Button 
              className="w-full bg-blue-600 hover:bg-blue-500 text-white"
              onClick={handleAnalyze}
              disabled={isAnalyzing || !jobDescription}
            >
              {isAnalyzing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isAnalyzing ? 'Analyzing Alignment...' : 'Analyze Match Score'}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main Score Card */}
          <Card className="glass md:col-span-1">
            <CardHeader className="text-center">
              <CardTitle className="text-muted-foreground uppercase text-xs tracking-widest">ATS Match Score</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
              <div className="relative w-40 h-40 flex items-center justify-center">
                 <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="80"
                      cy="80"
                      r="70"
                      stroke="currentColor"
                      strokeWidth="10"
                      fill="transparent"
                      className="text-slate-800"
                    />
                    <circle
                      cx="80"
                      cy="80"
                      r="70"
                      stroke="currentColor"
                      strokeWidth="10"
                      fill="transparent"
                      strokeDasharray={440}
                      strokeDashoffset={440 - (440 * analysis.score) / 100}
                      strokeLinecap="round"
                      className="text-blue-500 transition-all duration-1000 ease-out"
                    />
                 </svg>
                 <span className="absolute text-4xl font-bold">{analysis.score}%</span>
              </div>
              <p className="mt-4 text-sm text-center text-slate-400 italic">
                {analysis.score > 80 ? "Perfect Match!" : analysis.score > 50 ? "Good Alignment" : "Needs Improvement"}
              </p>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setAnalysis(null)} 
                className="mt-6 text-slate-500 hover:text-white"
              >
                Change Job Description
              </Button>
            </CardContent>
          </Card>

          {/* Detailed Findings */}
          <div className="md:col-span-2 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Matching Skills */}
              <Card className="glass border-emerald-500/10">
                <CardHeader className="pb-2">
                  <CardTitle className="text-emerald-400 text-sm flex items-center gap-2">
                    <CheckCircle size={16} /> Matching Skills
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1">
                    {analysis.matchingSkills.map((skill, i) => (
                      <Badge key={i} className="bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 border-transparent">{skill}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Missing Skills */}
              <Card className="glass border-red-500/10">
                <CardHeader className="pb-2">
                  <CardTitle className="text-red-400 text-sm flex items-center gap-2">
                    <XCircle size={16} /> Missing Skills
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1">
                    {analysis.missingSkills.map((skill, i) => (
                      <Badge key={i} className="bg-red-500/10 text-red-400 hover:bg-red-500/20 border-transparent">{skill}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Strengths & Weaknesses */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <Card className="glass">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-slate-200 text-sm flex items-center gap-2">
                      <CheckCircle size={16} className="text-blue-400" /> Key Strengths
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {analysis.strengths.map((str, i) => (
                      <p key={i} className="text-xs text-slate-400">• {str}</p>
                    ))}
                  </CardContent>
               </Card>
               <Card className="glass">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-slate-200 text-sm flex items-center gap-2">
                      <AlertTriangle size={16} className="text-amber-400" /> Focus Areas
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {analysis.weaknesses.map((w, i) => (
                      <p key={i} className="text-xs text-slate-400">• {w}</p>
                    ))}
                  </CardContent>
               </Card>
            </div>

            {/* Suggestions */}
            <Card className="glass border-blue-500/10">
               <CardHeader className="pb-2">
                  <CardTitle className="text-blue-400 text-sm flex items-center gap-2">
                    <Lightbulb size={16} /> Improvement Suggestions
                  </CardTitle>
               </CardHeader>
               <CardContent className="space-y-3">
                  {analysis.suggestions.map((s, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="p-3 rounded-lg bg-blue-500/5 border border-blue-500/10 text-sm text-slate-300"
                    >
                      {s}
                    </motion.div>
                  ))}
               </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
