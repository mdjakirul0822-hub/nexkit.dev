"use client";

import React, { useState } from 'react';
import { Camera, Copy, Check, Sparkles, Terminal } from 'lucide-react';

const GRADIENTS = [
  { name: 'Cyber Indigo', bg: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 50%, #9333ea 100%)' },
  { name: 'Obsidian Night', bg: 'linear-gradient(135deg, #090b12 0%, #1e293b 100%)' },
  { name: 'Aurora Emerald', bg: 'linear-gradient(135deg, #059669 0%, #0d9488 50%, #0284c7 100%)' },
  { name: 'Sunset Crimson', bg: 'linear-gradient(135deg, #f43f5e 0%, #fb923c 100%)' },
];

const DEFAULT_SNIPPET = `// NexKit 2026 Autonomous Workstation
import { createServer } from "nexkit";

export default async function handler(req, res) {
  const { prompt, model } = await req.json();
  
  // Real-time inference with zero latency
  const stream = await model.generateStream({
    prompt,
    temperature: 0.2
  });

  return new Response(stream);
}`;

export function CodeSnippetSnap() {
  const [code, setCode] = useState(DEFAULT_SNIPPET);
  const [fileName, setFileName] = useState('api/generate.ts');
  const [gradientIdx, setGradientIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const activeGradient = GRADIENTS[gradientIdx];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Settings */}
      <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <label className="text-xs text-slate-400 font-mono">Theme:</label>
          <div className="flex items-center gap-2">
            {GRADIENTS.map((g, idx) => (
              <button
                key={g.name}
                onClick={() => setGradientIdx(idx)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs transition-all ${
                  gradientIdx === idx ? 'ring-2 ring-cyan-400 text-white font-medium bg-slate-800' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ background: g.bg }} />
                <span>{g.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={fileName}
            onChange={(e) => setFileName(e.target.value)}
            className="px-2.5 py-1 text-xs font-mono bg-slate-950 border border-white/10 rounded-md text-cyan-300 focus:outline-none"
            placeholder="filename.ts"
          />
          <button
            onClick={handleCopyCode}
            className="flex items-center gap-1 px-3 py-1 text-xs text-cyan-300 bg-cyan-950/60 border border-cyan-800/60 rounded-md hover:bg-cyan-900/60 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>Copy Code</span>
          </button>
        </div>
      </div>

      {/* Live Preview Card */}
      <div
        className="p-8 sm:p-12 rounded-2xl flex items-center justify-center transition-all duration-300"
        style={{ background: activeGradient.bg }}
      >
        <div className="w-full max-w-2xl rounded-xl overflow-hidden bg-[#0a0d14]/95 shadow-2xl border border-white/10 backdrop-blur-xl">
          {/* macOS titlebar */}
          <div className="px-4 py-3 bg-[#0d111a] border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
            </div>
            <span className="text-xs font-mono text-slate-400">{fileName}</span>
            <div className="w-12 text-right">
              <span className="text-[10px] font-mono text-cyan-400">nexkit</span>
            </div>
          </div>

          {/* Code area */}
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full h-64 p-5 font-mono text-xs sm:text-sm bg-transparent text-slate-200 resize-none focus:outline-none leading-relaxed"
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  );
}
