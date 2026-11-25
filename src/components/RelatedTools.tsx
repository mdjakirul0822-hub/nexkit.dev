"use client";

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { TOOLS } from '@/data/tools';
import { ToolIcon } from './ToolIcon';

interface RelatedToolsProps {
  currentToolId: string;
}

export function RelatedTools({ currentToolId }: RelatedToolsProps) {
  const current = TOOLS.find((t) => t.id === currentToolId);

  const related = TOOLS.filter((t) => t.id !== currentToolId)
    .sort((a, b) => {
      if (current && a.category === current.category && b.category !== current.category) return -1;
      if (current && b.category === current.category && a.category !== current.category) return 1;
      return 0;
    })
    .slice(0, 3);

  return (
    <section aria-labelledby="related-tools-heading" className="mt-16 pt-12 border-t border-[#e5e4df]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[#c2410c] text-xs font-mono font-semibold mb-1">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Workflow Acceleration</span>
          </div>
          <h2 id="related-tools-heading" className="text-xl font-bold text-[#111827] tracking-tight">
            Related Micro-Tools You Might Need
          </h2>
        </div>
        <Link
          href="/tools"
          className="text-xs font-mono font-semibold text-slate-600 hover:text-[#111827] transition-colors"
        >
          View All {TOOLS.length} Tools ➔
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {related.map((tool) => (
          <Link
            key={tool.id}
            href={`/tools/${tool.id}`}
            className="p-5 rounded-2xl border border-[#e5e4df] bg-white hover:border-[#ff5722] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between shadow-xs"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 group-hover:bg-[#ff5722] group-hover:text-white transition-all">
                  <ToolIcon name={tool.iconName} className="w-5 h-5" />
                </div>
                <div className="w-7 h-7 rounded-lg bg-slate-50 flex items-center justify-center text-slate-500 group-hover:text-[#ff5722] group-hover:bg-[#fff7ed] transition-colors">
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                </div>
              </div>

              <h3 className="text-sm font-bold text-[#111827] group-hover:text-[#c2410c] transition-colors">
                {tool.name}
              </h3>
              <p className="mt-1 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                {tool.tagline}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-600">
              <span className="capitalize">{tool.category.replace('-', ' ')}</span>
              <span className="text-[#c2410c] font-sans font-semibold">Open Tool</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
