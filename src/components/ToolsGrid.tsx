"use client";

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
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
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Developer Micro-Tools
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Showing {filtered.length} client-side developer utilities
            </p>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="p-16 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-2xl text-center space-y-3">
            <p className="text-sm text-slate-300">No micro-tools match your current search.</p>
            <span className="text-xs text-cyan-400 font-mono">Try searching &ldquo;zod&rdquo;, &ldquo;curl&rdquo;, or &ldquo;jwt&rdquo;</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((tool) => (
              <div
                key={tool.id}
                onClick={() => onSelectTool(tool)}
                className="group relative rounded-3xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] backdrop-blur-2xl p-6 transition-all duration-300 hover:border-cyan-500/40 hover:shadow-2xl hover:shadow-cyan-500/15 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  {/* Top card bar */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-2xl bg-black/40 border border-white/10 text-cyan-400 flex items-center justify-center backdrop-blur-md group-hover:scale-110 group-hover:border-cyan-500/40 group-hover:bg-cyan-950/40 transition-all duration-300">
                      <ToolIcon name={tool.iconName} className="w-5 h-5" />
                    </div>

                    <div className="flex items-center gap-2">
                      {tool.badge && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950/40 text-cyan-300 border border-cyan-800/40 backdrop-blur-md">
                          {tool.badge}
                        </span>
                      )}
                      <div className="w-7 h-7 rounded-xl bg-white/[0.05] flex items-center justify-center text-slate-400 group-hover:text-cyan-300 group-hover:bg-cyan-500/10 transition-colors">
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <h4 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {tool.name}
                  </h4>
                  <p className="mt-2 text-xs text-slate-300 leading-relaxed line-clamp-2 font-sans">
                    {tool.tagline}
                  </p>
                </div>

                {/* Footer tags */}
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span className="capitalize">{tool.category.replace('-', ' ')}</span>
                  <span className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity font-sans font-semibold">
                    Launch Tool ➔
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
