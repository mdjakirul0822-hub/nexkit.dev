"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Zap, Search, Sun, Moon, ChevronDown } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

interface NavbarProps {
  onOpenCommand?: () => void;
  onSelectCategory?: (category: string) => void;
}

export function Navbar({ onOpenCommand, onSelectCategory }: NavbarProps) {
  const { theme, setTheme } = useTheme();
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === '/';
  const isTools = pathname.startsWith('/tools');
  const isCompare = pathname.startsWith('/compare');
  const isBlog = pathname.startsWith('/blog');
  const isAbout = pathname === '/about';

  return (
    <header className="sticky top-0 z-50 w-full crystal-nav">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand: ⚡ NexKit + Developer Tools for Modern Web badge */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 group select-none">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-400 to-blue-600 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.6)] group-hover:scale-105 transition-transform">
              <Zap className="w-5 h-5 text-white fill-white drop-shadow" />
            </div>
            <span className="font-extrabold text-xl tracking-tight text-white group-hover:text-cyan-300 transition-colors">
              NexKit
            </span>
          </Link>

          {/* Badge right next to logo matching photo */}
          <div className="hidden xl:inline-flex items-center px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md text-[11px] font-mono text-slate-300 shadow-sm">
            Developer Tools for Modern Web
          </div>
        </div>

        {/* Center Quick Navigation: Home, Tools, Categories ▾, Blog, About */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-slate-300">
          <Link
            href="/"
            className={`px-3 py-1 rounded-lg transition-all ${
              isHome
                ? 'bg-sky-500/15 text-sky-400 font-semibold border border-sky-500/30 shadow-[0_0_12px_rgba(56,189,248,0.2)]'
                : 'hover:text-white'
            }`}
          >
            Home
          </Link>

          <Link
            href="/tools"
            className={`px-3 py-1 rounded-lg transition-all ${
              isTools
                ? 'bg-sky-500/15 text-sky-400 font-semibold border border-sky-500/30 shadow-[0_0_12px_rgba(56,189,248,0.2)]'
                : 'hover:text-white'
            }`}
          >
            Tools
          </Link>

          <Link
            href="/compare"
            className={`px-3 py-1 rounded-lg transition-all flex items-center gap-1.5 ${
              isCompare
                ? 'bg-sky-500/15 text-sky-400 font-semibold border border-sky-500/30 shadow-[0_0_12px_rgba(56,189,248,0.2)]'
                : 'hover:text-white'
            }`}
          >
            <span>Compare</span>
            <span className="px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 text-[10px] font-mono border border-cyan-400/30">
              Top 10
            </span>
          </Link>

          {/* Categories dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsCategoryOpen(!isCategoryOpen)}
              className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer py-1"
            >
              <span>Categories</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {isCategoryOpen && (
              <div className="absolute top-8 left-0 w-48 rounded-2xl crystal-glass p-2 z-50 shadow-2xl space-y-1">
                {[
                  { id: 'ai-schemas', label: 'AI & Automation' },
                  { id: 'security-code', label: 'Privacy & Security' },
                  { id: 'css-design', label: 'Creator Economy' },
                  { id: 'web-devops', label: 'Business & Web3' },
                ].map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/tools?category=${cat.id}`}
                    onClick={() => {
                      onSelectCategory?.(cat.id);
                      setIsCategoryOpen(false);
                    }}
                    className="block px-3 py-1.5 rounded-xl text-xs text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    {cat.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/blog"
            className={`px-3 py-1 rounded-lg transition-all ${
              isBlog
                ? 'bg-sky-500/15 text-sky-400 font-semibold border border-sky-500/30 shadow-[0_0_12px_rgba(56,189,248,0.2)]'
                : 'hover:text-white'
            }`}
          >
            Blog
          </Link>

          <Link
            href="/about"
            className={`px-3 py-1 rounded-lg transition-all ${
              isAbout
                ? 'bg-sky-500/15 text-sky-400 font-semibold border border-sky-500/30 shadow-[0_0_12px_rgba(56,189,248,0.2)]'
                : 'hover:text-white'
            }`}
          >
            About
          </Link>
        </nav>

        {/* Right Action buttons matching photo: Search input, Dark toggle, Get Started */}
        <div className="flex items-center gap-3">
          {/* Search Input Bar in Navbar */}
          <button
            onClick={onOpenCommand}
            className="hidden lg:flex items-center gap-2.5 px-3.5 py-1.5 rounded-full crystal-input text-xs text-slate-400 hover:text-slate-200 transition-all shadow-sm w-56 justify-between cursor-pointer"
          >
            <div className="flex items-center gap-2 truncate">
              <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="truncate">Search tools... (e.g. json, jwt)</span>
            </div>
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-black/40 text-slate-400 rounded border border-white/10">
              Q
            </kbd>
          </button>

          {/* Theme button (Sun/Dark) */}
          <button
            onClick={() => setTheme(theme === 'neon' ? 'dark' : 'neon')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full crystal-input text-xs font-mono text-slate-300 hover:text-white transition-all cursor-pointer"
            title="Toggle Workstation Theme"
          >
            {theme === 'neon' ? (
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
            ) : (
              <Sun className="w-3.5 h-3.5 text-amber-400" />
            )}
            <span className="capitalize">{theme === 'neon' ? 'Neon' : 'Dark'}</span>
          </button>

          {/* CTA: Get Started in glowing blue/purple gradient */}
          <Link
            href="/tools"
            className="px-4 py-1.5 rounded-xl font-semibold text-xs text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 shadow-[0_0_20px_rgba(99,102,241,0.5)] hover:shadow-[0_0_25px_rgba(99,102,241,0.7)] hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}
