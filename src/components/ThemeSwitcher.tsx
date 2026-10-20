"use client";

import React, { useState, useRef, useEffect } from 'react';
import { useTheme, ColorTheme, AVAILABLE_THEMES } from '@/context/ThemeContext';
import { Palette, Check, ChevronDown } from 'lucide-react';

export function ThemeSwitcher() {
  const { theme, setTheme, availableThemes } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const activeThemeConfig = availableThemes.find((t) => t.id === theme) || availableThemes[0];

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Compact bar with active theme + quick dots */}
      <div className="flex items-center gap-1.5 p-1 rounded-xl bg-black/45 border border-white/10 backdrop-blur-md shadow-lg">
        {/* Toggle Dropdown Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs font-mono text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors"
          title="Change Theme Palette"
        >
          <Palette className="w-3.5 h-3.5 theme-accent-text" />
          <span className="hidden md:inline font-medium capitalize">{activeThemeConfig.name.split(' ')[1] || activeThemeConfig.name}</span>
          <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {/* Quick color dots for instant 1-click switching */}
        <div className="flex items-center gap-1 pl-1 border-l border-white/10">
          {availableThemes.map((t) => {
            const isActive = theme === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTheme(t.id)}
                title={`${t.name} — ${t.tagline}`}
                className={`relative group p-1 rounded-md transition-all ${
                  isActive ? 'bg-white/15 scale-110' : 'hover:bg-white/10 opacity-75 hover:opacity-100'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full block transition-transform shadow-sm group-hover:scale-125"
                  style={{ backgroundColor: t.primary }}
                />
                {isActive && (
                  <span
                    className="absolute inset-0 rounded-md ring-1 ring-inset ring-white/50 pointer-events-none"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Expanded Theme Palette Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-[#090d18]/95 border border-white/15 backdrop-blur-2xl shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
          <div className="px-3 py-2 border-b border-white/10 mb-1 flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
              Select Color Theme ({availableThemes.length})
            </span>
            <span className="text-[10px] font-mono text-slate-500">Auto-saved</span>
          </div>

          <div className="space-y-1">
            {availableThemes.map((t) => {
              const isActive = theme === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => {
                    setTheme(t.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all ${
                    isActive
                      ? 'bg-white/10 border border-white/15 shadow-sm'
                      : 'hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center shadow-md border border-white/20"
                      style={{
                        background: `linear-gradient(135deg, ${t.primary}, ${t.secondary})`,
                      }}
                    >
                      {isActive && <Check className="w-3 h-3 text-white drop-shadow" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className={`text-xs font-semibold ${isActive ? 'text-white' : 'text-slate-300'}`}>
                          {t.name}
                        </span>
                        <span className="text-[9px] px-1.5 py-0.2 rounded bg-white/10 text-slate-400 font-mono">
                          {t.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-tight">
                        {t.tagline}
                      </p>
                    </div>
                  </div>

                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full theme-accent-bg" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
