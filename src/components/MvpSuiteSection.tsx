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

  const getGlassAccent = (id: string) => {
    switch (id) {
      case 'markdown-cleaner':
        return 'border-cyan-500/30 text-cyan-400 hover:border-cyan-400/60 hover:shadow-[0_8px_30px_rgba(6,182,212,0.18)]';
      case 'pii-redactor':
        return 'border-emerald-500/30 text-emerald-400 hover:border-emerald-400/60 hover:shadow-[0_8px_30px_rgba(16,185,129,0.18)]';
      case 'teleprompter':
        return 'border-violet-500/30 text-violet-400 hover:border-violet-400/60 hover:shadow-[0_8px_30px_rgba(139,92,246,0.18)]';
      case 'saas-cost-calculator':
        return 'border-amber-500/30 text-amber-400 hover:border-amber-400/60 hover:shadow-[0_8px_30px_rgba(245,158,11,0.18)]';
      default:
        return 'border-cyan-500/30 text-cyan-400 hover:border-cyan-400/60';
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
        {/* Translucent Glass Container */}
        <div className="p-6 sm:p-8 rounded-3xl border border-white/10 bg-[#090d18]/40 backdrop-blur-2xl shadow-2xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 text-xs font-mono backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>NexKit MVP Core Suite</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                4 High-Utility Power Tools
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Specially tailored for indie founders, video creators, and AI engineers.
              </p>
            </div>
            <span className="text-xs font-mono text-cyan-400/90 bg-cyan-950/40 px-3 py-1 rounded-full border border-cyan-800/40 backdrop-blur-md">
              100% Client-Side • Instant Launch
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {mvpTools.map((tool) => (
              <div
                key={tool.id}
                onClick={() => onSelectTool(tool)}
                className={`p-5 rounded-2xl border bg-white/[0.03] hover:bg-white/[0.06] backdrop-blur-2xl transition-all duration-300 cursor-pointer flex flex-col justify-between group shadow-xl ${getGlassAccent(
                  tool.id
                )}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center backdrop-blur-md group-hover:scale-110 transition-transform">
                      {getIcon(tool.id)}
                    </div>
                    {tool.badge && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/40 text-white/90 border border-white/10 backdrop-blur-md">
                        {tool.badge}
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-white group-hover:text-cyan-200 transition-colors">
                    {tool.name}
                  </h4>
                  <p className="text-[11px] text-slate-300/80 mt-1 line-clamp-2 leading-relaxed font-sans">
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
