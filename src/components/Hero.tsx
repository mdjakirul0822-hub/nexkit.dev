"use client";

import React from 'react';
import { Search, Sparkles, Zap, ShieldCheck, Terminal, Cpu } from 'lucide-react';
import { CATEGORIES } from '@/data/tools';
import { ToolCategory } from '@/types';

interface HeroProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: ToolCategory;
  onSelectCategory: (cat: ToolCategory) => void;
  onOpenCommand: () => void;
}

export function Hero({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  onOpenCommand,
}: HeroProps) {
  return (
    <section className="relative pt-16 pb-12 overflow-hidden">
      {/* Background radial orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-gradient-to-b from-cyan-500/15 via-indigo-600/10 to-transparent blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
        {/* Release Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-white/10 backdrop-blur-md shadow-lg">
          <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-xs font-mono text-cyan-300">NexKit 2026 Engine Online</span>
          <span className="text-slate-600">•</span>
          <span className="text-xs text-slate-400">100% Client-Side & Zero Telemetry</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.1] max-w-4xl mx-auto">
          The Future{' '}
          <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
            Micro-Tool Hub
          </span>{' '}
          for Developers & AI Builders.
        </h1>

        {/* Hero Subtitle */}
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Say goodbye to sluggish, ad-infested utilities. Generate TypeSafe schemas, decode private JWTs, configure AI agents, and preview glowing shaders with zero server delay.
        </p>

        {/* Interactive Search Bar in Hero */}
        <div className="max-w-xl mx-auto pt-2">
          <div className="relative flex items-center rounded-2xl border border-white/10 bg-[#090b12]/90 backdrop-blur-xl shadow-2xl focus-within:border-cyan-500/50 transition-all p-1.5">
            <Search className="w-5 h-5 text-cyan-400 ml-3 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by tool name, tag, or function (e.g. zod, jwt, curl, css)..."
              className="w-full bg-transparent px-3 py-2 text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none"
            />
            <button
              onClick={onOpenCommand}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white border border-white/5 text-xs font-mono transition-colors shrink-0"
            >
              <span>⌘K</span>
            </button>
          </div>
        </div>

        {/* Category Pills Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id as ToolCategory)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 border border-white/5 hover:border-white/10'
              }`}
            >
              <span>{cat.label}</span>
              <span className="ml-1.5 text-[10px] font-mono opacity-60">({cat.count})</span>
            </button>
          ))}
        </div>

        {/* Trust & Performance Metrics Bar */}
        <div className="pt-6 flex flex-wrap items-center justify-center gap-6 sm:gap-12 text-xs font-mono text-slate-400 border-t border-white/[0.04] max-w-4xl mx-auto">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span>0.0ms Server Latency</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Zero-Data Logs</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>100% In-Browser Execution</span>
          </div>
        </div>
      </div>
    </section>
  );
}
