"use client";

import React from 'react';
import { ArrowUpRight, Sparkles, Star } from 'lucide-react';
import { MicroTool, ToolCategory } from '@/types';
import { ToolIcon } from './ToolIcon';

interface ToolsGridProps {
  tools: MicroTool[];
  selectedCategory: ToolCategory;
  searchQuery: string;
  onSelectTool: (tool: MicroTool) => void;
}

export function ToolsGrid({
  tools,
  selectedCategory,
  searchQuery,
  onSelectTool,
}: ToolsGridProps) {
  const filtered = tools.filter((tool) => {
    const matchesCat = selectedCategory === 'all' || tool.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      tool.name.toLowerCase().includes(q) ||
      tool.tagline.toLowerCase().includes(q) ||
      tool.keywords.some((k) => k.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  return (
    <section id="tools" className="py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-xl font-bold text-white tracking-tight">
              Developer Micro-Tools
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Showing {filtered.length} client-side developer utilities
            </p>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="p-16 rounded-2xl border border-white/5 bg-[#090b12] text-center space-y-3">
            <p className="text-sm text-slate-400">No micro-tools match your current search.</p>
            <span className="text-xs text-cyan-400 font-mono">Try searching &ldquo;zod&rdquo;, &ldquo;curl&rdquo;, or &ldquo;jwt&rdquo;</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((tool) => (
              <div
                key={tool.id}
                onClick={() => onSelectTool(tool)}
                className="group relative rounded-2xl border border-white/10 bg-[#090b12]/80 hover:bg-[#0d101a] backdrop-blur-xl p-6 transition-all duration-300 hover:border-cyan-500/40 hover:shadow-xl hover:shadow-cyan-500/10 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  {/* Top card bar */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-800/60 border border-white/10 text-cyan-400 flex items-center justify-center group-hover:scale-110 group-hover:border-cyan-500/30 group-hover:bg-cyan-950/40 transition-all duration-300">
                      <ToolIcon name={tool.iconName} className="w-5 h-5" />
                    </div>

                    <div className="flex items-center gap-2">
                      {tool.badge && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-800/50">
                          {tool.badge}
                        </span>
                      )}
                      <div className="w-7 h-7 rounded-lg bg-white/[0.04] flex items-center justify-center text-slate-400 group-hover:text-cyan-300 group-hover:bg-cyan-500/10 transition-colors">
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <h4 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {tool.name}
                  </h4>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed line-clamp-2">
                    {tool.tagline}
                  </p>
                </div>

                {/* Footer tags */}
                <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span className="capitalize">{tool.category.replace('-', ' ')}</span>
                  <span className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity font-sans font-medium">
                    Open Tool ➔
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
