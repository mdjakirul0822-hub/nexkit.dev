"use client";

import React from 'react';
import { FileText, EyeOff, Video, Calculator, ArrowRight, Sparkles } from 'lucide-react';
import { MicroTool } from '@/types';
import { TOOLS } from '@/data/tools';

interface MvpSuiteSectionProps {
  onSelectTool: (tool: MicroTool) => void;
}

export function MvpSuiteSection({ onSelectTool }: MvpSuiteSectionProps) {
  const mvpTools = TOOLS.filter((t) =>
    ['markdown-cleaner', 'pii-redactor', 'teleprompter', 'saas-cost-calculator'].includes(t.id)
  );

  const getGradient = (id: string) => {
    switch (id) {
      case 'markdown-cleaner':
        return 'from-cyan-500/20 to-blue-600/10 border-cyan-500/30 text-cyan-400';
      case 'pii-redactor':
        return 'from-emerald-500/20 to-teal-600/10 border-emerald-500/30 text-emerald-400';
      case 'teleprompter':
        return 'from-violet-500/20 to-purple-600/10 border-violet-500/30 text-violet-400';
      case 'saas-cost-calculator':
        return 'from-amber-500/20 to-orange-600/10 border-amber-500/30 text-amber-400';
      default:
        return 'from-cyan-500/20 to-blue-600/10 border-cyan-500/30 text-cyan-400';
    }
  };

  const getIcon = (id: string) => {
    switch (id) {
      case 'markdown-cleaner':
        return <FileText className="w-5 h-5 text-cyan-400" />;
      case 'pii-redactor':
        return <EyeOff className="w-5 h-5 text-emerald-400" />;
      case 'teleprompter':
        return <Video className="w-5 h-5 text-violet-400" />;
      case 'saas-cost-calculator':
        return <Calculator className="w-5 h-5 text-amber-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section className="py-8 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 sm:p-8 rounded-3xl border border-white/10 bg-gradient-to-b from-[#0b0e18] to-[#07090e] shadow-2xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>NexKit MVP Core Suite</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                4 High-Utility Power Tools
              </h3>
              <p className="text-xs sm:text-sm text-slate-400">
                Specially tailored for indie founders, video creators, and AI engineers.
              </p>
            </div>
            <span className="text-xs font-mono text-slate-500">100% Client-Side • Instant Launch</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {mvpTools.map((tool) => (
              <div
                key={tool.id}
                onClick={() => onSelectTool(tool)}
                className={`p-5 rounded-2xl border bg-gradient-to-br ${getGradient(
                  tool.id
                )} backdrop-blur-xl hover:scale-[1.02] transition-all duration-300 cursor-pointer flex flex-col justify-between group shadow-lg`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center">
                      {getIcon(tool.id)}
                    </div>
                    {tool.badge && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/50 text-white/90 border border-white/10">
                        {tool.badge}
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-white group-hover:text-cyan-200 transition-colors">
                    {tool.name}
                  </h4>
                  <p className="text-[11px] text-slate-300/80 mt-1 line-clamp-2 leading-relaxed">
                    {tool.tagline}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-white/90">
                  <span>Open Tool</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
