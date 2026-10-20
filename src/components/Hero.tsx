"use client";

import React from 'react';
import {
  Search,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Video,
  BarChart3,
  Code2,
  Terminal,
  Cpu,
  Calculator,
  FileText,
  ChevronRight,
  Flame,
} from 'lucide-react';

interface HeroProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory?: any;
  onSelectCategory: (cat: any) => void;
  onOpenTool?: (toolId: string) => void;
  onOpenCommand?: () => void;
}

const POPULAR_TAGS = ['Top 10 AI', 'AI Arena', 'JSON', 'JWT', 'cURL', 'Markdown', 'UUID'];

export function Hero({
  searchQuery,
  onSearchChange,
  onSelectCategory,
  onOpenTool,
}: HeroProps) {
  return (
    <div className="relative pt-6 pb-12 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ============================================================== */}
        {/* ROW 1: HERO SECTION (Left Text & Search, Right 3D Visual Cards) */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-20 pt-4">
          
          {/* Left Column: Heading, Subtitle, Search, Tags (6 cols) */}
          <div className="lg:col-span-6 space-y-6 text-left">
            {/* Title matching exact photo */}
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black tracking-tight leading-[1.12] text-white">
              Supercharge Your
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] via-[#38bdf8] to-[#a855f7] drop-shadow-[0_0_30px_rgba(0,240,255,0.4)]">
                Development Workflow
              </span>
            </h1>

            {/* Subtitle matching exact photo */}
            <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed">
              12+ powerful developer tools in one place. Convert, validate, secure, and optimize your code, data and AI workflows — faster.
            </p>

            {/* Search Box matching exact photo with purple arrow button inside */}
            <div className="pt-2 max-w-lg">
              <div className="relative flex items-center rounded-2xl crystal-input p-1.5 shadow-[0_12px_35px_rgba(0,0,0,0.5)] focus-within:border-cyan-400/80 transition-all">
                <Search className="w-4 h-4 text-slate-400 ml-3 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder='Try "json to typescript" or "jwt decoder"'
                  className="w-full bg-transparent px-3 py-2 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none font-sans"
                />
                <button
                  type="button"
                  onClick={() => onOpenTool?.('json-to-typescript-zod')}
                  className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-[0_0_15px_rgba(99,102,241,0.5)] hover:scale-105 active:scale-95 transition-all shrink-0 cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Popular Tags matching photo: Popular: [JSON] [JWT] [cURL] [Markdown] [UUID] */}
              <div className="flex flex-wrap items-center gap-2 mt-4 text-xs font-mono text-slate-400">
                <span className="text-[11px] text-slate-400 font-sans">Popular:</span>
                {POPULAR_TAGS.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => onSearchChange(tag.toLowerCase())}
                    className="px-3 py-1 rounded-full crystal-card text-slate-300 hover:text-white hover:border-cyan-400/40 text-[11px] font-sans transition-all shadow-sm cursor-pointer"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: 3D Holographic Floating Code Window & Glass Cards */}
          <div className="lg:col-span-6 relative hidden md:flex items-center justify-center min-h-[440px] select-none">
            
            {/* Playful Hand-Drawn Annotation Text & Curving Arrow pointing to cards */}
            <div className="absolute top-2 right-4 z-30 hidden sm:flex flex-col items-end pointer-events-none">
              <span className="text-xs text-slate-300 italic font-mono tracking-wide leading-tight text-right">
                Simple tools.
                <br />
                Big productivity.
              </span>
              <svg className="w-12 h-10 text-slate-400 mt-1 mr-2" viewBox="0 0 60 45" fill="none">
                <path
                  d="M52 4 C38 12, 14 18, 12 36"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M6 28 L11 38 L19 32"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Glowing Neon Cyber Circuit Traces Connecting Elements (as in photo) */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none z-0"
              viewBox="0 0 500 360"
              fill="none"
            >
              <defs>
                <linearGradient id="neonCyan" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.3" />
                </linearGradient>
                <filter id="cyanGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Wire from chevron node to central window */}
              <path
                d="M 60 180 C 100 180, 110 110, 150 110"
                stroke="url(#neonCyan)"
                strokeWidth="1.8"
                filter="url(#cyanGlow)"
              />
              <circle cx="60" cy="180" r="3.5" fill="#00f0ff" filter="url(#cyanGlow)" />

              {/* Wire looping around editor to top-right JWT */}
              <path
                d="M 190 60 C 260 40, 360 45, 410 95"
                stroke="url(#neonCyan)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                opacity="0.6"
              />

              {/* Wire looping down to bottom-right JWT */}
              <path
                d="M 370 230 C 390 250, 380 270, 420 280"
                stroke="url(#neonCyan)"
                strokeWidth="1.8"
                filter="url(#cyanGlow)"
              />
              <circle cx="420" cy="280" r="3" fill="#00f0ff" />
            </svg>

            {/* 3D Floating Chevron Node (Left of Editor) */}
            <div className="absolute top-[48%] left-4 z-20 w-11 h-11 rounded-2xl crystal-glass flex items-center justify-center shadow-[0_0_20px_rgba(0,240,255,0.4)] border border-cyan-400/40">
              <ChevronRight className="w-5 h-5 text-cyan-400" />
            </div>

            {/* Central Dark 3D Code Editor Perspective Card */}
            <div className="w-[390px] h-[285px] rounded-3xl crystal-glass p-5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] border border-cyan-500/30 relative z-10 transform -rotate-1 hover:rotate-0 transition-all duration-500 bg-[#060a14]/85">
              <div className="flex items-center gap-1.5 pb-3 border-b border-white/10">
                <span className="w-2.5 h-2.5 rounded-full bg-[#f43f5e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]" />
                <span className="ml-2 text-[10px] font-mono text-slate-400">nexkit.app.ts</span>
              </div>
              
              <div className="pt-3 font-mono text-[11px] leading-relaxed text-slate-300 space-y-1 text-left">
                <p>
                  <span className="text-cyan-400">const</span>{' '}
                  <span className="text-blue-300 font-semibold">app</span>{' '}
                  <span className="text-slate-400">=</span>{' '}
                  <span className="text-purple-400">new NexKit</span>();
                </p>
                <p>
                  <span className="text-cyan-400">await</span> app.transform(&#123;
                </p>
                <p className="pl-4">
                  <span className="text-slate-300">input:</span>{' '}
                  <span className="text-emerald-400">&quot;raw_payload&quot;</span>,
                </p>
                <p className="pl-4">
                  <span className="text-slate-300">target:</span>{' '}
                  <span className="text-amber-400">&quot;typescript&quot;</span>,
                </p>
                <p className="pl-4">
                  <span className="text-slate-300">validate:</span>{' '}
                  <span className="text-purple-300">true</span>
                </p>
                <p>&#125;);</p>
                <p className="text-emerald-400 pt-1">// Output compiled in 0.2ms</p>
              </div>

              {/* Faint code indentation guides */}
              <div className="absolute right-5 bottom-4 text-[10px] font-mono text-cyan-400/50">
                100% Client-Side
              </div>
            </div>

            {/* 3D Floating JSON Card (Top Left Corner of Editor) */}
            <div className="absolute top-4 left-16 z-20 p-3 rounded-2xl bg-gradient-to-br from-blue-600/40 to-indigo-800/50 backdrop-blur-2xl border border-blue-400/50 shadow-[0_15px_35px_rgba(59,130,246,0.5)] animate-bounce duration-[4000ms]">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white text-base font-mono font-bold shadow-md">
                  &#123;&#125;
                </div>
                <span className="text-[10px] font-mono font-bold text-white mt-1.5 uppercase tracking-wider">
                  JSON
                </span>
              </div>
            </div>

            {/* 3D Floating JWT Shield Card (Top Right of Editor) */}
            <div className="absolute top-20 right-6 z-20 p-3 rounded-2xl bg-gradient-to-br from-cyan-500/30 to-blue-600/40 backdrop-blur-2xl border border-cyan-400/50 shadow-[0_15px_35px_rgba(6,182,212,0.45)]">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-md">
                  <ShieldCheck className="w-5 h-5 text-white" />
                </div>
                <span className="text-[10px] font-mono font-bold text-cyan-200 mt-1.5 uppercase tracking-wider">
                  JWT
                </span>
              </div>
            </div>

            {/* 3D Floating JWT Shield Card (Bottom Right of Editor) */}
            <div className="absolute bottom-6 right-16 z-20 p-3 rounded-2xl bg-gradient-to-br from-cyan-600/30 to-indigo-700/40 backdrop-blur-2xl border border-cyan-400/50 shadow-[0_15px_35px_rgba(6,182,212,0.45)]">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-xl bg-cyan-600 flex items-center justify-center text-white shadow-md">
                  <ShieldCheck className="w-5 h-5 text-white" />
                </div>
                <span className="text-[10px] font-mono font-bold text-white mt-1.5 uppercase tracking-wider">
                  JWT
                </span>
              </div>
            </div>

          </div>

        </div>

        {/* ============================================================== */}
        {/* ROW 2: POPULAR CATEGORIES (Exact 4 Cards from Image)           */}
        {/* ============================================================== */}
        <div id="categories" className="mb-20">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Popular Categories
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                Explore tools by category and find what you need.
              </p>
            </div>
            <a href="#featured-tools" className="text-xs font-semibold text-blue-400 hover:text-cyan-300 transition-colors flex items-center gap-1">
              View All <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* 1: AI & Automation */}
            <div
              onClick={() => onSelectCategory('ai-schemas')}
              className="p-6 rounded-3xl crystal-card hover:border-cyan-500/50 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center mb-4 text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.25)] group-hover:scale-105 transition-transform">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                  AI & Automation
                </h3>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                  AI tools, automation helpers, & cost calculators.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="text-cyan-400 font-semibold">3+ tools</span>
                <span className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 group-hover:bg-cyan-500 group-hover:text-black transition-all">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            {/* 2: Privacy & Security */}
            <div
              onClick={() => onSelectCategory('security-code')}
              className="p-6 rounded-3xl crystal-card hover:border-emerald-500/50 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-950/60 border border-emerald-500/30 flex items-center justify-center mb-4 text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.25)] group-hover:scale-105 transition-transform">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors">
                  Privacy & Security
                </h3>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                  Protect your data, redact info, & stay secure.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="text-emerald-400 font-semibold">3+ tools</span>
                <span className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 group-hover:bg-emerald-500 group-hover:text-black transition-all">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            {/* 3: Creator Economy */}
            <div
              onClick={() => onSelectCategory('css-design')}
              className="p-6 rounded-3xl crystal-card hover:border-purple-500/50 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-purple-950/60 border border-purple-500/30 flex items-center justify-center mb-4 text-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.25)] group-hover:scale-105 transition-transform">
                  <Video className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-purple-300 transition-colors">
                  Creator Economy
                </h3>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                  Tools for creators, marketers & influencers.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="text-purple-400 font-semibold">3+ tools</span>
                <span className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 group-hover:bg-purple-500 group-hover:text-black transition-all">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            {/* 4: Business & Web3 */}
            <div
              onClick={() => onSelectCategory('web-devops')}
              className="p-6 rounded-3xl crystal-card hover:border-amber-500/50 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-950/60 border border-amber-500/30 flex items-center justify-center mb-4 text-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.25)] group-hover:scale-105 transition-transform">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors">
                  Business & Web3
                </h3>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                  Finance, contracts, crypto & business utilities.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="text-amber-400 font-semibold">3+ tools</span>
                <span className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 group-hover:bg-amber-500 group-hover:text-black transition-all">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* ROW 3: FEATURED TOOLS (Exact 8 Cards in 4x2 Grid from Photo)   */}
        {/* ============================================================== */}
        <div id="featured-tools" className="mb-24">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2.5">
              <span className="text-xl">🔥</span>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Featured Tools
                </h2>
                <p className="text-xs text-slate-400">Most popular tools this week</p>
              </div>
            </div>
            <a href="#featured-tools" className="text-xs font-semibold text-blue-400 hover:text-cyan-300 transition-colors flex items-center gap-1">
              View All Tools <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* 1: JSON -> TypeScript & Zod */}
            <div
              onClick={() => onOpenTool?.('json-to-typescript-zod')}
              className="p-5 rounded-3xl crystal-card hover:border-cyan-500/50 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-2xl bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center mb-3 text-cyan-400">
                  <Code2 className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                  JSON ➔ TypeScript & Zod
                </h4>
                <p className="text-xs text-slate-300 mt-1.5 line-clamp-2">
                  Convert JSON to TypeScript interfaces and Zod validation schemas.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-cyan-950/60 text-cyan-300 border border-cyan-800/40">
                  Developer
                </span>
                <span className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 group-hover:bg-cyan-500 group-hover:text-black transition-all">
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>

            {/* 2: cURL -> Fetch/Axios */}
            <div
              onClick={() => onOpenTool?.('curl-to-typesafe')}
              className="p-5 rounded-3xl crystal-card hover:border-teal-500/50 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-2xl bg-teal-950/60 border border-teal-500/30 flex items-center justify-center mb-3 text-teal-400">
                  <Terminal className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-white group-hover:text-teal-300 transition-colors">
                  cURL ➔ Fetch/Axios
                </h4>
                <p className="text-xs text-slate-300 mt-1.5 line-clamp-2">
                  Convert browser network cURL commands into clean, typed Fetch, Axios or Python.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-teal-950/60 text-teal-300 border border-teal-800/40">
                  Developer
                </span>
                <span className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 group-hover:bg-teal-500 group-hover:text-black transition-all">
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>

            {/* 3: AI Token & Agent Cost Simulator */}
            <div
              onClick={() => onOpenTool?.('ai-agent-cost-planner')}
              className="p-5 rounded-3xl crystal-card hover:border-blue-500/50 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-2xl bg-blue-950/60 border border-blue-500/30 flex items-center justify-center mb-3 text-blue-400">
                  <Cpu className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors">
                  AI Token & Agent Cost Simulator
                </h4>
                <p className="text-xs text-slate-300 mt-1.5 line-clamp-2">
                  Estimate API costs for Claude Opus 5.5, Gemini 4 Argon, GPT-6 Astra, DeepSeek V4.1 &amp; more.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-blue-950/60 text-blue-300 border border-blue-800/40">
                  AI
                </span>
                <span className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 group-hover:bg-blue-500 group-hover:text-black transition-all">
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>

            {/* 4: PII Auto-Redactor */}
            <div
              onClick={() => onOpenTool?.('pii-redactor')}
              className="p-5 rounded-3xl crystal-card hover:border-emerald-500/50 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-2xl bg-emerald-950/60 border border-emerald-500/30 flex items-center justify-center mb-3 text-emerald-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
                  PII Auto-Redactor
                </h4>
                <p className="text-xs text-slate-300 mt-1.5 line-clamp-2">
                  Remove sensitive data before using AI tools.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-950/60 text-emerald-300 border border-emerald-800/40">
                  Privacy
                </span>
                <span className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 group-hover:bg-emerald-500 group-hover:text-black transition-all">
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>

            {/* 5: Short-Form Script Timer (Row 2) */}
            <div
              onClick={() => onOpenTool?.('teleprompter')}
              className="p-5 rounded-3xl crystal-card hover:border-purple-500/50 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-2xl bg-purple-950/60 border border-purple-500/30 flex items-center justify-center mb-3 text-purple-400">
                  <Video className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
                  Short-Form Script Timer
                </h4>
                <p className="text-xs text-slate-300 mt-1.5 line-clamp-2">
                  Calculate duration & use teleprompter for videos.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-purple-950/60 text-purple-300 border border-purple-800/40">
                  Creator
                </span>
                <span className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 group-hover:bg-purple-500 group-hover:text-black transition-all">
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>

            {/* 6: SaaS vs Self-Hosted Calculator */}
            <div
              onClick={() => onOpenTool?.('saas-cost-calculator')}
              className="p-5 rounded-3xl crystal-card hover:border-amber-500/50 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-2xl bg-amber-950/60 border border-amber-500/30 flex items-center justify-center mb-3 text-amber-400">
                  <Calculator className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors">
                  SaaS vs Self-Hosted Calculator
                </h4>
                <p className="text-xs text-slate-300 mt-1.5 line-clamp-2">
                  Compare cloud vs self-hosted costs and find savings.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-amber-950/60 text-amber-300 border border-amber-800/40">
                  Business
                </span>
                <span className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 group-hover:bg-amber-500 group-hover:text-black transition-all">
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>

            {/* 7: Freelance Contract & Invoice */}
            <div
              onClick={() => onOpenTool?.('contract-invoice')}
              className="p-5 rounded-3xl crystal-card hover:border-blue-500/50 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-2xl bg-blue-950/60 border border-blue-500/30 flex items-center justify-center mb-3 text-blue-400">
                  <FileText className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors">
                  Freelance Contract & Invoice
                </h4>
                <p className="text-xs text-slate-300 mt-1.5 line-clamp-2">
                  Generate professional contracts & invoices in seconds.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-blue-950/60 text-blue-300 border border-blue-800/40">
                  Business
                </span>
                <span className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 group-hover:bg-blue-500 group-hover:text-black transition-all">
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>

            {/* 8: Crypto DCA & Tax Estimator with Bitcoin ₿ Icon */}
            <div
              onClick={() => onOpenTool?.('crypto-dca-estimator')}
              className="p-5 rounded-3xl crystal-card hover:border-orange-500/50 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-2xl bg-orange-950/60 border border-orange-500/30 flex items-center justify-center mb-3 text-orange-400 font-bold text-lg font-mono">
                  ₿
                </div>
                <h4 className="text-sm font-bold text-white group-hover:text-orange-300 transition-colors">
                  Crypto DCA & Tax Estimator
                </h4>
                <p className="text-xs text-slate-300 mt-1.5 line-clamp-2">
                  Track portfolio, calculate profit/loss & estimate taxes.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-orange-950/60 text-orange-300 border border-orange-800/40">
                  Finance
                </span>
                <span className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 group-hover:bg-orange-500 group-hover:text-black transition-all">
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
