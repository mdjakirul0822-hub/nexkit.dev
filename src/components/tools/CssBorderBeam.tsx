"use client";

import React, { useState } from 'react';
import { Copy, Check, Sparkles, Sliders } from 'lucide-react';

const PALETTES = [
  { name: 'Cyber Cyan & Indigo', from: '#06b6d4', to: '#6366f1' },
  { name: 'Obsidian Violet', from: '#a855f7', to: '#ec4899' },
  { name: 'Neon Emerald', from: '#10b981', to: '#06b6d4' },
  { name: 'Solar Amber', from: '#f59e0b', to: '#ef4444' },
];

export function CssBorderBeam() {
  const [duration, setDuration] = useState(8);
  const [borderWidth, setBorderWidth] = useState(2);
  const [colorIdx, setColorIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<'tailwind' | 'css'>('tailwind');
  const [copied, setCopied] = useState(false);

  const activePalette = PALETTES[colorIdx];

  const getTailwindCode = () => `// 1. Add to your globals.css or tailwind.config:
@keyframes border-beam {
  100% {
    offset-distance: 100%;
  }
}

// 2. Wrap your component with this relative container:
<div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#090b12] p-8">
  {/* The Animated Border Beam */}
  <div
    style={{
      animation: 'border-beam ${duration}s infinite linear',
      background: 'linear-gradient(to right, ${activePalette.from}, ${activePalette.to})',
    }}
    className="pointer-events-none absolute inset-0 -z-10 h-full w-full [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]"
  />
  
  <div className="relative z-10">
    <h3 className="text-xl font-bold text-white">NexKit Obsidian Beam</h3>
    <p className="mt-2 text-sm text-slate-400">Next-gen cyber UI aesthetic.</p>
  </div>
</div>`;

  const getCssCode = () => `.nexkit-card {
  position: relative;
  border-radius: 1rem;
  background: #090b12;
  border: ${borderWidth}px solid transparent;
  background-image: 
    linear-gradient(#090b12, #090b12), 
    linear-gradient(135deg, ${activePalette.from}, ${activePalette.to});
  background-origin: border-box;
  background-clip: padding-box, border-box;
  padding: 2rem;
  box-shadow: 0 0 30px rgba(${colorIdx === 0 ? '6, 182, 212' : '168, 85, 247'}, 0.15);
}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(activeTab === 'tailwind' ? getTailwindCode() : getCssCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Visual Controls */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400 font-mono">Gradient Preset:</span>
          <div className="flex items-center gap-2">
            {PALETTES.map((pal, idx) => (
              <button
                key={pal.name}
                onClick={() => setColorIdx(idx)}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs transition-all ${
                  colorIdx === idx
                    ? 'ring-2 ring-cyan-400 bg-slate-800 text-white font-medium'
                    : 'bg-slate-950 text-slate-400 hover:text-slate-200'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full inline-block"
                  style={{ background: `linear-gradient(135deg, ${pal.from}, ${pal.to})` }}
                />
                <span>{pal.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono text-slate-300">
          <label className="flex items-center gap-2">
            <span>Speed: {duration}s</span>
            <input
              type="range"
              min="2"
              max="20"
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="accent-cyan-400 w-24 h-1 bg-slate-800 rounded"
            />
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        {/* Left: Live Visual Interactive Preview */}
        <div className="flex flex-col items-center justify-center p-8 rounded-xl border border-white/10 bg-[#06080d] min-h-[350px]">
          <div
            className="w-full max-w-sm rounded-2xl p-6 transition-all relative overflow-hidden"
            style={{
              background: '#090b12',
              border: `${borderWidth}px solid transparent`,
              backgroundImage: `linear-gradient(#090b12, #090b12), linear-gradient(135deg, ${activePalette.from}, ${activePalette.to})`,
              backgroundOrigin: 'border-box',
              backgroundClip: 'padding-box, border-box',
              boxShadow: `0 0 35px ${activePalette.from}22`,
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-mono uppercase px-2 py-0.5 rounded bg-white/5 text-cyan-300 border border-white/10">
                Live Preview
              </span>
              <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
            </div>
            <h4 className="text-lg font-bold text-white tracking-tight">Cyber-Obsidian Card</h4>
            <p className="mt-2 text-xs text-slate-400 leading-relaxed">
              Modern aesthetic with glowing gradient border accents, designed for dark-mode developer products and SaaS landing pages.
            </p>
            <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>Duration: {duration}s</span>
              <span className="text-cyan-400 font-semibold">100% Responsive</span>
            </div>
          </div>
        </div>

        {/* Right: Code Output */}
        <div className="flex flex-col rounded-xl overflow-hidden border border-white/10 bg-[#090b12]">
          <div className="px-4 py-2 bg-slate-900/80 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-white/5">
              <button
                onClick={() => setActiveTab('tailwind')}
                className={`px-3 py-1 rounded text-xs font-mono uppercase transition-all ${
                  activeTab === 'tailwind'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Tailwind CSS
              </button>
              <button
                onClick={() => setActiveTab('css')}
                className={`px-3 py-1 rounded text-xs font-mono uppercase transition-all ${
                  activeTab === 'css'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Pure CSS
              </button>
            </div>

            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-medium transition-all"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Snippet'}</span>
            </button>
          </div>

          <div className="relative w-full h-[320px] p-4 font-mono text-xs bg-[#090b12] text-cyan-200 overflow-auto leading-relaxed">
            <pre>{activeTab === 'tailwind' ? getTailwindCode() : getCssCode()}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
