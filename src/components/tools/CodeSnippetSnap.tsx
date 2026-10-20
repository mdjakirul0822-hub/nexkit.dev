"use client";

import React, { useState, useRef } from 'react';
import { Camera, Copy, Check, Download, Sparkles, Terminal, Sliders, Monitor, Palette, Share2, Layers, RefreshCw } from 'lucide-react';

interface GradientTheme {
  name: string;
  bg: string;
  hexFrom: string;
  hexTo: string;
  cardBg: string;
}

const GRADIENTS: GradientTheme[] = [
  { 
    name: 'Cyber Indigo', 
    bg: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 50%, #9333ea 100%)', 
    hexFrom: '#06b6d4', 
    hexTo: '#9333ea',
    cardBg: '#090d18'
  },
  { 
    name: 'Obsidian Night', 
    bg: 'linear-gradient(135deg, #090b12 0%, #1e293b 100%)', 
    hexFrom: '#090b12', 
    hexTo: '#1e293b',
    cardBg: '#030712'
  },
  { 
    name: 'Aurora Emerald', 
    bg: 'linear-gradient(135deg, #059669 0%, #0d9488 50%, #0284c7 100%)', 
    hexFrom: '#059669', 
    hexTo: '#0284c7',
    cardBg: '#041f1a'
  },
  { 
    name: 'Sunset Crimson', 
    bg: 'linear-gradient(135deg, #f43f5e 0%, #e11d48 50%, #fb923c 100%)', 
    hexFrom: '#f43f5e', 
    hexTo: '#fb923c',
    cardBg: '#1a080d'
  },
  { 
    name: 'Tokyo Synthwave', 
    bg: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 50%, #06b6d4 100%)', 
    hexFrom: '#ec4899', 
    hexTo: '#06b6d4',
    cardBg: '#130826'
  },
  { 
    name: 'Solar Flare', 
    bg: 'linear-gradient(135deg, #f59e0b 0%, #ea580c 50%, #dc2626 100%)', 
    hexFrom: '#f59e0b', 
    hexTo: '#dc2626',
    cardBg: '#1a0e05'
  },
  { 
    name: 'Deep Abyss', 
    bg: 'linear-gradient(135deg, #020617 0%, #172554 50%, #1e1b4b 100%)', 
    hexFrom: '#020617', 
    hexTo: '#1e1b4b',
    cardBg: '#020617'
  },
  { 
    name: 'Titanium Frost', 
    bg: 'linear-gradient(135deg, #334155 0%, #64748b 50%, #94a3b8 100%)', 
    hexFrom: '#334155', 
    hexTo: '#94a3b8',
    cardBg: '#0f172a'
  },
];

type WindowStyle = 'macos' | 'windows' | 'pill' | 'minimal';
type PaddingSize = 'compact' | 'balanced' | 'generous' | 'spacious';

interface SnippetPreset {
  title: string;
  lang: string;
  fileName: string;
  code: string;
}

