"use client";

import React from 'react';
import { useTheme, ColorTheme } from '@/context/ThemeContext';
import { Palette, Sparkles } from 'lucide-react';

const THEMES: { id: ColorTheme; label: string; tag: string; color: string; ring: string }[] = [
  {
    id: 'teal',
    label: 'Teal Theme',
    tag: 'Fresh • Clean',
    color: 'bg-cyan-400',
    ring: 'ring-cyan-400 text-cyan-300',
  },
  {
    id: 'purple',
    label: 'Purple Theme',
    tag: 'Creative • Modern',
    color: 'bg-purple-500',
    ring: 'ring-purple-400 text-purple-300',
  },
  {
    id: 'amber',
    label: 'Amber Theme',
    tag: 'Warm • Premium',
    color: 'bg-amber-400',
    ring: 'ring-amber-400 text-amber-300',
  },
];

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex items-center gap-1.5 p-1 rounded-xl bg-black/40 border border-white/10 backdrop-blur-md">
      {THEMES.map((t) => {
        const isActive = theme === t.id;
        return (
          <button
            key={t.id}
            onClick={() => setTheme(t.id)}
            title={`${t.label} (${t.tag})`}
            className={`group relative flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono transition-all duration-300 ${
              isActive
                ? 'bg-white/10 text-white font-semibold shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
            }`}
          >
            <span
              className={`w-2.5 h-2.5 rounded-full ${t.color} ${
                isActive ? 'scale-110 ring-2 ring-white/50 shadow-sm' : 'opacity-70 group-hover:opacity-100'
              } transition-transform`}
            />
            <span className="hidden sm:inline capitalize">{t.id}</span>
          </button>
        );
      })}
    </div>
  );
}
