"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Zap, ArrowRight, Layers } from 'lucide-react';

interface AutonixNavbarProps {
  onOpenCommand?: () => void;
  onOpenArena?: () => void;
}

export function AutonixNavbar({ onOpenCommand, onOpenArena }: AutonixNavbarProps) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-2xl bg-[#030712]/80 border-b border-white/5">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand: ❖ NEXKIT matching video */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2.5 group select-none">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#f97316] to-[#ea580c] flex items-center justify-center shadow-[0_0_20px_rgba(249,115,22,0.5)] group-hover:scale-105 transition-transform">
              <span className="text-white text-base font-black">❖</span>
            </div>
            <span className="font-black text-xl tracking-tight text-white group-hover:text-orange-300 transition-colors">
              NEXKIT
            </span>
          </Link>
        </div>

        {/* Center Navigation Links matching video: Solutions, Features, Tools, Compare, Pricing */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-medium text-slate-300">
          <Link href="/tools" className="hover:text-white transition-colors">
            Tools
          </Link>
          <Link href="/compare" className="hover:text-white transition-colors flex items-center gap-1.5">
            <span>Compare</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30">
              Top 10
            </span>
          </Link>
          <a href="#tools-showcase" className="hover:text-white transition-colors">
            Solutions
          </a>
          <Link href="/blog" className="hover:text-white transition-colors">
            Blog
          </Link>
          <Link href="/about" className="hover:text-white transition-colors">
            About
          </Link>
        </nav>

        {/* Right Action buttons matching video: Search, Let's Start */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenCommand}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 hover:bg-black/70 border border-white/10 text-xs text-slate-400 hover:text-white transition-all cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 text-slate-400" />
            <span className="hidden sm:inline">Search...</span>
            <kbd className="text-[9px] font-mono px-1 py-0.2 rounded bg-white/10 text-slate-300">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onOpenArena}
            className="px-4 py-2 rounded-full bg-gradient-to-r from-[#f97316] to-[#ea580c] hover:from-[#fb923c] hover:to-[#f97316] text-white font-bold text-xs shadow-md shadow-orange-500/20 transition-all cursor-pointer active:scale-95"
          >
            Let&apos;s Start
          </button>
        </div>
      </div>
    </header>
  );
}
