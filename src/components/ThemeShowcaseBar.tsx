"use client";

import React from 'react';
import { useTheme, ColorTheme } from '@/context/ThemeContext';
import { Flame, Sparkles, Gem, Zap, Terminal, Layers, Check } from 'lucide-react';

const THEME_OPTIONS: {
  id: ColorTheme;
  title: string;
  tagline: string;
  badge: string;
  icon: any;
  swatches: string[];
  activeBorder: string;
  accentHex: string;
}[] = [
  {
    id: 'teal',
    title: 'Cyber Teal',
    tagline: 'Fresh • Clean • Professional',
    badge: 'Popular',
    icon: Gem,
    swatches: ['#04080e', '#06b6d4', '#2dd4bf', '#ccfbf1'],
    activeBorder: 'border-cyan-400/80 shadow-[0_0_35px_rgba(6,182,212,0.28)]',
    accentHex: '#06b6d4',
  },
  {
    id: 'purple',
    title: 'Electric Purple',
    tagline: 'Creative • Stylish • Modern',
    badge: 'Modern',
    icon: Sparkles,
    swatches: ['#080410', '#a855f7', '#c084fc', '#f3e8ff'],
    activeBorder: 'border-purple-400/80 shadow-[0_0_35px_rgba(168,85,247,0.28)]',
    accentHex: '#a855f7',
  },
  {
    id: 'amber',
    title: 'Solar Amber',
    tagline: 'Warm • Modern • Premium',
    badge: 'Warm',
    icon: Flame,
    swatches: ['#0e0804', '#f59e0b', '#fbbf24', '#fef3c7'],
    activeBorder: 'border-amber-400/80 shadow-[0_0_35px_rgba(245,158,11,0.28)]',
    accentHex: '#f59e0b',
  },
  {
    id: 'rose',
    title: 'Neon Rose',
    tagline: 'Vibrant • Bold • Futuristic',
    badge: 'Bold',
    icon: Zap,
    swatches: ['#120509', '#f43f5e', '#fb7185', '#ffe4e6'],
    activeBorder: 'border-rose-400/80 shadow-[0_0_35px_rgba(244,63,94,0.28)]',
    accentHex: '#f43f5e',
  },
  {
    id: 'emerald',
    title: 'Matrix Emerald',
    tagline: 'Hacker • Terminal • Crisp',
    badge: 'Hacker',
    icon: Terminal,
    swatches: ['#030e07', '#10b981', '#34d399', '#d1fae5'],
    activeBorder: 'border-emerald-400/80 shadow-[0_0_35px_rgba(16,185,129,0.28)]',
    accentHex: '#10b981',
  },
  {
    id: 'blue',
    title: 'Linear Blue',
    tagline: 'Precision • Deep • Sleek',
    badge: 'Sleek',
    icon: Layers,
    swatches: ['#030814', '#3b82f6', '#60a5fa', '#dbeafe'],
    activeBorder: 'border-blue-400/80 shadow-[0_0_35px_rgba(59,130,246,0.28)]',
    accentHex: '#3b82f6',
  },
];

export function ThemeShowcaseBar() {
  const { theme, setTheme } = useTheme();

  return (
    <section id="theme-palettes" className="py-20 border-t border-white/10 relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs font-mono text-slate-300 mb-2">
            <span className="w-2 h-2 rounded-full theme-accent-bg animate-pulse" />
            <span>Multiple Themes Available</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Choose Your Color Palette
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto">
            Switch effortlessly between 6 curated developer workspaces. The entire transparent liquid glass UI, background orbs, and interactive tools adapt instantly and persist on your device.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {THEME_OPTIONS.map((t) => {
            const isActive = theme === t.id;
            const Icon = t.icon;

            return (
              <div
                key={t.id}
                onClick={() => setTheme(t.id)}
                className={`p-6 rounded-3xl border transition-all duration-300 cursor-pointer backdrop-blur-2xl relative overflow-hidden flex flex-col justify-between group ${
                  isActive
                    ? `bg-white/[0.08] ${t.activeBorder}`
                    : 'bg-white/[0.03] hover:bg-white/[0.06] border-white/10 hover:border-white/25'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="p-2 rounded-xl border border-white/10 flex items-center justify-center transition-transform group-hover:scale-110"
                        style={{ backgroundColor: `${t.accentHex}1a` }}
                      >
                        <Icon className="w-5 h-5" style={{ color: t.accentHex }} />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-base leading-tight">{t.title}</h4>
                        <span className="text-[10px] font-mono text-slate-400">{t.badge}</span>
                      </div>
                    </div>

                    {isActive ? (
                      <span className="flex items-center gap-1 text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white/15 text-white border border-white/25 font-semibold shadow-sm">
                        <Check className="w-3.5 h-3.5 text-emerald-400" /> Active
                      </span>
                    ) : (
                      <span className="text-[11px] font-mono text-slate-500 group-hover:text-slate-300 transition-colors">
                        Click to apply
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-300 font-sans mb-5 leading-relaxed">
                    {t.tagline}
                  </p>
                </div>

                {/* Swatches matching bottom of reference design */}
                <div className="flex items-center justify-between pt-3 border-t border-white/5">
                  <div className="flex items-center gap-2">
                    {t.swatches.map((color, idx) => (
                      <span
                        key={idx}
                        className="w-6 h-6 rounded-full border border-white/20 shadow-md inline-block transition-transform hover:scale-125"
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                  </div>

                  <span className="text-[11px] font-mono text-slate-400">
                    {isActive ? 'Current' : 'Select'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
