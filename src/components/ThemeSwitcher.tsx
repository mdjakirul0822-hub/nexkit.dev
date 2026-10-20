"use client";

import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { Moon, Zap } from 'lucide-react';

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex items-center p-1 rounded-full bg-black/50 border border-white/10 backdrop-blur-md shadow-lg">
      {/* 1: Classic Dark Theme */}
      <button
        onClick={() => setTheme('dark')}
        title="Classic Dark — Minimal & Subtle Obsidian Glass"
        className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono transition-all duration-300 ${
          theme === 'dark'
            ? 'bg-white/15 text-white font-semibold shadow-sm border border-white/20'
            : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
        }`}
      >
        <Moon className={`w-3.5 h-3.5 ${theme === 'dark' ? 'text-sky-400' : 'text-slate-400'}`} />
        <span className="hidden sm:inline">Classic Dark</span>
      </button>

      {/* 2: Cyber Neon Theme */}
      <button
        onClick={() => setTheme('neon')}
        title="Cyber Neon — High-Voltage Electric Glow"
        className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono transition-all duration-300 ${
          theme === 'neon'
            ? 'bg-[#00f0ff]/20 text-[#00f0ff] font-semibold shadow-[0_0_15px_rgba(0,240,255,0.35)] border border-[#00f0ff]/50'
            : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
        }`}
      >
        <Zap className={`w-3.5 h-3.5 ${theme === 'neon' ? 'text-[#00f0ff] animate-pulse' : 'text-slate-400'}`} />
        <span className="hidden sm:inline">Cyber Neon</span>
        {theme === 'neon' && (
          <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] animate-ping hidden md:inline-block" />
        )}
      </button>
    </div>
  );
}
