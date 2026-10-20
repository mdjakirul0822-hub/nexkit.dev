"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { TOOLS } from '@/data/tools';
import { MicroTool, ToolCategory } from '@/types';
import { ToolIcon } from '@/components/ToolIcon';
import { Search, ArrowRight, Sparkles, Filter, ShieldCheck, Zap, Layers } from 'lucide-react';

interface AutonixToolsGridProps {
  onOpenTool: (toolId: string) => void;
  onOpenCommand?: () => void;
}

export function AutonixToolsGrid({ onOpenTool, onOpenCommand }: AutonixToolsGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<ToolCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: 'All 27+ Tools', count: TOOLS.length },
    { id: 'ai-schemas', label: 'AI & Automation', count: TOOLS.filter((t) => t.category === 'ai-schemas').length },
    { id: 'security-code', label: 'Privacy & Security', count: TOOLS.filter((t) => t.category === 'security-code').length },
    { id: 'web-devops', label: 'Web & DevOps', count: TOOLS.filter((t) => t.category === 'web-devops').length },
    { id: 'css-design', label: 'Creator & UI', count: TOOLS.filter((t) => t.category === 'css-design').length },
  ];

  const filteredTools = TOOLS.filter((tool) => {
    const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory;
    const matchesQuery =
      searchQuery.trim() === '' ||
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.keywords.some((k) => k.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesQuery;
  });

  return (
    <section id="tools-showcase" className="py-20 relative">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
          <div className="space-y-3 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f97316]/10 border border-[#f97316]/30 text-[#fb923c] text-[11px] font-mono font-semibold tracking-wide">
              <span>EXPLORE WORKSTATION</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              27+ Autonomous Tools, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400">
                100% Client-Side Private
              </span>
            </h2>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-lg">
              Every tool executes completely inside your local browser. Zero telemetry, zero cloud storage, zero tracking.
            </p>
          </div>

          {/* Search Bar */}
          <div className="w-full md:w-80">
            <div className="relative flex items-center rounded-2xl bg-black/60 border border-white/10 px-3.5 py-2.5 shadow-lg focus-within:border-orange-500/80 transition-all">
              <Search className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tools... (e.g. prompt, router)"
                className="w-full bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none font-mono"
              />
              <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[9px] font-mono bg-white/5 text-slate-400 rounded border border-white/10">
                ⌘K
              </kbd>
            </div>
          </div>
        </div>

        {/* Category Pills Bar */}
        <div className="flex flex-wrap items-center gap-2 pb-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as ToolCategory)}
              className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-mono font-medium transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-black font-bold shadow-md shadow-orange-500/20'
                  : 'bg-slate-900/60 text-slate-400 border border-white/5 hover:text-white hover:border-white/20'
              }`}
            >
              <span>{cat.label}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                selectedCategory === cat.id ? 'bg-black/20 text-black' : 'bg-black/40 text-slate-500'
              }`}>
                {cat.count}
              </span>
            </button>
          ))}
        </div>

        {/* Tools Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredTools.map((tool) => (
            <div
              key={tool.id}
              onClick={() => onOpenTool(tool.id)}
              className="group p-5 rounded-3xl bg-slate-900/50 border border-white/10 hover:border-orange-500/50 backdrop-blur-xl transition-all duration-300 hover:shadow-[0_20px_40px_-15px_rgba(249,115,22,0.15)] flex flex-col justify-between cursor-pointer"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-2xl bg-black/60 border border-white/10 flex items-center justify-center text-orange-400 group-hover:scale-110 transition-transform">
                    <ToolIcon name={tool.iconName} className="w-5 h-5 text-orange-400" />
                  </div>
                  {tool.badge && (
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-orange-500/10 text-orange-300 border border-orange-500/30">
                      {tool.badge}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-white group-hover:text-orange-300 transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                    {tool.tagline}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-500">
                <span className="text-[10px] text-slate-500 truncate max-w-[140px]">100% Client-Side</span>
                <span className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 group-hover:bg-orange-500 group-hover:text-black transition-all">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
