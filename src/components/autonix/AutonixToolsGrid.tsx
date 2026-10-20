"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, ArrowRight, ShieldCheck, ExternalLink } from 'lucide-react';
import { TOOLS } from '@/data/tools';
import { MicroTool, ToolCategory } from '@/types';
import { ToolIcon } from '@/components/ToolIcon';

interface AutonixToolsGridProps {
  onSelectTool: (tool: MicroTool) => void;
  onOpenCommand?: () => void;
}

export function AutonixToolsGrid({ onSelectTool, onOpenCommand }: AutonixToolsGridProps) {
  const [activeCategory, setActiveCategory] = useState<ToolCategory>('all');
  const [search, setSearch] = useState('');

  const categories = [
    { id: 'all', label: `All Tools (${TOOLS.length})` },
    { id: 'ai-schemas', label: 'AI & Agent Workflows' },
    { id: 'security-code', label: 'Security & Code' },
    { id: 'web-devops', label: 'Web & DevOps' },
    { id: 'css-design', label: 'CSS & Design' },
  ];

  const filteredTools = TOOLS.filter((tool) => {
    const matchesCat = activeCategory === 'all' || tool.category === activeCategory;
    const matchesQuery =
      tool.name.toLowerCase().includes(search.toLowerCase()) ||
      tool.tagline.toLowerCase().includes(search.toLowerCase()) ||
      tool.category.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <section id="tools" className="py-20 bg-[#f4f3f0] relative">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ffedd5] text-[#c2410c] border border-[#fed7aa] text-[11px] font-mono font-semibold tracking-wide shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ea580c]" />
              <span>INSTANT SUITE · 100% CLIENT-SIDE</span>
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#111827] tracking-tight">
            27+ Autonomous Tools. <br />
            Zero Latency. Zero Telemetry.
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Run AI cascades, optimize token payloads, redact PII data, and simulate pricing models directly in your browser.
          </p>
        </div>

        {/* Filters & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as ToolCategory)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  activeCategory === cat.id
                    ? 'bg-[#111827] text-white shadow-xs'
                    : 'bg-white text-slate-600 hover:text-black border border-[#e5e4df]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter micro-tools..."
              className="w-full pl-9 pr-4 py-2 rounded-full bg-white border border-[#e5e4df] text-xs text-[#111827] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#ff5722]/20 focus:border-[#ff5722] transition-all"
            />
          </div>
        </div>

        {/* Tools Grid: Crisp White Cards on Porcelain */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredTools.map((tool) => (
            <div
              key={tool.id}
              onClick={() => onSelectTool(tool)}
              className="bg-white border border-[#e5e4df] rounded-2xl p-5 flex flex-col justify-between cursor-pointer group text-left shadow-[0_4px_20px_-2px_rgba(0,0,0,0.03)] hover:shadow-lg hover:-translate-y-1 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 group-hover:bg-[#ff5722] group-hover:text-white transition-colors">
                    <ToolIcon name={tool.iconName} className="w-5 h-5" />
                  </div>
                  {tool.badge && (
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[#fff7ed] text-[#c2410c] border border-[#fed7aa]">
                      {tool.badge}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#111827] group-hover:text-[#ff5722] transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                    {tool.tagline}
                  </p>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider group-hover:text-[#ff5722] flex items-center gap-1 transition-colors">
                  Launch tool
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>

                <Link
                  href={`/tools/${tool.id}`}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 text-[11px] font-mono font-medium text-slate-400 hover:text-[#111827] px-2 py-0.5 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors"
                  title="Open dedicated full page"
                >
                  <span>Full page</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Local Security Notice */}
        <div className="p-4 rounded-2xl bg-white border border-[#e5e4df] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>All 27+ tools execute client-side with zero tracking and zero cloud data leakage.</span>
          </div>
          <button
            onClick={onOpenCommand}
            className="font-bold text-[#ff5722] hover:text-[#ea580c] flex items-center gap-1 shrink-0"
          >
            <span>Open Command Palette (⌘K)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
}
