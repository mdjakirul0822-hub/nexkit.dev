"use client";

import React from 'react';
import { Terminal, Sparkles, Command, ShieldCheck, Zap } from 'lucide-react';
import { ThemeSwitcher } from '@/components/ThemeSwitcher';

interface NavbarProps {
  onOpenCommand?: () => void;
  onSelectCategory?: (category: string) => void;
}

export function Navbar({ onOpenCommand }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <a href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl theme-btn-gradient p-[1px] shadow-lg group-hover:scale-105 transition-all duration-300">
            <div className="w-full h-full bg-[#090b12]/90 rounded-[11px] flex items-center justify-center backdrop-blur-md">
              <span className="font-extrabold text-sm theme-accent-text">N</span>
            </div>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-bold text-lg tracking-tight text-white transition-colors">
              NexKit
            </span>
            <span className="text-[11px] font-mono px-1.5 py-0.5 rounded-md bg-white/[0.05] theme-accent-text border theme-accent-border backdrop-blur-md">
              .dev
            </span>
          </div>
        </a>

        {/* Center Quick Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-slate-300">
          <a href="/" className="hover:text-white transition-colors">
            Home
          </a>
          <a href="#tools" className="hover:text-white transition-colors">
            Tools
          </a>
          <a href="#categories" className="hover:text-white transition-colors">
            Categories
          </a>
          <a href="#pipeline" className="hover:text-white transition-colors flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 theme-accent-text" />
            NexPipeline
          </a>
          <a href="#pro-starter" className="hover:text-white transition-colors flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full theme-accent-bg opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 theme-accent-bg"></span>
            </span>
            Pro Kit
          </a>
        </nav>

        {/* Right Action buttons: Search, Theme Switcher, CTA */}
        <div className="flex items-center gap-2.5">
          {/* Theme Switcher Toggle (Teal / Purple / Amber) */}
          <ThemeSwitcher />

          {/* Command trigger */}
          <button
            onClick={onOpenCommand}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs text-slate-300 hover:text-white transition-all shadow-sm backdrop-blur-md"
          >
            <Command className="w-3.5 h-3.5 theme-accent-text" />
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-black/40 text-slate-400 rounded border border-white/10">
              ⌘K
            </kbd>
          </button>

          {/* CTA Boilerplate */}
          <a
            href="#pro-starter"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold theme-btn-gradient text-white shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Get Started</span>
            <span className="sm:hidden">Pro</span>
          </a>
        </div>
      </div>
    </header>
  );
}
