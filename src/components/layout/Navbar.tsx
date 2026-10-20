"use client";

import React from 'react';
import { Search, Moon, ChevronRight } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

interface NavbarProps {
  onOpenCommand?: () => void;
  onSelectCategory?: (category: string) => void;
}

export function Navbar({ onOpenCommand }: NavbarProps) {
  const { theme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 w-full glass-nav">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand: > [N] NexKit.dev */}
        <a href="/" className="flex items-center gap-2 group select-none">
          <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 p-[1px] shadow-[0_0_15px_rgba(6,182,212,0.3)] group-hover:scale-105 transition-all duration-300">
            <div className="w-full h-full bg-[#070b14] rounded-[11px] flex items-center justify-center backdrop-blur-md">
              <span className="font-extrabold text-sm text-cyan-400">N</span>
            </div>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="font-bold text-base tracking-tight text-white group-hover:text-cyan-300 transition-colors">
              NexKit
            </span>
            <span className="text-xs font-mono text-slate-400">
              .dev
            </span>
          </div>
        </a>

        {/* Center Quick Navigation matching photo: Home (active), Tools, Categories, Blog, About */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-slate-300">
          <a
            href="/"
            className="px-3 py-1 rounded-lg bg-sky-500/15 text-sky-400 font-semibold border border-sky-500/30 shadow-[0_0_12px_rgba(56,189,248,0.2)] transition-all"
          >
            Home
          </a>
          <a href="#tools" className="hover:text-white transition-colors">
            Tools
          </a>
          <a href="#categories" className="hover:text-white transition-colors">
            Categories
          </a>
          <a href="#blog" className="hover:text-white transition-colors">
            Blog
          </a>
          <a href="#about" className="hover:text-white transition-colors">
            About
          </a>
        </nav>

        {/* Right Action buttons matching photo: Ctrl K, Moon toggle, Get Started */}
        <div className="flex items-center gap-3">
          {/* Search Trigger (Ctrl K) */}
          <button
            onClick={onOpenCommand}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs text-slate-300 hover:text-white transition-all shadow-sm backdrop-blur-md"
            title="Search tools (Ctrl + K)"
          >
            <Search className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[11px] font-mono text-slate-400">Ctrl K</span>
          </button>

          {/* Moon Theme Toggle Button */}
          <button
            onClick={() => setTheme(theme === 'neon' ? 'dark' : 'neon')}
            className={`p-2 rounded-full border transition-all ${
              theme === 'neon'
                ? 'bg-[#00f0ff]/15 border-[#00f0ff]/50 text-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.4)]'
                : 'bg-white/[0.04] border-white/10 text-slate-300 hover:text-white hover:bg-white/10'
            }`}
            title={theme === 'neon' ? 'Switch to Classic Dark' : 'Switch to Cyber Neon'}
          >
            <Moon className="w-4 h-4" />
          </button>

          {/* CTA: Get Started in glowing purple/violet gradient */}
          <a
            href="#tools"
            className="px-4 py-1.5 rounded-xl font-semibold text-xs text-white bg-gradient-to-r from-[#6366f1] via-[#7c3aed] to-[#8b5cf6] shadow-[0_0_20px_rgba(139,92,246,0.45)] hover:shadow-[0_0_25px_rgba(139,92,246,0.65)] hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            Get Started
          </a>
        </div>
      </div>
    </header>
  );
}
