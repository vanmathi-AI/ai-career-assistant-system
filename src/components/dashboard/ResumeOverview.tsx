import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ResumeData } from '../../types';
import { Cpu, User, Code, Hammer, GraduationCap, Briefcase } from 'lucide-react';

export default function ResumeOverview({ data }: { data: ResumeData }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* Technical Skills */}
      <Card className="glass h-full">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-blue-400 uppercase tracking-wider flex items-center gap-2">
            <Cpu size={16} /> Technical Skills
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {data.skills.technical.map((skill, index) => (
              <Badge key={index} variant="secondary" className="bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 border-slate-700">
                {skill}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Programming Languages */}
      <Card className="glass h-full">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-emerald-400 uppercase tracking-wider flex items-center gap-2">
            <Code size={16} /> Languages
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {data.skills.programming.map((skill, index) => (
              <Badge key={index} variant="secondary" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                {skill}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Soft Skills */}
      <Card className="glass h-full">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-amber-400 uppercase tracking-wider flex items-center gap-2">
            <User size={16} /> Soft Skills
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {data.skills.soft.map((skill, index) => (
              <Badge key={index} variant="secondary" className="bg-amber-500/10 text-amber-400 border-amber-500/20">
                {skill}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Frameworks & Tools */}
      <Card className="glass md:col-span-2 lg:col-span-1">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-purple-400 uppercase tracking-wider flex items-center gap-2">
            <Hammer size={16} /> Tools & Frameworks
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-xs text-slate-500 mb-2">Frameworks</p>
            <div className="flex flex-wrap gap-2">
              {data.skills.frameworks.map((skill, index) => (
                <Badge key={index} variant="outline" className="border-purple-500/20 text-slate-300">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs text-slate-500 mb-2">Tools</p>
            <div className="flex flex-wrap gap-2">
              {data.skills.tools.map((skill, index) => (
                <Badge key={index} variant="outline" className="border-purple-500/20 text-slate-300">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Education & Projects */}
      <Card className="glass md:col-span-2 h-full">
        <CardHeader>
          <CardTitle className="text-lg font-bold flex items-center gap-2">
            Experience & Learning
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-sm font-semibold text-slate-400 mb-4 flex items-center gap-2">
              <GraduationCap size={16} /> Education
            </h4>
            <ul className="space-y-4">
              {data.education.map((edu, index) => (
                <li key={index} className="pl-4 border-l-2 border-blue-500/30 text-slate-300 text-sm italic">
                  {edu}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-400 mb-4 flex items-center gap-2">
              <Briefcase size={16} /> Featured Projects
            </h4>
            <ul className="space-y-4">
              {data.projects.map((project, index) => (
                <li key={index} className="pl-4 border-l-2 border-blue-500/30 text-slate-300 text-sm">
                   {project}
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>
      
      {/* Raw Text Preview */}
      <Card className="glass col-span-full">
        <CardHeader>
          <CardTitle className="text-sm uppercase tracking-widest text-slate-500">Resume Plain Text</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-40 rounded-md border border-white/5 p-4 bg-black/20">
            <pre className="text-[10px] text-slate-500 font-mono whitespace-pre-wrap leading-tight">
              {data.text}
            </pre>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
