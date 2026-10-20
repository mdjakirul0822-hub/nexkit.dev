"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { AutonixNavbar } from '@/components/autonix/AutonixNavbar';
import { AutonixFooter } from '@/components/autonix/AutonixFooter';
import { ActiveToolModal } from '@/components/ActiveToolModal';
import { CommandPalette } from '@/components/CommandPalette';
import { TOOLS } from '@/data/tools';
import { MicroTool, ToolCategory } from '@/types';
import { ToolIcon } from '@/components/ToolIcon';
import { Search, ArrowRight, ExternalLink, ShieldCheck, Zap } from 'lucide-react';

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
    { id: 'css-design', label: 'CSS & Design', count: TOOLS.filter((t) => t.category === 'css-design').length },
    { id: 'web-devops', label: 'Web & DevOps', count: TOOLS.filter((t) => t.category === 'web-devops').length },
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
    <div className="min-h-screen bg-[#f4f3f0] text-[#111827] selection:bg-[#ff5722]/20 selection:text-[#ff5722]">
      <AutonixNavbar onOpenCommand={() => setIsCommandOpen(true)} />

      <main className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Header */}
        <div className="text-left mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffedd5] text-[#c2410c] border border-[#fed7aa] text-xs font-mono font-semibold shadow-xs">
            <Zap className="w-3.5 h-3.5 text-[#ea580c]" />
            <span>Complete Developer Micro-Tool Suite • 100% Free</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#111827] tracking-tight">
            Explore All 26+ Autonomous Micro-Tools
          </h1>

          <p className="text-slate-600 text-sm sm:text-base max-w-2xl leading-relaxed">
            Run AI cascades, optimize token payloads, redact PII, and generate typesafe schemas directly in your browser. Zero telemetry, zero cloud data leakage.
          </p>

          {/* Search & Filter Bar */}
          <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 max-w-3xl">
            <div className="relative flex-1 flex items-center rounded-full bg-white border border-[#e5e4df] px-4 py-2.5 shadow-xs focus-within:border-[#ff5722] focus-within:ring-2 focus-within:ring-[#ff5722]/10 transition-all">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tools by name, keyword, or payload..."
                className="w-full bg-transparent px-3 text-xs sm:text-sm text-[#111827] placeholder-slate-400 focus:outline-none font-sans"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="px-2 text-xs text-slate-400 hover:text-black"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as ToolCategory)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#111827] text-white shadow-xs'
                    : 'bg-white text-slate-600 hover:text-black border border-[#e5e4df]'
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
              className="p-5 rounded-2xl bg-white border border-[#e5e4df] hover:border-slate-300 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 group-hover:bg-[#ff5722] group-hover:text-white transition-colors">
                    <ToolIcon name={tool.iconName} className="w-5 h-5" />
                  </div>
                  {tool.badge && (
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[#fff7ed] text-[#c2410c] border border-[#fed7aa]">
                      {tool.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-sm font-bold text-[#111827] group-hover:text-[#ff5722] transition-colors line-clamp-1">
                  {tool.name}
                </h3>

                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed line-clamp-2">
                  {tool.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider group-hover:text-[#ff5722] flex items-center gap-1 transition-colors">
                  Launch
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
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

        {filteredTools.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#e5e4df] p-8 shadow-xs">
            <p className="text-slate-600 text-sm">No tools match your search &quot;{searchQuery}&quot;.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-4 px-4 py-2 rounded-full bg-[#111827] text-white text-xs font-semibold hover:bg-black transition-all"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Security / Privacy Bottom Bar */}
        <div className="p-4 rounded-2xl bg-white border border-[#e5e4df] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600 shadow-xs mb-10">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>All 26+ tools execute client-side with zero tracking and zero cloud data leakage.</span>
          </div>
          <button
            onClick={() => setIsCommandOpen(true)}
            className="font-bold text-[#ff5722] hover:text-[#ea580c] flex items-center gap-1 shrink-0"
          >
            <span>Open Command Palette (⌘K)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </main>

      <AutonixFooter />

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
