"use client";

import React from 'react';
import Link from 'next/link';
import { Search, Sparkles } from 'lucide-react';

interface AutonixNavbarProps {
  onOpenCommand?: () => void;
}

export function AutonixNavbar({ onOpenCommand }: AutonixNavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full bg-[#f4f3f0]/90 backdrop-blur-md border-b border-black/[0.05] transition-all">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Left: Brand Logo matching video */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-[#111827] text-white flex items-center justify-center font-bold text-base shadow-sm group-hover:scale-105 transition-transform">
              ❖
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-black tracking-tight text-[#111827]">
                AUTONIX
              </span>
              <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#ff5722] bg-[#fff7ed] border border-[#fed7aa] px-1.5 py-0.5 rounded">
                BY NEXKIT
              </span>
            </div>
          </Link>

          {/* Center Links matching video */}
          <nav className="hidden md:flex items-center gap-7 text-[13px] font-medium text-slate-600">
            <Link href="/#solutions" className="hover:text-[#111827] transition-colors">
              Solutions
            </Link>
            <Link href="/#features" className="hover:text-[#111827] transition-colors">
              Features
            </Link>
            <Link href="/#command-center" className="hover:text-[#111827] transition-colors">
              Command Center
            </Link>
            <Link href="/#tools" className="hover:text-[#111827] transition-colors flex items-center gap-1 text-[#ff5722]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>26 Tools</span>
            </Link>
            <a
              href="https://nexvoro.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-black transition-colors px-2 py-0.5 rounded-full bg-black/[0.04] hover:bg-black/[0.08]"
            >
              <span>Nexvoro Studio</span>
              <span>↗</span>
            </a>
          </nav>
        </div>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-3">
          {/* Quick Search */}
          {onOpenCommand ? (
            <button
              onClick={onOpenCommand}
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#e5e4df] text-xs text-slate-500 hover:text-slate-900 hover:border-slate-300 transition-all shadow-sm cursor-pointer"
              title="Search tools (⌘K)"
            >
              <Search className="w-3.5 h-3.5 text-slate-400" />
              <span>Search tools...</span>
              <kbd className="text-[10px] bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded text-slate-500 font-mono">
                ⌘K
              </kbd>
            </button>
          ) : (
            <Link
              href="/tools"
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#e5e4df] text-xs text-slate-500 hover:text-slate-900 hover:border-slate-300 transition-all shadow-sm"
              title="Browse & search 26 tools"
            >
              <Search className="w-3.5 h-3.5 text-slate-400" />
              <span>Search 26+ tools...</span>
            </Link>
          )}

          <Link
            href="/#tools"
            className="text-xs font-semibold text-slate-600 hover:text-[#111827] transition-colors px-2 py-1"
          >
            100% Free
          </Link>

          {/* Black Pill Button matching video */}
          <Link
            href="/#tools"
            className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#111827] text-white text-xs font-semibold hover:bg-black transition-all shadow-sm hover:shadow"
          >
            Start Free
          </Link>
        </div>
      </div>
    </header>
  );
}
