"use client";

import React, { useState, useRef } from 'react';
import { Camera, Copy, Check, Download, Sparkles, Terminal, Sliders } from 'lucide-react';

const GRADIENTS = [
  { name: 'Cyber Indigo', bg: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 50%, #9333ea 100%)', hexFrom: '#06b6d4', hexTo: '#9333ea' },
  { name: 'Obsidian Night', bg: 'linear-gradient(135deg, #090b12 0%, #1e293b 100%)', hexFrom: '#090b12', hexTo: '#1e293b' },
  { name: 'Aurora Emerald', bg: 'linear-gradient(135deg, #059669 0%, #0d9488 50%, #0284c7 100%)', hexFrom: '#059669', hexTo: '#0284c7' },
  { name: 'Sunset Crimson', bg: 'linear-gradient(135deg, #f43f5e 0%, #fb923c 100%)', hexFrom: '#f43f5e', hexTo: '#fb923c' },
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
  const [showWatermark, setShowWatermark] = useState(true);
  const [copied, setCopied] = useState(false);
  const [exporting, setExporting] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);
  const activeGradient = GRADIENTS[gradientIdx];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportPng = () => {
    setExporting(true);

    try {
      // Create high-resolution Canvas export client-side
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const width = 1200;
      const height = 750;
      canvas.width = width;
      canvas.height = height;

      // 1. Draw Background Gradient
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, activeGradient.hexFrom);
      grad.addColorStop(1, activeGradient.hexTo);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // 2. Draw Obsidian Card
      const cardX = 100;
      const cardY = 80;
      const cardW = width - 200;
      const cardH = height - 160;
      const radius = 24;

      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
      ctx.shadowBlur = 40;
      ctx.shadowOffsetY = 20;

      ctx.fillStyle = 'rgba(10, 13, 20, 0.96)';
      ctx.beginPath();
      ctx.roundRect(cardX, cardY, cardW, cardH, radius);
      ctx.fill();
      ctx.restore();

      // Card border
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(cardX, cardY, cardW, cardH, radius);
      ctx.stroke();

      // 3. Draw Title Bar
      const titleBarH = 50;
      ctx.fillStyle = 'rgba(13, 17, 26, 0.9)';
      ctx.beginPath();
      ctx.roundRect(cardX, cardY, cardW, titleBarH, [radius, radius, 0, 0]);
      ctx.fill();

      // Window dots
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(cardX + 28, cardY + 25, 7, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(cardX + 50, cardY + 25, 7, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.arc(cardX + 72, cardY + 25, 7, 0, Math.PI * 2);
      ctx.fill();

      // File name text
      ctx.fillStyle = '#94a3b8';
      ctx.font = '14px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(fileName, cardX + cardW / 2, cardY + 30);

      // 4. Draw Code lines
      ctx.textAlign = 'left';
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '16px monospace';
      const lines = code.split('\n');
      const startLineY = cardY + titleBarH + 35;
      const lineHeight = 26;

      lines.forEach((line, idx) => {
        if (idx < 18) {
          // Highlight comments
          if (line.trim().startsWith('//')) {
            ctx.fillStyle = '#64748b';
          } else if (line.includes('export') || line.includes('import') || line.includes('return')) {
            ctx.fillStyle = '#06b6d4';
          } else {
            ctx.fillStyle = '#f1f5f9';
          }
          ctx.fillText(line, cardX + 35, startLineY + idx * lineHeight);
        }
      });

      // 5. Watermark attribution if toggled ON
      if (showWatermark) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.font = 'bold 13px system-ui, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('⚡ Made with NexKit.dev', cardX + cardW - 25, cardY + cardH - 20);
      }

      // 6. Download as high-res PNG
      const pngUrl = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.href = pngUrl;
      downloadLink.download = `${fileName.replace(/[^a-zA-Z0-9_-]/g, '_')}-snap.png`;
      downloadLink.click();
    } catch (_) {}

    setTimeout(() => setExporting(false), 1200);
  };

  return (
    <div className="space-y-4">
      {/* Settings bar */}
      <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-3">
          <label className="text-slate-400">Card Theme:</label>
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

        {/* Marketing Attribution Toggle */}
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer text-slate-300 hover:text-white">
            <input
              type="checkbox"
              checked={showWatermark}
              onChange={(e) => setShowWatermark(e.target.checked)}
              className="rounded bg-slate-800 border-slate-700 text-cyan-500 focus:ring-0"
            />
            <span className="text-[11px]">Badge: Made with NexKit.dev</span>
          </label>

          <div className="flex items-center gap-2">
            <input
              type="text"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              className="px-2.5 py-1 text-xs font-mono bg-slate-950 border border-white/10 rounded-md text-cyan-300 focus:outline-none w-32"
              placeholder="filename.ts"
            />
            <button
              onClick={handleExportPng}
              disabled={exporting}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black font-sans font-bold text-xs shadow-lg shadow-cyan-500/20 transition-all active:scale-95"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{exporting ? 'Exporting...' : 'Export High-Res PNG'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Live Preview Card */}
      <div
        ref={cardRef}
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

          {/* Attribution badge on card */}
          {showWatermark && (
            <div className="px-4 py-2 border-t border-white/5 bg-slate-950/60 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>TypeScript / ESM</span>
              <span className="text-cyan-400 font-bold">⚡ Made with NexKit.dev</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
