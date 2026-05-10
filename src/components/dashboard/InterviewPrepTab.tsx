import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ResumeData, InterviewQuestions } from '../../types';
import { geminiService } from '../../services/gemini';
import { MessageCircle, Brain, Terminal, Users, Loader2, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export default function InterviewPrepTab({ data }: { data: ResumeData }) {
  const [questions, setQuestions] = useState<InterviewQuestions | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [targetRole, setTargetRole] = useState('AI/ML Engineer');

  useEffect(() => {
    fetchQuestions();
  }, [targetRole]);

  const fetchQuestions = async () => {
    setIsLoading(true);
    try {
      const result = await geminiService.generateInterviewQuestions(data.text, targetRole);
      setQuestions(result);
    } catch (error) {
      console.error('Interview questions error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-20 gap-4">
        <Loader2 className="h-12 w-12 animate-spin text-blue-500" />
        <p className="text-slate-400 animate-pulse">Generating predictive interview questions...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="glass">
          <CardHeader>
            <CardTitle className="text-blue-400 flex items-center gap-2">
              <Users size={18} /> HR & Leadership
            </CardTitle>
            <CardDescription>Soft skills, behavior, and culture fit questions.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {questions?.hr.map((q, i) => (
              <QuestionItem key={`hr-${i}`} index={i} text={q} />
            ))}
          </CardContent>
        </Card>

        <Card className="glass">
          <CardHeader>
            <CardTitle className="text-emerald-400 flex items-center gap-2">
              <Terminal size={18} /> Core Technical
            </CardTitle>
            <CardDescription>Foundational concepts and practical knowledge.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {questions?.technical.map((q, i) => (
              <QuestionItem key={`tech-${i}`} index={i} text={q} color="emerald" />
            ))}
          </CardContent>
        </Card>

        <Card className="glass">
          <CardHeader>
            <CardTitle className="text-amber-400 flex items-center gap-2">
              <Brain size={18} /> Resume-Based (Projects)
            </CardTitle>
            <CardDescription>Deep dives into your specific work history.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {questions?.projectBased.map((q, i) => (
              <QuestionItem key={`proj-${i}`} index={i} text={q} color="amber" />
            ))}
          </CardContent>
        </Card>

        <Card className="glass bg-purple-500/5">
          <CardHeader>
            <CardTitle className="text-purple-400 flex items-center gap-2">
              <Sparkles size={18} /> Role Specific (Advanced)
            </CardTitle>
            <CardDescription>Questions specific to the {targetRole} field.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {questions?.aiMlSpecific.map((q, i) => (
              <QuestionItem key={`aiml-${i}`} index={i} text={q} color="purple" />
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-center p-8 glass rounded-3xl border-dashed border-white/20">
        <div className="text-center max-w-lg">
           <MessageCircle className="mx-auto h-12 w-12 text-slate-500 mb-4" />
           <h4 className="text-xl font-bold mb-2">Ready for a Mock Interview?</h4>
           <p className="text-slate-400 text-sm mb-6">These questions are tailored to your experience. Try answering them out loud or recording yourself to improve your delivery.</p>
           <Button onClick={fetchQuestions} variant="outline" className="border-white/10 glass">Regenerate Questions</Button>
        </div>
      </div>
    </div>
  );
}

function QuestionItem({ text, index, color = 'blue' }: { text: string, index: number, color?: string, key?: React.Key }) {
  const colors: Record<string, string> = {
    blue: 'border-blue-500/30 hover:border-blue-500/60 bg-blue-500/5',
    emerald: 'border-emerald-500/30 hover:border-emerald-500/60 bg-emerald-500/5',
    amber: 'border-amber-500/30 hover:border-amber-500/60 bg-amber-500/5',
    purple: 'border-purple-500/30 hover:border-purple-500/60 bg-purple-500/5',
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className={`p-4 rounded-xl border ${colors[color]} cursor-pointer transition-all duration-300 group`}
    >
      <div className="flex gap-4">
        <span className="text-xs font-mono opacity-30 mt-1">{(index + 1).toString().padStart(2, '0')}</span>
        <p className="text-sm text-slate-300 leading-relaxed group-hover:text-white">{text}</p>
      </div>
    </motion.div>
  );
}
