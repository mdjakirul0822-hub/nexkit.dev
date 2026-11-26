"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, Search, Sparkles, X, ArrowUpRight } from 'lucide-react';
import { CommandPalette } from '@/components/CommandPalette';
import { TOOLS } from '@/data/tools';

interface AutonixNavbarProps {
  onOpenCommand?: () => void;
}

export function AutonixNavbar({ onOpenCommand }: AutonixNavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [internalCommandOpen, setInternalCommandOpen] = useState(false);

  const mobileOpen = mobileOpenPath !== null && mobileOpenPath === (pathname || '/');
  const setMobileOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    const resolved = typeof next === 'function' ? next(mobileOpen) : next;
    setMobileOpenPath(resolved ? pathname || '/' : null);
  };

  // Global Cmd/Ctrl+K shortcut when parent page does not manage its own CommandPalette
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!onOpenCommand && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setInternalCommandOpen((prev) => !prev);
      }
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpenPath(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onOpenCommand, mobileOpen]);

  const triggerCommandPalette = () => {
    setMobileOpen(false);
    if (onOpenCommand) {
      onOpenCommand();
    } else {
      setInternalCommandOpen(true);
    }
  };

  const navLinks = [
    { href: '/#features', label: 'Features' },
    { href: '/#command-center', label: 'Command Center' },
    { href: '/compare', label: 'Compare AI' },
    { href: '/blog', label: 'Blog' },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-[#f4f3f0]/95 backdrop-blur-md border-b border-black/[0.06] transition-all">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left: NexKit Brand Identity + Primary Navigation */}
          <div className="flex items-center gap-7">
            <Link
              href="/"
              aria-label="NexKit Home"
              className="flex items-center gap-2 group shrink-0"
            >
              <div
                aria-hidden="true"
                className="w-8 h-8 rounded-lg bg-[#111827] text-white flex items-center justify-center font-bold text-base shadow-sm group-hover:scale-105 transition-transform"
              >
                ❖
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-lg font-black tracking-tight text-[#111827]">
                  NEXKIT
                </span>
                <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#c2410c] bg-[#fff7ed] border border-[#fed7aa] px-1.5 py-0.5 rounded">
                  BY NEXVORO
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6 text-[13px] font-medium text-slate-700">
              {navLinks.map((item) => {
                const isActive = item.href.startsWith('/') && !item.href.startsWith('/#') && pathname?.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`transition-colors hover:text-[#111827] ${
                      isActive ? 'text-[#111827] font-bold' : ''
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <Link
                href="/tools"
                className={`hover:text-[#111827] transition-colors inline-flex items-center gap-1 font-semibold ${
                  pathname?.startsWith('/tools') ? 'text-[#111827]' : 'text-[#c2410c]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-[#ea580c]" aria-hidden="true" />
                <span>{TOOLS.length} Tools</span>
              </Link>

              <a
                href="https://nexvoro.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-black transition-colors px-2.5 py-1 rounded-full bg-black/[0.04] hover:bg-black/[0.08]"
              >
                <span>Nexvoro Studio</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
            </nav>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={triggerCommandPalette}
              aria-label="Open tool search command palette (Ctrl+K)"
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#e5e4df] text-xs text-slate-600 hover:text-slate-900 hover:border-slate-300 transition-all shadow-xs cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
              <span>Search {TOOLS.length} tools...</span>
              <kbd className="text-[10px] bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded text-slate-600 font-mono">
                ⌘K
              </kbd>
            </button>

            <span className="hidden xl:inline-block text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-full px-2.5 py-1">
              100% Free
            </span>

            <Link
              href="/tools"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#111827] text-white text-xs font-semibold hover:bg-black transition-all shadow-sm"
            >
              Start Free
            </Link>

            {/* Mobile Search Icon Button */}
            <button
              type="button"
              onClick={triggerCommandPalette}
              aria-label="Search tools"
              className="sm:hidden w-9 h-9 rounded-full bg-white border border-[#e5e4df] flex items-center justify-center text-slate-700 hover:text-black transition-colors"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>

            {/* Mobile Hamburger Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden w-9 h-9 rounded-full bg-white border border-[#e5e4df] flex items-center justify-center text-[#111827] hover:bg-slate-50 transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-[#e5e4df] bg-[#faf9f6] px-4 pt-3 pb-5 shadow-lg animate-in fade-in duration-150"
          >
            <div className="max-w-[1360px] mx-auto space-y-1.5">
              <Link
                href="/tools"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white border border-[#e5e4df] text-sm font-bold text-[#111827]"
              >
                <span className="inline-flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#ff5722]" aria-hidden="true" />
                  <span>All {TOOLS.length} Free Micro-Tools</span>
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#fff7ed] text-[#c2410c] border border-[#fed7aa]">
                  100% Free
                </span>
              </Link>

              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-white hover:text-[#111827] transition-colors"
                >
                  {item.label}
                </Link>
              ))}

              <div className="grid grid-cols-2 gap-2 pt-1">
                <Link
                  href="/security"
                  onClick={() => setMobileOpen(false)}
                  className="px-3.5 py-2 rounded-xl bg-white border border-[#e5e4df] text-xs font-semibold text-slate-700 hover:text-black text-center"
                >
                  Security &amp; Privacy
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="px-3.5 py-2 rounded-xl bg-white border border-[#e5e4df] text-xs font-semibold text-slate-700 hover:text-black text-center"
                >
                  Contact Team
                </Link>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-2">
                <Link
                  href="/tools"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-[#111827] text-white text-xs font-semibold hover:bg-black transition-all"
                >
                  Launch Developer Suite
                </Link>
                <a
                  href="https://nexvoro.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 px-4 py-2.5 rounded-full bg-white border border-[#e5e4df] text-xs font-bold text-slate-800"
                >
                  <span>Nexvoro Studio</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#ff5722]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </nav>
        )}
      </header>

      {/* Fallback Global Command Palette for pages without their own instance */}
      {!onOpenCommand && (
        <CommandPalette
          isOpen={internalCommandOpen}
          onClose={() => setInternalCommandOpen(false)}
          onSelectTool={(tool) => {
            setInternalCommandOpen(false);
            router.push(`/tools/${tool.id}`);
          }}
        />
      )}
    </>
  );
}