const PRESET_SNIPPETS: SnippetPreset[] = [
  {
    title: 'Next.js 16 AI Stream',
    lang: 'typescript',
    fileName: 'app/api/chat/route.ts',
    code: `import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { streamText } from 'ai';

export const runtime = 'edge';

export async function POST(req: Request) {
  const { messages, modelId = 'claude-opus-5.5' } = await req.json();

  const provider = createOpenAICompatible({
    name: 'nexkit-autonomous-cluster',
    apiKey: process.env.NEXKIT_AGENT_KEY!,
  });

  const result = streamText({
    model: provider(modelId),
    messages,
    temperature: 0.2,
  });

  return result.toDataStreamResponse();
}`,
  },
  {
    title: 'Rust Tokio Worker',
    lang: 'rust',
    fileName: 'src/worker.rs',
    code: `use tokio::sync::mpsc;
use std::time::Duration;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let (tx, mut rx) = mpsc::channel::<u64>(100);

    tokio::spawn(async move {
        for n in 1..=5 {
            tx.send(n * 42).await.unwrap();
            tokio::time::sleep(Duration::from_millis(50)).await;
        }
    });

    while let Some(res) = rx.recv().await {
        println!("⚡ [NexKit Worker] Processed batch: {}", res);
    }
    Ok(())
}`,
  },
  {
    title: 'Python FastMCP Agent',
    lang: 'python',
    fileName: 'agent/mcp_server.py',
    code: `from mcp.server.fastmcp import FastMCP
import asyncio

mcp = FastMCP("NexKit Security Orchestrator")

@mcp.tool()
async def audit_token_budget(model: str, runs: int) -> dict:
    """Calculate projected token burn and API cost across 10 top models."""
    rates = {"claude-opus-5.5": 5.0, "gemini-4-argon": 1.5, "deepseek-v4.1": 0.08}
    unit_cost = rates.get(model, 1.0)
    total_usd = (runs * 2000 * unit_cost) / 1_000_000
    return {"model": model, "runs": runs, "monthly_burn": round(total_usd, 2)}

if __name__ == "__main__":
    mcp.run()`,
  },
  {
    title: 'Postgres Recursive CTE',
    lang: 'sql',
    fileName: 'migrations/tree_nodes.sql',
    code: `WITH RECURSIVE org_hierarchy AS (
  -- Anchor member: Root accounts
  SELECT id, parent_id, name, 1 as depth, ARRAY[id] as breadcrumb
  FROM organizations
  WHERE parent_id IS NULL

  UNION ALL

  -- Recursive step: Descendants with path traversal
  SELECT o.id, o.parent_id, o.name, h.depth + 1, h.breadcrumb || o.id
  FROM organizations o
  INNER JOIN org_hierarchy h ON o.parent_id = h.id
)
SELECT * FROM org_hierarchy ORDER BY depth, name;`,
  },
];

