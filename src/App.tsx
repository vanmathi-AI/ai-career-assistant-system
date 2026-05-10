import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  Target, 
  ListTodo, 
  MessageSquare, 
  Sparkles,
  LayoutDashboard,
  Upload,
  Briefcase,
  Loader2
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ResumeData } from './types';
import { extractTextFromPDF } from './services/pdfParser';
import { geminiService } from './services/gemini';

// Import our custom sub-components
import ResumeOverview from './components/dashboard/ResumeOverview';
import ATSAnalysisTab from './components/dashboard/ATSAnalysisTab';
import SkillGapTab from './components/dashboard/SkillGapTab';
import InterviewPrepTab from './components/dashboard/InterviewPrepTab';
import ResumeOptimizerTab from './components/dashboard/ResumeOptimizerTab';

export default function App() {
  const [resumeData, setResumeData] = useState<ResumeData | null>(null);
  const [isExtracting, setIsExtracting] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsExtracting(true);
    try {
      const text = await extractTextFromPDF(file);
      const data = await geminiService.extractResumeInfo(text);
      setResumeData(data);
    } catch (error) {
      console.error('Error parsing PDF:', error);
    } finally {
      setIsExtracting(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar Navigation */}
      <aside className="w-64 glass hidden md:flex flex-col p-4 sticky top-0 h-screen border-r border-white/5">
        <div className="flex items-center gap-2 px-4 py-8">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <h1 className="font-bold text-lg tracking-tight">Career AI</h1>
        </div>

        <nav className="flex-1 space-y-1">
          <NavItem 
            icon={<LayoutDashboard size={20} />} 
            label="Dashboard" 
            active={activeTab === 'overview'} 
            onClick={() => setActiveTab('overview')} 
          />
          <NavItem 
            icon={<Target size={20} />} 
            label="ATS Analyzer" 
            active={activeTab === 'ats'} 
            onClick={() => setActiveTab('ats')} 
            disabled={!resumeData}
          />
          <NavItem 
            icon={<ListTodo size={20} />} 
            label="Skill Gap" 
            active={activeTab === 'skillgap'} 
            onClick={() => setActiveTab('skillgap')} 
            disabled={!resumeData}
          />
          <NavItem 
            icon={<Sparkles size={20} />} 
            label="Resume Optimizer" 
            active={activeTab === 'optimizer'} 
            onClick={() => setActiveTab('optimizer')} 
            disabled={!resumeData}
          />
          <NavItem 
            icon={<MessageSquare size={20} />} 
            label="Interview Prep" 
            active={activeTab === 'interview'} 
            onClick={() => setActiveTab('interview')} 
            disabled={!resumeData}
          />
        </nav>

        <div className="p-4 glass rounded-2xl mt-auto mb-4">
          <p className="text-xs text-slate-400 mb-2">Target Role</p>
          <div className="flex items-center gap-2">
            <Briefcase size={14} className="text-blue-400" />
            <span className="text-sm font-medium">AI/ML Engineer</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 lg:p-12 overflow-x-hidden">
        <div className="max-w-6xl mx-auto">
          {!resumeData ? (
            <div className="flex flex-col items-center justify-center min-h-[70vh] text-center">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6 max-w-2xl"
              >
                <div className="bg-blue-600/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-500/20">
                  <Upload className="w-10 h-10 text-blue-500" />
                </div>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                  Supercharge your <span className="text-gradient">Career Path</span>
                </h2>
                <p className="text-slate-400 text-lg leading-relaxed">
                  Upload your resume to receive a personalized ATS evaluation, identify skill gaps, and get AI-powered interview coaching.
                </p>
                
                <div className="relative group max-w-md mx-auto">
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={handleFileUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    disabled={isExtracting}
                  />
                  <div className={`
                    w-full py-4 px-8 rounded-xl flex items-center justify-center gap-3 font-medium transition-all duration-300
                    ${isExtracting 
                      ? 'bg-slate-900 text-slate-500 border border-slate-800' 
                      : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20 hover:scale-[1.02]'}
                  `}>
                    {isExtracting ? <Loader2 className="animate-spin" /> : <FileText />}
                    {isExtracting ? 'Analyzing Resume...' : 'Analyze My Resume (PDF)'}
                  </div>
                </div>
                <p className="text-xs text-slate-500 italic mt-4">
                  Powered by Gemini 1.5 Flash • Secure & Professional
                </p>
              </motion.div>
            </div>
          ) : (
            <div className="space-y-8">
              <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-3xl font-bold text-slate-100 flex items-center gap-3">
                    Career Assistant
                    <span className="text-xs font-normal bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded-full border border-blue-500/20 uppercase tracking-widest leading-normal">Alpha</span>
                  </h2>
                  <p className="text-slate-400 mt-1">Personalized findings for your professional profile.</p>
                </div>
                <Button 
                  variant="outline" 
                  onClick={() => setResumeData(null)}
                  className="glass hover:bg-white/10"
                >
                  <Upload className="mr-2 h-4 w-4" /> New Analysis
                </Button>
              </header>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {activeTab === 'overview' && <ResumeOverview data={resumeData} />}
                  {activeTab === 'ats' && <ATSAnalysisTab data={resumeData} />}
                  {activeTab === 'skillgap' && <SkillGapTab data={resumeData} />}
                  {activeTab === 'optimizer' && <ResumeOptimizerTab data={resumeData} />}
                  {activeTab === 'interview' && <InterviewPrepTab data={resumeData} />}
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active, onClick, disabled = false }: { 
  icon: React.ReactNode, 
  label: string, 
  active: boolean, 
  onClick: () => void,
  disabled?: boolean
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium
        ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}
        ${active 
          ? 'bg-blue-600/10 text-blue-400 border border-blue-500/10' 
          : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'}
      `}
    >
      <span className={active ? 'text-blue-400' : 'text-slate-500'}>{icon}</span>
      {label}
    </button>
  );
}
