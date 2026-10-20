"use client";

import React, { useState } from 'react';
import {
  Search,
  Copy,
  Check,
  ArrowRight,
  Sparkles,
  Shield,
  Code2,
  Zap,
  Terminal,
  FileText,
  Asterisk,
  LayoutGrid,
  Code,
  Image as ImageIcon,
  Camera,
} from 'lucide-react';

interface HeroProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory?: any;
  onSelectCategory: (cat: any) => void;
  onOpenTool?: (toolId: string) => void;
  onOpenCommand?: () => void;
}

const POPULAR_SEARCHES = ['json', 'jwt', 'curl', 'markdown', 'base64'];

export function Hero({
  searchQuery,
  onSearchChange,
  onSelectCategory,
  onOpenTool,
}: HeroProps) {
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(`interface User {\n  id: string;\n  name: string;\n  status: string;\n}`);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section className="relative pt-6 pb-16 overflow-hidden">
      {/* Vertical Decorative Side Text matching photo: BUILD FASTER WITH NEXKIT */}
      <div className="hidden 2xl:flex flex-col items-center gap-1 absolute left-6 top-48 text-[9px] font-mono tracking-[0.35em] text-slate-500/50 select-none uppercase">
        <span>B</span>
        <span>U</span>
        <span>I</span>
        <span>L</span>
        <span>D</span>
        <span className="my-1.5" />
        <span>F</span>
        <span>A</span>
        <span>S</span>
        <span>T</span>
        <span>E</span>
        <span>R</span>
        <span className="my-1.5" />
        <span>W</span>
        <span>I</span>
        <span>T</span>
        <span>H</span>
        <span className="my-1.5" />
        <span>N</span>
        <span>E</span>
        <span>X</span>
        <span>K</span>
        <span>I</span>
        <span>T</span>
        <div className="w-4 h-0.5 bg-slate-600/40 rounded-full mt-3" />
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ============================================================== */}
        {/* ROW 1: 3-COLUMN HERO WORKSPACE (Left Code, Center Text, Right Out) */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-14">
          
          {/* LEFT COLUMN: Live Coding IDE Window (4 cols) */}
          <div className="lg:col-span-4 min-w-0 hidden lg:block">
            <div className="h-full rounded-2xl border border-cyan-500/30 bg-[#050814]/75 backdrop-blur-2xl p-4 shadow-[0_0_35px_rgba(6,182,212,0.18)] relative overflow-hidden transition-all duration-300 hover:border-cyan-400/50 flex flex-col justify-between">
              {/* Window Header */}
              <div className="flex items-center justify-between pb-3 mb-2 border-b border-white/[0.08] text-xs font-mono">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f43f5e] inline-block shadow-[0_0_8px_rgba(244,63,94,0.6)]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b] inline-block shadow-[0_0_8px_rgba(245,158,11,0.6)]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10b981] inline-block shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                  <span className="ml-2 text-[11px] text-slate-300 font-semibold px-2 py-0.5 rounded bg-white/[0.04] border border-white/5">
                    TS app.ts
                  </span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/50 border border-emerald-500/30 text-[10px] text-emerald-300 font-mono shadow-[0_0_12px_rgba(16,185,129,0.2)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live Coding
                </div>
              </div>

              {/* Code with Line Numbers 1 to 19 matching exact photo */}
              <div className="font-mono text-[11px] leading-[1.65] text-slate-300 overflow-x-auto select-none py-1 whitespace-nowrap">
                <p><span className="text-slate-600 inline-block w-5 text-right mr-3 select-none">1</span><span className="text-cyan-400">import</span> &#123; createServer &#125; <span className="text-cyan-400">from</span> <span className="text-emerald-400">&apos;http&apos;</span>;</p>
                <p><span className="text-slate-600 inline-block w-5 text-right mr-3 select-none">2</span><span className="text-cyan-400">import</span> &#123; readFile &#125; <span className="text-cyan-400">from</span> <span className="text-emerald-400">&apos;fs/promises&apos;</span>;</p>
                <p><span className="text-slate-600 inline-block w-5 text-right mr-3 select-none">3</span><span className="text-cyan-400">import</span> path <span className="text-cyan-400">from</span> <span className="text-emerald-400">&apos;path&apos;</span>;</p>
                <p><span className="text-slate-600 inline-block w-5 text-right mr-3 select-none">4</span></p>
                <p><span className="text-slate-600 inline-block w-5 text-right mr-3 select-none">5</span><span className="text-cyan-400">const</span> server = createServer(<span className="text-cyan-400">async</span> (req, res) =&gt; &#123;</p>
                <p><span className="text-slate-600 inline-block w-5 text-right mr-3 select-none">6</span>  <span className="text-cyan-400">const</span> file = path.join(process.cwd(), <span className="text-emerald-400">&apos;public&apos;</span>);</p>
                <p><span className="text-slate-600 inline-block w-5 text-right mr-3 select-none">7</span>  <span className="text-cyan-400">try</span> &#123;</p>
                <p><span className="text-slate-600 inline-block w-5 text-right mr-3 select-none">8</span>    <span className="text-cyan-400">const</span> data = <span className="text-cyan-400">await</span> readFile(file);</p>
                <p><span className="text-slate-600 inline-block w-5 text-right mr-3 select-none">9</span>    res.writeHead(200, &#123; <span className="text-emerald-400">&apos;Content-Type&apos;</span>: <span className="text-emerald-400">&apos;text/html&apos;</span> &#125;);</p>
                <p><span className="text-slate-600 inline-block w-5 text-right mr-3 select-none">10</span>   res.end(data);</p>
                <p><span className="text-slate-600 inline-block w-5 text-right mr-3 select-none">11</span> &#125; <span className="text-cyan-400">catch</span> (error) &#123;</p>
                <p><span className="text-slate-600 inline-block w-5 text-right mr-3 select-none">12</span>   res.writeHead(404);</p>
                <p><span className="text-slate-600 inline-block w-5 text-right mr-3 select-none">13</span>   res.end(<span className="text-emerald-400">&apos;Not Found&apos;</span>);</p>
                <p><span className="text-slate-600 inline-block w-5 text-right mr-3 select-none">14</span> &#125;</p>
                <p><span className="text-slate-600 inline-block w-5 text-right mr-3 select-none">15</span>&#125;);</p>
                <p><span className="text-slate-600 inline-block w-5 text-right mr-3 select-none">16</span></p>
                <p><span className="text-slate-600 inline-block w-5 text-right mr-3 select-none">17</span>server.listen(3000, () =&gt; &#123;</p>
                <p><span className="text-slate-600 inline-block w-5 text-right mr-3 select-none">18</span>  console.log(<span className="text-emerald-400">&apos;Server running at http://localhost:3000&apos;</span>);</p>
                <p><span className="text-slate-600 inline-block w-5 text-right mr-3 select-none">19</span>&#125;);</p>
              </div>
            </div>
          </div>

          {/* CENTER COLUMN: Main Heading, Subtitle & Search (5 cols) */}
          <div className="lg:col-span-5 min-w-0 text-center flex flex-col justify-center space-y-4 px-2">
            {/* Top Badge matching photo */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-xl shadow-lg mx-auto">
              <span className="text-xs font-mono text-slate-300">Developer Tools for Modern Web</span>
            </div>

            {/* Main Title matching photo: Cyan glowing "Developer Tools." */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.12]">
              Powerful{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] via-[#38bdf8] to-[#818cf8] drop-shadow-[0_0_25px_rgba(0,240,255,0.45)]">
                Developer Tools.
              </span>
              <br />
              One Simple Workspace.
            </h1>

            {/* Subtitle */}
            <p className="text-slate-300 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
              Fast. Secure. No Signup Required.
              <br />
              Boost your productivity with our collection of free developer tools.
            </p>

            {/* Search Bar with Purple Gradient Search button matching photo */}
            <div className="pt-2 max-w-lg mx-auto w-full">
              <div className="relative flex items-center rounded-2xl border border-white/15 bg-[#050814]/75 hover:bg-[#070b18]/85 backdrop-blur-2xl shadow-2xl focus-within:border-cyan-400/70 transition-all p-1.5">
                <Search className="w-4 h-4 text-slate-400 ml-3 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search tools... (e.g. JSON to TypeScript, JWT Decoder)"
                  className="w-full bg-transparent px-3 py-2 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none"
                />
                <button
                  type="button"
                  className="px-6 py-2.5 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-[#6366f1] via-[#7c3aed] to-[#8b5cf6] shadow-[0_0_20px_rgba(139,92,246,0.5)] hover:shadow-[0_0_25px_rgba(139,92,246,0.7)] hover:scale-[1.02] active:scale-[0.98] transition-all shrink-0"
                >
                  Search
                </button>
              </div>

              {/* Popular Searches Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2 mt-3 text-xs font-mono text-slate-400">
                <span className="text-[11px]">Popular searches:</span>
                {POPULAR_SEARCHES.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => onSearchChange(tag)}
                    className="px-2.5 py-0.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border border-white/10 text-[11px] transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Two Stacked Output Windows (3 cols) */}
          <div className="lg:col-span-3 min-w-0 space-y-4 hidden lg:flex flex-col justify-between">
            {/* Box 1: Output Window */}
            <div className="rounded-2xl border border-cyan-500/25 bg-[#050814]/75 backdrop-blur-2xl p-4 shadow-[0_0_25px_rgba(6,182,212,0.15)] hover:border-cyan-400/40 transition-all">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/[0.08] text-xs font-mono">
                <div className="flex items-center gap-1.5 text-slate-300 font-semibold text-[11px]">
                  <span className="text-slate-400">Output</span>
                </div>
                <span className="flex items-center gap-1 text-[10px] text-emerald-300 bg-emerald-950/40 px-2 py-0.5 rounded-full border border-emerald-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  JSON Formatter
                </span>
              </div>
              <div className="font-mono text-[11px] text-slate-300 leading-relaxed py-1 whitespace-nowrap overflow-x-auto">
                <p className="text-slate-400">&#123;</p>
                <p className="pl-3"><span className="text-cyan-400">&quot;success&quot;</span>: <span className="text-emerald-400">true</span>,</p>
                <p className="pl-3"><span className="text-cyan-400">&quot;data&quot;</span>: &#123;</p>
                <p className="pl-6"><span className="text-cyan-400">&quot;id&quot;</span>: <span className="text-amber-300">&quot;12345&quot;</span>,</p>
                <p className="pl-6"><span className="text-cyan-400">&quot;name&quot;</span>: <span className="text-amber-300">&quot;NexKit&quot;</span>,</p>
                <p className="pl-6"><span className="text-cyan-400">&quot;status&quot;</span>: <span className="text-amber-300">&quot;active&quot;</span></p>
                <p className="pl-3">&#125;</p>
                <p className="text-slate-400">&#125;</p>
              </div>
              <div className="pt-2 mt-1 border-t border-white/5 flex items-center justify-start">
                <span className="flex items-center gap-1 text-[9px] text-cyan-300 bg-cyan-950/40 px-2 py-0.5 rounded-full border border-cyan-500/30 font-mono">
                  JSON Formatter
                </span>
              </div>
            </div>

            {/* Box 2: Converted Code Window */}
            <div className="rounded-2xl border border-purple-500/30 bg-[#050814]/75 backdrop-blur-2xl p-4 shadow-[0_0_25px_rgba(168,85,247,0.18)] hover:border-purple-400/50 transition-all">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/[0.08] text-xs font-mono">
                <span className="text-[11px] font-semibold text-slate-200">TS Converted Code</span>
                <button
                  onClick={handleCopyCode}
                  className="flex items-center gap-1 text-[10px] text-slate-300 hover:text-white px-2 py-0.5 rounded bg-white/[0.06] hover:bg-white/10 transition-colors"
                >
                  {copiedCode ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <div className="font-mono text-[11px] text-slate-200 leading-relaxed py-1 whitespace-nowrap overflow-x-auto">
                <p><span className="text-cyan-400">interface</span> <span className="text-amber-300">User</span> &#123;</p>
                <p className="pl-4">id: <span className="text-cyan-400">string</span>;</p>
                <p className="pl-4">name: <span className="text-cyan-400">string</span>;</p>
                <p className="pl-4">status: <span className="text-cyan-400">string</span>;</p>
                <p>&#125;</p>
              </div>
              <div className="pt-2 mt-2 border-t border-white/5 flex items-center justify-end">
                <span className="flex items-center gap-1 text-[10px] text-cyan-300 bg-cyan-950/50 px-2.5 py-0.5 rounded-full border border-cyan-500/30 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  JSON ➔ TypeScript
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* ============================================================== */}
        {/* ROW 2: THE 4 CATEGORY CARDS (Exact Match to Reference Photo) */}
        {/* ============================================================== */}
        <div id="categories" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {/* Card 1: AI & Automation (Sparkles icon) */}
          <div
            onClick={() => onSelectCategory('ai-schemas')}
            className="p-5 rounded-2xl border border-white/10 bg-[#060a14]/65 hover:bg-[#080d1e]/80 backdrop-blur-2xl transition-all duration-300 cursor-pointer group shadow-xl hover:border-cyan-500/40 hover:-translate-y-1"
          >
            <div className="w-10 h-10 rounded-xl bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center mb-3 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
              <Sparkles className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
              AI & Automation
            </h4>
            <p className="text-[11px] text-slate-300 mt-1 line-clamp-2">
              Smarter tools for faster workflows and automation.
            </p>
            <div className="mt-4 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>12 tools</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-cyan-400" />
            </div>
          </div>

          {/* Card 2: Privacy & Security (Shield icon) */}
          <div
            onClick={() => onSelectCategory('security-code')}
            className="p-5 rounded-2xl border border-white/10 bg-[#060a14]/65 hover:bg-[#080d1e]/80 backdrop-blur-2xl transition-all duration-300 cursor-pointer group shadow-xl hover:border-emerald-500/40 hover:-translate-y-1"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-950/60 border border-emerald-500/30 flex items-center justify-center mb-3 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
              <Shield className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
              Privacy & Security
            </h4>
            <p className="text-[11px] text-slate-300 mt-1 line-clamp-2">
              Keep your data safe and private, always.
            </p>
            <div className="mt-4 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>8 tools</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-emerald-400" />
            </div>
          </div>

          {/* Card 3: Developer Tools (Code2 icon) */}
          <div
            onClick={() => onSelectCategory('web-devops')}
            className="p-5 rounded-2xl border border-white/10 bg-[#060a14]/65 hover:bg-[#080d1e]/80 backdrop-blur-2xl transition-all duration-300 cursor-pointer group shadow-xl hover:border-indigo-500/40 hover:-translate-y-1"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-950/60 border border-indigo-500/30 flex items-center justify-center mb-3 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
              <Code2 className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors">
              Developer Tools
            </h4>
            <p className="text-[11px] text-slate-300 mt-1 line-clamp-2">
              Essential tools for modern developers.
            </p>
            <div className="mt-4 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>20 tools</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-indigo-400" />
            </div>
          </div>

          {/* Card 4: Creator Tools (Zap icon) */}
          <div
            onClick={() => onSelectCategory('css-design')}
            className="p-5 rounded-2xl border border-white/10 bg-[#060a14]/65 hover:bg-[#080d1e]/80 backdrop-blur-2xl transition-all duration-300 cursor-pointer group shadow-xl hover:border-pink-500/40 hover:-translate-y-1"
          >
            <div className="w-10 h-10 rounded-xl bg-pink-950/60 border border-pink-500/30 flex items-center justify-center mb-3 text-pink-400 shadow-[0_0_15px_rgba(244,63,94,0.2)]">
              <Zap className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-white group-hover:text-pink-300 transition-colors">
              Creator Tools
            </h4>
            <p className="text-[11px] text-slate-300 mt-1 line-clamp-2">
              Build, design and create amazing content.
            </p>
            <div className="mt-4 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>10 tools</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-pink-400" />
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* ROW 3: POPULAR TOOLS (Exact 8 Cards in 2 Rows of 4 from Photo) */}
        {/* ============================================================== */}
        <div id="tools" className="mb-10">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5">
              <span className="text-xl">🔥</span>
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">Popular Tools</h3>
                <p className="text-xs text-slate-400">Most used tools by developers around the world.</p>
              </div>
            </div>
            <a href="#all-tools" className="text-xs font-mono text-slate-400 hover:text-cyan-300 transition-colors">
              View all tools ➔
            </a>
          </div>

          {/* 8 Popular Tool Cards (4 x 2) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* 1: JSON to TypeScript */}
            <div
              onClick={() => onOpenTool?.('json-to-typescript-zod')}
              className="p-4 rounded-2xl border border-white/10 bg-[#060a14]/60 hover:bg-[#080d1e]/80 backdrop-blur-2xl transition-all duration-300 cursor-pointer group shadow-xl hover:border-cyan-500/40 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-8 h-8 rounded-lg bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center text-cyan-400 text-xs font-mono font-bold">
                    &lt;/&gt;
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-950/60 text-purple-300 border border-purple-800/40">
                    Popular
                  </span>
                </div>
                <h4 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
                  JSON to TypeScript
                </h4>
                <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                  Convert JSON to TypeScript interfaces.
                </p>
              </div>
              <div className="mt-4 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-semibold text-slate-300 group-hover:text-cyan-300">
                <span>Open Tool ➔</span>
              </div>
            </div>

            {/* 2: JWT Decoder */}
            <div
              onClick={() => onOpenTool?.('jwt-inspector')}
              className="p-4 rounded-2xl border border-white/10 bg-[#060a14]/60 hover:bg-[#080d1e]/80 backdrop-blur-2xl transition-all duration-300 cursor-pointer group shadow-xl hover:border-purple-500/40 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-8 h-8 rounded-lg bg-purple-950/60 border border-purple-500/30 flex items-center justify-center text-purple-400 text-sm font-bold">
                    ✱
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-950/60 text-purple-300 border border-purple-800/40">
                    Popular
                  </span>
                </div>
                <h4 className="text-xs font-bold text-white group-hover:text-purple-300 transition-colors">
                  JWT Decoder
                </h4>
                <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                  Decode and inspect JWT tokens.
                </p>
              </div>
              <div className="mt-4 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-semibold text-slate-300 group-hover:text-purple-300">
                <span>Open Tool ➔</span>
              </div>
            </div>

            {/* 3: Markdown Cleaner */}
            <div
              onClick={() => onOpenTool?.('markdown-cleaner')}
              className="p-4 rounded-2xl border border-white/10 bg-[#060a14]/60 hover:bg-[#080d1e]/80 backdrop-blur-2xl transition-all duration-300 cursor-pointer group shadow-xl hover:border-indigo-500/40 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-950/60 border border-indigo-500/30 flex items-center justify-center text-indigo-400 text-xs">
                    <FileText className="w-4 h-4" />
                  </div>
                </div>
                <h4 className="text-xs font-bold text-white group-hover:text-indigo-300 transition-colors">
                  Markdown Cleaner
                </h4>
                <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                  Remove unwanted elements from MD.
                </p>
              </div>
              <div className="mt-4 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-semibold text-slate-300 group-hover:text-indigo-300">
                <span>Open Tool ➔</span>
              </div>
            </div>

            {/* 4: cURL to Fetch */}
            <div
              onClick={() => onOpenTool?.('curl-to-typesafe')}
              className="p-4 rounded-2xl border border-white/10 bg-[#060a14]/60 hover:bg-[#080d1e]/80 backdrop-blur-2xl transition-all duration-300 cursor-pointer group shadow-xl hover:border-teal-500/40 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-8 h-8 rounded-lg bg-teal-950/60 border border-teal-500/30 flex items-center justify-center text-teal-400 text-xs font-mono">
                    &gt;_
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/60 text-emerald-300 border border-emerald-800/40">
                    New
                  </span>
                </div>
                <h4 className="text-xs font-bold text-white group-hover:text-teal-300 transition-colors">
                  cURL to Fetch
                </h4>
                <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                  Convert cURL commands to JavaScript.
                </p>
              </div>
              <div className="mt-4 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-semibold text-slate-300 group-hover:text-teal-300">
                <span>Open Tool ➔</span>
              </div>
            </div>

            {/* 5: Base64 Encoder/Decoder (Row 2, Card 1 matching photo) */}
            <div
              onClick={() => onOpenTool?.('base64-studio')}
              className="p-4 rounded-2xl border border-white/10 bg-[#060a14]/60 hover:bg-[#080d1e]/80 backdrop-blur-2xl transition-all duration-300 cursor-pointer group shadow-xl hover:border-amber-500/40 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-950/60 border border-amber-500/30 flex items-center justify-center text-amber-400 text-xs">
                    <LayoutGrid className="w-4 h-4" />
                  </div>
                </div>
                <h4 className="text-xs font-bold text-white group-hover:text-amber-300 transition-colors">
                  Base64 Encoder/Decoder
                </h4>
                <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                  Encode and decode Base64 data.
                </p>
              </div>
              <div className="mt-4 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-semibold text-slate-300 group-hover:text-amber-300">
                <span>Open Tool ➔</span>
              </div>
            </div>

            {/* 6: Regex Tester (Row 2, Card 2 matching photo) */}
            <div
              onClick={() => onOpenTool?.('regex-tester')}
              className="p-4 rounded-2xl border border-white/10 bg-[#060a14]/60 hover:bg-[#080d1e]/80 backdrop-blur-2xl transition-all duration-300 cursor-pointer group shadow-xl hover:border-purple-500/40 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-8 h-8 rounded-lg bg-purple-950/60 border border-purple-500/30 flex items-center justify-center text-purple-400 text-xs">
                    <Code className="w-4 h-4" />
                  </div>
                </div>
                <h4 className="text-xs font-bold text-white group-hover:text-purple-300 transition-colors">
                  Regex Tester
                </h4>
                <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                  Test and debug regular expressions.
                </p>
              </div>
              <div className="mt-4 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-semibold text-slate-300 group-hover:text-purple-300">
                <span>Open Tool ➔</span>
              </div>
            </div>

            {/* 7: Image Compressor (Row 2, Card 3 matching photo) */}
            <div
              onClick={() => onOpenTool?.('image-compressor')}
              className="p-4 rounded-2xl border border-white/10 bg-[#060a14]/60 hover:bg-[#080d1e]/80 backdrop-blur-2xl transition-all duration-300 cursor-pointer group shadow-xl hover:border-emerald-500/40 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-950/60 border border-emerald-500/30 flex items-center justify-center text-emerald-400 text-xs">
                    <ImageIcon className="w-4 h-4" />
                  </div>
                </div>
                <h4 className="text-xs font-bold text-white group-hover:text-emerald-300 transition-colors">
                  Image Compressor
                </h4>
                <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                  Compress images without losing quality.
                </p>
              </div>
              <div className="mt-4 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-semibold text-slate-300 group-hover:text-emerald-300">
                <span>Open Tool ➔</span>
              </div>
            </div>

            {/* 8: Code Snippet Card (Row 2, Card 4 matching photo) */}
            <div
              onClick={() => onOpenTool?.('code-beautifier-snap')}
              className="p-4 rounded-2xl border border-white/10 bg-[#060a14]/60 hover:bg-[#080d1e]/80 backdrop-blur-2xl transition-all duration-300 cursor-pointer group shadow-xl hover:border-pink-500/40 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-8 h-8 rounded-lg bg-pink-950/60 border border-pink-500/30 flex items-center justify-center text-pink-400 text-xs">
                    <Camera className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950/60 text-cyan-300 border border-cyan-800/40">
                    New
                  </span>
                </div>
                <h4 className="text-xs font-bold text-white group-hover:text-pink-300 transition-colors">
                  Code Snippet Card
                </h4>
                <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                  Create beautiful code image cards.
                </p>
              </div>
              <div className="mt-4 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-semibold text-slate-300 group-hover:text-pink-300">
                <span>Open Tool ➔</span>
              </div>
            </div>
          </div>
        </div>

        {/* Operational Status Pill (Exact match to bottom right of reference) */}
        <div className="flex justify-end pt-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#050814]/75 border border-white/10 text-[11px] font-mono text-slate-300 backdrop-blur-md shadow-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
            <span className="text-white font-medium">All systems operational</span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-400">Fast • Secure • Reliable</span>
          </div>
        </div>

      </div>
    </section>
  );
}