export function CodeSnippetSnap() {
  const [code, setCode] = useState(PRESET_SNIPPETS[0].code);
  const [fileName, setFileName] = useState(PRESET_SNIPPETS[0].fileName);
  const [gradientIdx, setGradientIdx] = useState(0);
  const [windowStyle, setWindowStyle] = useState<WindowStyle>('macos');
  const [paddingSize, setPaddingSize] = useState<PaddingSize>('balanced');
  const [showWatermark, setShowWatermark] = useState(true);
  const [showLineNumbers, setShowLineNumbers] = useState(true);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedImage, setCopiedImage] = useState(false);
  const [exporting, setExporting] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);
  const activeGradient = GRADIENTS[gradientIdx];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const getPaddingClass = () => {
    switch (paddingSize) {
      case 'compact': return 'p-4 sm:p-6';
      case 'balanced': return 'p-6 sm:p-10';
      case 'generous': return 'p-10 sm:p-16';
      case 'spacious': return 'p-12 sm:p-20';
    }
  };

  const loadPreset = (preset: SnippetPreset) => {
    setCode(preset.code);
    setFileName(preset.fileName);
  };

  const generateCanvas = (): HTMLCanvasElement | null => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    // Use 2x Retina resolution
    const scale = 2;
    const baseW = 1200;
    const lines = code.split('\n');
    const lineHeight = 28;
    const baseCardH = Math.max(500, lines.length * lineHeight + 180);
    const baseH = baseCardH + (paddingSize === 'compact' ? 100 : paddingSize === 'generous' ? 220 : 160);

    canvas.width = baseW * scale;
    canvas.height = baseH * scale;
    ctx.scale(scale, scale);

    // 1. Draw Background Gradient
    const grad = ctx.createLinearGradient(0, 0, baseW, baseH);
    grad.addColorStop(0, activeGradient.hexFrom);
    grad.addColorStop(1, activeGradient.hexTo);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, baseW, baseH);

    // Subdued background noise / glow
    const radial = ctx.createRadialGradient(baseW / 2, baseH / 2, 50, baseW / 2, baseH / 2, baseW / 1.5);
    radial.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
    radial.addColorStop(1, 'rgba(0, 0, 0, 0.4)');
    ctx.fillStyle = radial;
    ctx.fillRect(0, 0, baseW, baseH);

    // 2. Compute Card bounds according to padding size
    const padOffset = paddingSize === 'compact' ? 40 : paddingSize === 'generous' ? 90 : 60;
    const cardX = padOffset;
    const cardY = padOffset;
    const cardW = baseW - padOffset * 2;
    const cardH = baseH - padOffset * 2;
    const radius = 20;

    // Card drop shadow
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.6)';
    ctx.shadowBlur = 50;
    ctx.shadowOffsetY = 24;

    ctx.fillStyle = activeGradient.cardBg;
    ctx.beginPath();
    ctx.roundRect(cardX, cardY, cardW, cardH, radius);
    ctx.fill();
    ctx.restore();

    // Card border
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(cardX, cardY, cardW, cardH, radius);
    ctx.stroke();

    // 3. Draw Header Title Bar
    const titleBarH = 48;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.beginPath();
    ctx.roundRect(cardX, cardY, cardW, titleBarH, [radius, radius, 0, 0]);
    ctx.fill();

    // Bottom subtle line for title bar
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
    ctx.beginPath();
    ctx.moveTo(cardX, cardY + titleBarH);
    ctx.lineTo(cardX + cardW, cardY + titleBarH);
    ctx.stroke();

    // Window controls based on windowStyle
    if (windowStyle === 'macos') {
      const dotY = cardY + 24;
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(cardX + 24, dotY, 6.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(cardX + 44, dotY, 6.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.arc(cardX + 64, dotY, 6.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (windowStyle === 'windows') {
      const iconY = cardY + 24;
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.5;
      // minimize
      ctx.beginPath();
      ctx.moveTo(cardX + 20, iconY);
      ctx.lineTo(cardX + 30, iconY);
      ctx.stroke();
      // square
      ctx.strokeRect(cardX + 38, iconY - 5, 10, 10);
      // close X
      ctx.beginPath();
      ctx.moveTo(cardX + 56, iconY - 5);
      ctx.lineTo(cardX + 66, iconY + 5);
      ctx.moveTo(cardX + 66, iconY - 5);
      ctx.lineTo(cardX + 56, iconY + 5);
      ctx.stroke();
    } else if (windowStyle === 'pill') {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.beginPath();
      ctx.roundRect(cardX + 20, cardY + 16, 48, 16, 8);
      ctx.fill();
    }

    // File name text in title bar
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 13px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(fileName, cardX + cardW / 2, cardY + 29);

    // 4. Draw Code lines
    ctx.textAlign = 'left';
    ctx.font = '15px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
    const startLineY = cardY + titleBarH + 34;
    const textStartX = cardX + (showLineNumbers ? 68 : 32);

    lines.forEach((line, idx) => {
      const currentY = startLineY + idx * lineHeight;
      if (currentY > cardY + cardH - 50) return; // guard overflow

      // Line numbers
      if (showLineNumbers) {
        ctx.fillStyle = 'rgba(148, 163, 184, 0.35)';
        ctx.textAlign = 'right';
        ctx.fillText(String(idx + 1), textStartX - 22, currentY);
        ctx.textAlign = 'left';
      }

      // Syntax highlighting simple heuristics
      const trimmed = line.trim();
      if (trimmed.startsWith('//') || trimmed.startsWith('#') || trimmed.startsWith('--')) {
        ctx.fillStyle = '#64748b'; // comment
      } else if (
        trimmed.startsWith('import ') ||
        trimmed.startsWith('export ') ||
        trimmed.startsWith('from ') ||
        trimmed.startsWith('const ') ||
        trimmed.startsWith('let ') ||
        trimmed.startsWith('async ') ||
        trimmed.startsWith('function ') ||
        trimmed.startsWith('return') ||
        trimmed.startsWith('fn ') ||
        trimmed.startsWith('pub ') ||
        trimmed.startsWith('def ') ||
        trimmed.startsWith('WITH ') ||
        trimmed.startsWith('SELECT ')
      ) {
        ctx.fillStyle = '#38bdf8'; // keyword cyan
      } else if (line.includes("'") || line.includes('"') || line.includes('`')) {
        ctx.fillStyle = '#a7f3d0'; // string green
      } else if (line.includes('{') || line.includes('}') || line.includes('(') || line.includes(')')) {
        ctx.fillStyle = '#f8fafc'; // primary white
      } else {
        ctx.fillStyle = '#e2e8f0';
      }

      ctx.fillText(line, textStartX, currentY);
    });

    // 5. Watermark attribution if toggled ON
    if (showWatermark) {
      const footerY = cardY + cardH - 20;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.font = '600 12px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('⚡ NexKit.dev  |  Autonomous Dev Workstation', cardX + cardW - 24, footerY);
    }

    return canvas;
  };

  const handleExportPng = () => {
    setExporting(true);
    try {
      const canvas = generateCanvas();
      if (!canvas) return;

      const pngUrl = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.href = pngUrl;
      downloadLink.download = `${fileName.replace(/[^a-zA-Z0-9_-]/g, '_')}-nexkit.png`;
      downloadLink.click();
    } catch (_) {}
    setTimeout(() => setExporting(false), 800);
  };

  const handleCopyImage = async () => {
    try {
      const canvas = generateCanvas();
      if (!canvas) return;

      canvas.toBlob(async (blob) => {
        if (!blob) return;
        try {
          const item = new ClipboardItem({ 'image/png': blob });
          await navigator.clipboard.write([item]);
          setCopiedImage(true);
          setTimeout(() => setCopiedImage(false), 2000);
        } catch (_) {
          // Fallback to PNG download
          handleExportPng();
        }
      });
    } catch (_) {}
  };

  return (
    <div className="space-y-6">
      {/* Quick Snippet Templates Bar */}
      <div className="flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-900/50 border border-white/5">
        <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5 mr-2">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          Templates:
        </span>
        {PRESET_SNIPPETS.map((preset) => (
          <button
            key={preset.title}
            onClick={() => loadPreset(preset)}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
              fileName === preset.fileName
                ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {preset.title}
          </button>
        ))}
      </div>

      {/* Main Studio Controls */}
      <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10 backdrop-blur-xl space-y-4">
        {/* Row 1: Gradients */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Palette className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-semibold text-slate-300">Backdrop Theme:</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {GRADIENTS.map((g, idx) => (
              <button
                key={g.name}
                onClick={() => setGradientIdx(idx)}
                title={g.name}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                  gradientIdx === idx
                    ? 'ring-2 ring-cyan-400 text-white bg-slate-800 shadow-md shadow-cyan-500/20'
                    : 'text-slate-400 hover:text-slate-200 bg-slate-950/40'
                }`}
              >
                <span className="w-3 h-3 rounded-full inline-block border border-white/20" style={{ background: g.bg }} />
                <span className="hidden sm:inline">{g.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Row 2: Window Controls & Padding */}
        <div className="pt-3 border-t border-white/5 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
          <div className="flex flex-wrap items-center gap-4">
            {/* Window Style */}
            <div className="flex items-center gap-2">
              <span className="text-slate-400">Chrome:</span>
              <div className="flex items-center bg-slate-950 rounded-lg p-0.5 border border-white/10">
                {(['macos', 'windows', 'pill', 'minimal'] as WindowStyle[]).map((style) => (
                  <button
                    key={style}
                    onClick={() => setWindowStyle(style)}
                    className={`px-2.5 py-1 rounded capitalize transition-all ${
                      windowStyle === style ? 'bg-cyan-500 text-black font-bold' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            {/* Padding Size */}
            <div className="flex items-center gap-2">
              <span className="text-slate-400">Padding:</span>
              <div className="flex items-center bg-slate-950 rounded-lg p-0.5 border border-white/10">
                {(['compact', 'balanced', 'generous', 'spacious'] as PaddingSize[]).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPaddingSize(p)}
                    className={`px-2 py-1 rounded capitalize transition-all ${
                      paddingSize === p ? 'bg-cyan-500 text-black font-bold' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Toggles */}
            <label className="flex items-center gap-2 cursor-pointer text-slate-300 hover:text-white">
              <input
                type="checkbox"
                checked={showLineNumbers}
                onChange={(e) => setShowLineNumbers(e.target.checked)}
                className="rounded bg-slate-800 border-slate-700 text-cyan-500 focus:ring-0"
              />
              <span>Line Numbers</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer text-slate-300 hover:text-white">
              <input
                type="checkbox"
                checked={showWatermark}
                onChange={(e) => setShowWatermark(e.target.checked)}
                className="rounded bg-slate-800 border-slate-700 text-cyan-500 focus:ring-0"
              />
              <span>NexKit Watermark</span>
            </label>
          </div>

          {/* Filename input & Actions */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <input
              type="text"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              className="px-3 py-1.5 text-xs font-mono bg-slate-950 border border-white/10 rounded-lg text-cyan-300 focus:outline-none focus:border-cyan-400 w-36"
              placeholder="filename.ext"
            />

            <button
              onClick={handleCopyCode}
              title="Copy code to clipboard"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs transition-all active:scale-95 border border-white/10"
            >
              {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedCode ? 'Copied' : 'Code'}</span>
            </button>

            <button
              onClick={handleCopyImage}
              title="Copy 4K PNG to clipboard"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs transition-all active:scale-95 border border-white/10"
            >
              {copiedImage ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Camera className="w-3.5 h-3.5" />}
              <span>{copiedImage ? 'Image Copied!' : 'Copy PNG'}</span>
            </button>

            <button
              onClick={handleExportPng}
              disabled={exporting}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black font-sans font-bold text-xs shadow-lg shadow-cyan-500/25 transition-all active:scale-95"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{exporting ? 'Rendering...' : 'Download 4K PNG'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Live Preview Canvas */}
      <div
        ref={cardRef}
        className={`rounded-3xl flex items-center justify-center transition-all duration-300 shadow-2xl overflow-x-auto ${getPaddingClass()}`}
        style={{ background: activeGradient.bg }}
      >
        <div className="w-full max-w-3xl rounded-2xl overflow-hidden bg-[#090d18]/95 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] border border-white/15 backdrop-blur-2xl">
          {/* Header Title Bar */}
          {windowStyle !== 'minimal' && (
            <div className="px-5 py-3.5 bg-white/[0.03] border-b border-white/10 flex items-center justify-between">
              {windowStyle === 'macos' && (
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block shadow-sm shadow-rose-500/30" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block shadow-sm shadow-amber-500/30" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block shadow-sm shadow-emerald-500/30" />
                </div>
              )}
              {windowStyle === 'windows' && (
                <div className="flex items-center gap-3 text-slate-500 text-xs">
                  <span>─</span>
                  <span>□</span>
                  <span>✕</span>
                </div>
              )}
              {windowStyle === 'pill' && (
                <div className="w-10 h-3 rounded-full bg-white/15" />
              )}

              <span className="text-xs font-mono text-slate-300 tracking-wide">{fileName}</span>

              <div className="w-14 text-right">
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                  ⚡ snap
                </span>
              </div>
            </div>
          )}

          {/* Interactive Code Editor Area */}
          <div className="relative flex">
            {/* Optional line number rail */}
            {showLineNumbers && (
              <div className="select-none py-5 pl-4 pr-3 text-right font-mono text-xs text-slate-600 bg-black/20 border-r border-white/5 leading-relaxed">
                {code.split('\n').map((_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>
            )}

            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full min-h-[280px] p-5 font-mono text-xs sm:text-sm bg-transparent text-slate-200 resize-y focus:outline-none leading-relaxed selection:bg-cyan-500/30"
              spellCheck={false}
              rows={Math.max(10, code.split('\n').length)}
            />
          </div>

          {/* Attribution badge on card */}
          {showWatermark && (
            <div className="px-5 py-2.5 border-t border-white/10 bg-black/40 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span className="flex items-center gap-1.5 text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                <span>Zero Server Upload  •  100% Client-Side Render</span>
              </span>
              <span className="text-cyan-400 font-semibold tracking-wide">⚡ Made with NexKit.dev</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
