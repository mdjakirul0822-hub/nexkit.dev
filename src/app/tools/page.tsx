"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ActiveToolModal } from '@/components/ActiveToolModal';
import { CommandPalette } from '@/components/CommandPalette';
import { TOOLS } from '@/data/tools';
import { MicroTool, ToolCategory } from '@/types';
import { ToolIcon } from '@/components/ToolIcon';
import { Search, ArrowRight, Sparkles, Filter, ShieldCheck, Zap } from 'lucide-react';

export default function ToolsCatalogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ToolCategory>('all');
  const [activeTool, setActiveTool] = useState<MicroTool | null>(null);
  const [isCommandOpen, setIsCommandOpen] = useState(false);

  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  const categories = [
    { id: 'all', label: 'All Tools', count: TOOLS.length },
    { id: 'ai-schemas', label: 'AI & Automation', count: TOOLS.filter((t) => t.category === 'ai-schemas').length },
    { id: 'security-code', label: 'Privacy & Security', count: TOOLS.filter((t) => t.category === 'security-code').length },
    { id: 'css-design', label: 'Creator Economy', count: TOOLS.filter((t) => t.category === 'css-design').length },
    { id: 'web-devops', label: 'Business & Web3', count: TOOLS.filter((t) => t.category === 'web-devops').length },
  ];

  const filteredTools = TOOLS.filter((tool) => {
    const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory;
    const matchesQuery =
      searchQuery.trim() === '' ||
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.keywords.some((k) => k.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="min-h-screen text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      <Navbar
        onOpenCommand={() => setIsCommandOpen(true)}
        onSelectCategory={(cat) => setSelectedCategory(cat as ToolCategory)}
      />

      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Header */}
        <div className="text-left mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-3">
            <Zap className="w-3.5 h-3.5" />
            <span>Complete Developer Micro-Tool Hub</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Explore All{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              Developer Micro-Tools
            </span>
          </h1>

          <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            100% private, client-side browser utilities. Zero telemetry, sub-millisecond execution, and no account required.
          </p>

          {/* Search & Filter Bar */}
          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 max-w-3xl">
            <div className="relative flex-1 flex items-center rounded-2xl crystal-input p-2 shadow-lg focus-within:border-cyan-400/80 transition-all">
              <Search className="w-4 h-4 text-slate-400 ml-3 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tools by name, keyword, or payload..."
                className="w-full bg-transparent px-3 py-1.5 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none font-sans"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="px-2 text-xs text-slate-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 mt-6">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as ToolCategory)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/50 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                    : 'crystal-card text-slate-400 hover:text-white hover:border-white/20'
                }`}
              >
                <span>{cat.label}</span>
                <span className="text-[10px] font-mono opacity-70">({cat.count})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-16">
          {filteredTools.map((tool) => (
            <div
              key={tool.id}
              onClick={() => setActiveTool(tool)}
              className="p-5 rounded-3xl crystal-card hover:border-cyan-500/50 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-2xl bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-sm group-hover:scale-105 transition-transform">
                    <ToolIcon name={tool.iconName} className="w-5 h-5" />
                  </div>
                  {tool.badge && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300">
                      {tool.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
                  {tool.name}
                </h3>

                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed line-clamp-2">
                  {tool.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-xs">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/40 text-slate-400 border border-white/5 uppercase">
                  {tool.category.replace('-', ' ')}
                </span>

                <div className="flex items-center gap-2">
                  <Link
                    href={`/tools/${tool.id}`}
                    onClick={(e) => e.stopPropagation()}
                    className="text-[11px] text-slate-400 hover:text-cyan-300 underline underline-offset-2"
                  >
                    Dedicated Page
                  </Link>
                  <span className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 group-hover:bg-cyan-500 group-hover:text-black transition-all">
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredTools.length === 0 && (
          <div className="text-center py-16 crystal-card rounded-3xl border border-white/10 p-8">
            <p className="text-slate-300 text-sm">No tools match your search &quot;{searchQuery}&quot;.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-cyan-600/30 border border-cyan-500/40 text-cyan-300 text-xs font-semibold hover:bg-cyan-600/50 transition-all"
            >
              Reset Filters
            </button>
          </div>
        )}
      </main>

      <Footer />

      {/* Interactive Tool Modal */}
      <ActiveToolModal
        tool={activeTool}
        onClose={() => setActiveTool(null)}
      />

      {/* Command Palette */}
      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onSelectTool={(tool) => setActiveTool(tool)}
      />
    </div>
  );
}
