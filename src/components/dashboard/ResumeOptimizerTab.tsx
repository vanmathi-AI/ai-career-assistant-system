import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ResumeData } from '../../types';
import { geminiService } from '../../services/gemini';
import { Sparkles, Copy, FileCheck, Loader2, Wand2, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ResumeOptimizerTab({ data }: { data: ResumeData }) {
  const [improvedResume, setImprovedResume] = useState('');
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [targetRole, setTargetRole] = useState('AI/ML Engineer');
  const [copied, setCopied] = useState(false);

  const handleOptimize = async () => {
    setIsOptimizing(true);
    try {
      const result = await geminiService.improveResume(data.text, targetRole);
      setImprovedResume(result);
    } catch (error) {
      console.error('Resume optimization error:', error);
    } finally {
      setIsOptimizing(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(improvedResume);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Configuration */}
        <div className="space-y-6">
           <Card className="glass overflow-hidden border-none shadow-2xl shadow-blue-900/20">
              <div className="h-2 bg-linear-to-r from-blue-600 to-indigo-600"></div>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wand2 className="text-blue-400" /> AI Optimizer
                </CardTitle>
                <CardDescription>
                  Our AI will study your current resume and rewrite it for maximum ATS compatibility and professional impact.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                   <label className="text-xs uppercase tracking-widest text-slate-500 font-bold block mb-2">Target Job Title</label>
                   <input 
                     type="text" 
                     className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500/50 transition-all font-medium"
                     value={targetRole}
                     onChange={(e) => setTargetRole(e.target.value)}
                   />
                </div>
                
                <div className="p-4 bg-blue-500/5 rounded-xl border border-blue-500/10">
                   <h5 className="text-sm font-bold text-blue-400 mb-2">Optimizer Strategy:</h5>
                   <ul className="text-xs text-slate-400 space-y-2">
                      <li className="flex items-center gap-2"><Sparkles size={12} /> Action-verb enhancement</li>
                      <li className="flex items-center gap-2"><Sparkles size={12} /> ATS keyword injection</li>
                      <li className="flex items-center gap-2"><Sparkles size={12} /> Professional summary crafting</li>
                      <li className="flex items-center gap-2"><Sparkles size={12} /> Achievement-focused formatting</li>
                   </ul>
                </div>

                <Button 
                  onClick={handleOptimize} 
                  disabled={isOptimizing}
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30 py-6 text-lg font-bold"
                >
                  {isOptimizing ? <Loader2 className="animate-spin mr-2" /> : <Sparkles className="mr-2" />}
                  {isOptimizing ? 'Rewriting Resume...' : 'Optimize Content Now'}
                </Button>
              </CardContent>
           </Card>

           <Card className="glass opacity-60">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs tracking-widest flex items-center gap-2">
                  <FileCheck size={14} /> Pro Tip
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Tailored resumes are 60% more likely to land an interview. Use the optimized content below as a base for your next job application.
                </p>
              </CardContent>
           </Card>
        </div>

        {/* Right: Output */}
        <div className="relative">
          <AnimatePresence mode="wait">
            {!improvedResume ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full min-h-[500px] rounded-3xl border border-dashed border-white/10 flex flex-col items-center justify-center text-slate-600 p-12 text-center"
              >
                <FileCheck size={48} className="mb-4 opacity-20" />
                <p className="text-sm font-medium">Your optimized resume content will appear here after analysis.</p>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col"
              >
                <Card className="glass flex-1 flex flex-col border-white/20 bg-white/5">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">Optimized Resume</CardTitle>
                      <CardDescription>ATS-friendly & Professional</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button size="icon" variant="outline" onClick={copyToClipboard} className="glass">
                        {copied ? <FileCheck className="text-emerald-400" /> : <Copy size={16} />}
                      </Button>
                      <Button size="icon" variant="outline" className="glass">
                        <Download size={16} />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 p-0">
                    <ScrollArea className="h-[600px] w-full px-8 pb-8">
                       <div className="prose prose-invert prose-sm max-w-none">
                         <div className="whitespace-pre-wrap font-sans text-slate-300 leading-relaxed pt-2">
                           {improvedResume}
                         </div>
                       </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
