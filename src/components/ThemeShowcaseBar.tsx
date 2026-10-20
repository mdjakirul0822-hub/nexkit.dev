"use client";

import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { Moon, Zap, Check, Sparkles } from 'lucide-react';

export function ThemeShowcaseBar() {
  const { theme, setTheme } = useTheme();

  return (
    <section id="theme-palettes" className="py-20 border-t border-white/10 relative scroll-mt-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs font-mono text-slate-300 mb-2">
            <span className="w-2 h-2 rounded-full theme-accent-bg animate-pulse" />
            <span>2 Curated Workstation Themes</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Choose Your Workstation Style
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
            Switch effortlessly between <span className="text-sky-300 font-semibold">Classic Dark</span> and high-voltage <span className="text-[#00f0ff] font-semibold">Cyber Neon</span>. Saved automatically to your browser.
          </p>
        </div>

        {/* Exactly 2 Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Classic Dark */}
          <div
            onClick={() => setTheme('dark')}
            className={`p-7 rounded-3xl border transition-all duration-300 cursor-pointer backdrop-blur-2xl relative overflow-hidden flex flex-col justify-between group ${
              theme === 'dark'
                ? 'bg-white/[0.09] border-sky-400/80 shadow-[0_0_35px_rgba(56,189,248,0.25)]'
                : 'bg-white/[0.03] hover:bg-white/[0.06] border-white/10 hover:border-white/25'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-sky-950/60 border border-sky-500/30 flex items-center justify-center transition-transform group-hover:scale-110">
                    <Moon className="w-5 h-5 text-sky-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg">Classic Dark</h4>
                    <span className="text-[11px] font-mono text-slate-400">Minimal • Calm • Deep Obsidian</span>
                  </div>
                </div>

                {theme === 'dark' ? (
                  <span className="flex items-center gap-1 text-[11px] font-mono px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/30 font-semibold shadow-sm">
                    <Check className="w-3.5 h-3.5 text-sky-400" /> Active
                  </span>
                ) : (
                  <span className="text-[11px] font-mono text-slate-500 group-hover:text-slate-300">
                    Click to apply
                  </span>
                )}
              </div>

              <p className="text-xs text-slate-300 leading-relaxed mb-6">
                Deep obsidian frosted glass with gentle sky-blue and indigo accents. Designed for zero eye fatigue and maximum code focus during long development marathons.
              </p>
            </div>

            {/* Swatches */}
            <div className="flex items-center justify-between pt-4 border-t border-white/5">
              <div className="flex items-center gap-2">
                {['#04060a', '#0f172a', '#38bdf8', '#818cf8'].map((color, idx) => (
                  <span
                    key={idx}
                    className="w-7 h-7 rounded-full border border-white/20 shadow-md inline-block transition-transform hover:scale-125"
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                ))}
              </div>
              <span className="text-xs font-mono text-slate-400">Obsidian Glass</span>
            </div>
          </div>

          {/* Card 2: Cyber Neon */}
          <div
            onClick={() => setTheme('neon')}
            className={`p-7 rounded-3xl border transition-all duration-300 cursor-pointer backdrop-blur-2xl relative overflow-hidden flex flex-col justify-between group ${
              theme === 'neon'
                ? 'bg-[#00f0ff]/[0.08] border-[#00f0ff] shadow-[0_0_40px_rgba(0,240,255,0.4)]'
                : 'bg-white/[0.03] hover:bg-white/[0.06] border-white/10 hover:border-[#00f0ff]/40'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-cyan-950/80 border border-[#00f0ff]/40 flex items-center justify-center transition-transform group-hover:scale-110 shadow-[0_0_20px_rgba(0,240,255,0.3)]">
                    <Zap className="w-5 h-5 text-[#00f0ff] animate-pulse" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-white text-lg">Cyber Neon</h4>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#ff007f]/20 text-[#ff007f] border border-[#ff007f]/40 font-semibold">
                        High Voltage
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-cyan-300/80">Electric Cyan • Hot Magenta • High-Glow</span>
                  </div>
                </div>

                {theme === 'neon' ? (
                  <span className="flex items-center gap-1 text-[11px] font-mono px-3 py-1 rounded-full bg-[#00f0ff]/20 text-[#00f0ff] border border-[#00f0ff]/50 font-semibold shadow-[0_0_15px_rgba(0,240,255,0.35)]">
                    <Check className="w-3.5 h-3.5 text-[#00f0ff]" /> Active
                  </span>
                ) : (
                  <span className="text-[11px] font-mono text-slate-500 group-hover:text-cyan-300">
                    Click to apply
                  </span>
                )}
              </div>

              <p className="text-xs text-slate-300 leading-relaxed mb-6">
                Electrifying cyberpunk styling featuring glowing cyan borders, pulsating magenta ambient lasers, high-contrast terminal highlights, and vivid neon rim reflections.
              </p>
            </div>

            {/* Swatches */}
            <div className="flex items-center justify-between pt-4 border-t border-white/5">
              <div className="flex items-center gap-2">
                {['#02040a', '#00f0ff', '#ff007f', '#39ff14'].map((color, idx) => (
                  <span
                    key={idx}
                    className="w-7 h-7 rounded-full border border-white/20 shadow-md inline-block transition-transform hover:scale-125"
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                ))}
              </div>
              <span className="text-xs font-mono text-[#00f0ff] drop-shadow">Neon Glow</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
