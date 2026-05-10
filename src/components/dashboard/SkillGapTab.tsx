import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ResumeData, SkillGapRoadmap } from '../../types';
import { geminiService } from '../../services/gemini';
import { Map as MapIcon, Box, ArrowRight, Loader2, BookOpen, Layers, Rocket, Briefcase } from 'lucide-react';
import { motion } from 'motion/react';

export default function SkillGapTab({ data }: { data: ResumeData }) {
  const [roadmap, setRoadmap] = useState<SkillGapRoadmap | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [targetRole, setTargetRole] = useState('AI/ML Engineer');

  useEffect(() => {
    fetchRoadmap();
  }, [targetRole]);

  const fetchRoadmap = async () => {
    setIsLoading(true);
    try {
      const result = await geminiService.generateSkillGapRoadmap(data.text, targetRole);
      setRoadmap(result);
    } catch (error) {
      console.error('Skill gap error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-20 gap-4">
        <Loader2 className="h-12 w-12 animate-spin text-blue-500" />
        <p className="text-slate-400 animate-pulse">Building your personalized learning path...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center bg-blue-600/5 p-4 rounded-xl border border-blue-500/10">
        <div className="flex items-center gap-3">
          <Layers className="text-blue-500" />
          <h3 className="font-semibold text-lg tracking-tight">Upskilling for <span className="text-blue-400">{targetRole}</span></h3>
        </div>
        <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={() => setTargetRole('Full Stack Developer')} className="text-xs">Switch to Web</Button>
            <Button variant="ghost" size="sm" onClick={() => setTargetRole('Data Scientist')} className="text-xs">Switch to Data</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left: Summary and Priorities */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="glass">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <Box size={16} className="text-orange-400" /> Missing Technologies
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {roadmap?.missingTech.map((tech, i) => (
                  <Badge key={i} variant="outline" className="text-[10px] border-orange-500/20 text-orange-200">
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="glass border-blue-500/10">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <Rocket size={16} className="text-blue-400" /> Priority Skills
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {roadmap?.prioritySkills.map((skill, i) => (
                  <li key={i} className="text-xs text-slate-300 flex items-center gap-2">
                    <ArrowRight size={12} className="text-blue-500" /> {skill}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="glass bg-indigo-500/5 border-indigo-500/10">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <BookOpen size={16} className="text-indigo-400" /> Recommended Projects
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {roadmap?.recommendedProjects.map((project, i) => (
                  <li key={i} className="text-xs text-slate-300 p-2 rounded bg-indigo-500/5 border border-indigo-500/10">
                    {project}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="glass bg-emerald-500/5 border-emerald-500/10">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <Briefcase size={16} className="text-emerald-400" /> Career Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-2 rounded bg-emerald-500/5 border border-emerald-500/10">
                <p className="text-[10px] text-slate-500 uppercase font-bold">Estimated Entry Salary</p>
                <p className="text-sm text-emerald-400 font-bold">$70k - $120k <span className="text-[10px] font-normal text-slate-500">/ year</span></p>
              </div>
              <p className="text-[10px] text-slate-400 italic leading-tight">
                Insights based on current AI/ML market trends for junior and entry-level positions.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Right: Learning Roadmap */}
        <div className="lg:col-span-3">
          <h4 className="text-xl font-bold mb-6 flex items-center gap-3">
            Your Roadmap
            <div className="h-0.5 flex-1 bg-white/5 ml-4"></div>
          </h4>
          
          <div className="space-y-12 relative before:absolute before:left-8 before:top-2 before:bottom-2 before:w-0.5 before:bg-blue-600/20">
            {roadmap?.roadmap.map((step, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative pl-20"
              >
                <div className="absolute left-0 top-0 w-16 h-16 rounded-full bg-slate-900 border-2 border-blue-500/40 flex items-center justify-center text-xl font-bold shadow-lg shadow-blue-500/10">
                  {i + 1}
                </div>
                <div className="glass p-6 rounded-2xl group hover:border-blue-500/30 transition-all duration-300">
                  <h5 className="text-lg font-bold text-blue-400 mb-2 group-hover:text-blue-300">{step.step}</h5>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">{step.description}</p>
                  
                  <div className="flex flex-wrap gap-4 mt-4 py-3 border-t border-white/5">
                    <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Suggested Resources:</span>
                    {step.resources.map((res, j) => (
                      <span key={j} className="text-xs text-blue-300/60 transition-colors hover:text-blue-300 cursor-pointer">
                        {res}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
