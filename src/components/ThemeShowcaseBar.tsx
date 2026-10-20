"use client";

import React from 'react';
import { useTheme, ColorTheme } from '@/context/ThemeContext';
import { Flame, Sparkles, Gem, Check } from 'lucide-react';

const THEME_OPTIONS: {
  id: ColorTheme;
  title: string;
  tagline: string;
  icon: any;
  swatches: string[];
  activeBorder: string;
  badgeColor: string;
}[] = [
  {
    id: 'amber',
    title: 'Amber Theme',
    tagline: 'Warm • Modern • Premium',
    icon: Flame,
    swatches: ['bg-[#0e0804]', '#f59e0b', '#fbbf24', '#fef3c7'],
    activeBorder: 'border-amber-400/80 shadow-[0_0_30px_rgba(245,158,11,0.25)]',
    badgeColor: 'text-amber-400 bg-amber-950/60 border-amber-800/60',
  },
  {
    id: 'purple',
    title: 'Purple Theme',
    tagline: 'Creative • Stylish • Modern',
    icon: Sparkles,
    swatches: ['bg-[#080410]', '#a855f7', '#c084fc', '#f3e8ff'],
    activeBorder: 'border-purple-400/80 shadow-[0_0_30px_rgba(168,85,247,0.25)]',
    badgeColor: 'text-purple-400 bg-purple-950/60 border-purple-800/60',
  },
  {
    id: 'teal',
    title: 'Teal Theme',
    tagline: 'Fresh • Clean • Professional',
    icon: Gem,
    swatches: ['bg-[#04080e]', '#06b6d4', '#2dd4bf', '#ccfbf1'],
    activeBorder: 'border-cyan-400/80 shadow-[0_0_30px_rgba(6,182,212,0.25)]',
    badgeColor: 'text-cyan-400 bg-cyan-950/60 border-cyan-800/60',
  },
];

export function ThemeShowcaseBar() {
  const { theme, setTheme } = useTheme();

  return (
    <section className="py-12 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
            Personalize Your Workspace Experience
          </span>
          <h3 className="text-2xl font-extrabold text-white tracking-tight">
            Choose Your Color Palette
          </h3>
          <p className="text-xs text-slate-300">
            Pick between Warm Amber, Creative Purple, or Professional Teal. Automatically saved to your device.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {THEME_OPTIONS.map((t) => {
            const isActive = theme === t.id;
            const Icon = t.icon;

            return (
              <div
                key={t.id}
                onClick={() => setTheme(t.id)}
                className={`p-6 rounded-3xl border transition-all duration-300 cursor-pointer backdrop-blur-2xl relative overflow-hidden flex flex-col justify-between ${
                  isActive
                    ? `bg-white/[0.08] ${t.activeBorder}`
                    : 'bg-white/[0.03] hover:bg-white/[0.06] border-white/10 hover:border-white/20'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Icon className="w-5 h-5 theme-accent-text" />
                      <h4 className="font-bold text-white text-base">{t.title}</h4>
                    </div>
                    {isActive ? (
                      <span className="flex items-center gap-1 text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white/10 text-white border border-white/20 font-semibold shadow-sm">
                        <Check className="w-3 h-3 text-emerald-400" /> Active
                      </span>
                    ) : (
                      <span className="text-[11px] font-mono text-slate-500">Click to apply</span>
                    )}
                  </div>
                  <p className="text-xs text-slate-300 font-sans mb-5">{t.tagline}</p>
                </div>

                {/* Swatches matching bottom of reference image */}
                <div className="flex items-center gap-2 pt-2 border-t border-white/5">
                  {t.swatches.map((color, idx) => (
                    <span
                      key={idx}
                      className="w-7 h-7 rounded-full border border-white/20 shadow-md inline-block transition-transform hover:scale-110"
                      style={{
                        backgroundColor: color.startsWith('#') ? color : undefined,
                      }}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
