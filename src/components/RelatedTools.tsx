"use client";

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { MicroTool } from '@/types';
import { TOOLS } from '@/data/tools';
import { ToolIcon } from './ToolIcon';

interface RelatedToolsProps {
  currentToolId: string;
}

export function RelatedTools({ currentToolId }: RelatedToolsProps) {
  const current = TOOLS.find((t) => t.id === currentToolId);

  // Find 3 relevant tools (either in same category or complementary)
  const related = TOOLS.filter((t) => t.id !== currentToolId)
    .sort((a, b) => {
      if (current && a.category === current.category && b.category !== current.category) return -1;
      if (current && b.category === current.category && a.category !== current.category) return 1;
      return 0;
    })
    .slice(0, 3);

  return (
    <section className="mt-16 pt-12 border-t border-white/10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-cyan-400 text-xs font-mono mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Workflow Acceleration</span>
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight">
            Related Micro-Tools You Might Need
          </h3>
        </div>
        <Link
          href="/#tools"
          className="text-xs font-mono text-slate-400 hover:text-cyan-400 transition-colors"
        >
          View All {TOOLS.length} Tools ➔
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {related.map((tool) => (
          <Link
            key={tool.id}
            href={`/tools/${tool.id}`}
            className="p-5 rounded-2xl border border-white/10 bg-[#090b12] hover:bg-[#0d101a] hover:border-cyan-500/40 transition-all duration-300 group flex flex-col justify-between shadow-lg"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-white/5 text-cyan-400 flex items-center justify-center group-hover:scale-110 group-hover:bg-cyan-950/40 group-hover:border-cyan-500/30 transition-all">
                  <ToolIcon name={tool.iconName} className="w-5 h-5" />
                </div>
                <div className="w-7 h-7 rounded-lg bg-white/[0.04] flex items-center justify-center text-slate-400 group-hover:text-cyan-300 group-hover:bg-cyan-500/10 transition-colors">
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>

              <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                {tool.name}
              </h4>
              <p className="mt-1 text-xs text-slate-400 line-clamp-2 leading-relaxed">
                {tool.tagline}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-500">
              <span className="capitalize">{tool.category.replace('-', ' ')}</span>
              <span className="text-cyan-400 font-sans font-semibold">Launch Tool</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
