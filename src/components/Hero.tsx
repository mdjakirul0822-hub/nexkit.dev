"use client";

import React, { useState } from 'react';
import { Search, Sparkles, Copy, Check, ArrowRight, Brain, Shield, Code, Zap } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

interface HeroProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: string;
  onSelectCategory: (cat: any) => void;
  onOpenCommand: () => void;
}

const QUICK_TAGS = ['json', 'jwt', 'curl', 'markdown', 'base64'];

export function Hero({
  searchQuery,
  onSearchChange,
  onSelectCategory,
}: HeroProps) {
  const { theme } = useTheme();
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyConverted = () => {
    navigator.clipboard.writeText(`interface User {\n  id: string;\n  name: string;\n  status: string;\n}`);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section className="relative pt-12 pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Centered Header */}
        <div className="text-center space-y-5 max-w-4xl mx-auto mb-12">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-xl shadow-lg">
            <span className="w-2 h-2 rounded-full theme-accent-bg animate-pulse" />
            <span className="text-xs font-mono theme-accent-text">Developer Tools for Modern Web</span>
          </div>

          {/* Main Title matching reference */}
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.1] drop-shadow-md">
            Powerful <span className="theme-accent-text">Developer Tools.</span>
            <br />
            One Simple Workspace.
          </h1>

          {/* Subtitle */}
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-sans">
            Fast. Secure. No Signup Required.
            <br />
            Boost your productivity with our collection of free developer tools.
          </p>

          {/* Search Bar matching reference image */}
          <div className="max-w-2xl mx-auto pt-2">
            <div className="relative flex items-center rounded-2xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.06] backdrop-blur-2xl shadow-2xl focus-within:theme-accent-border transition-all p-1.5">
              <Search className="w-5 h-5 text-slate-400 ml-3 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search tools... (e.g. JSON to TypeScript, JWT Decoder)"
                className="w-full bg-transparent px-3 py-2.5 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none"
              />
              <button
                type="button"
                className="px-5 py-2.5 rounded-xl font-bold text-xs theme-btn-gradient text-white shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] shrink-0"
              >
                Search
              </button>
            </div>

            {/* Quick search pills matching reference */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs font-mono text-slate-400">
              <span>Popular searches:</span>
              {QUICK_TAGS.map((tag) => (
                <button
                  key={tag}
                  onClick={() => onSearchChange(tag)}
                  className="px-2.5 py-0.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border border-white/10 transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Hero Interactive Dual-Window Workspace (Left: Live Code, Right: Converted Output) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 my-8 items-stretch">
          {/* Left: Live Coding Terminal */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-2xl p-5 shadow-2xl relative overflow-hidden flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                  <span className="ml-2 text-slate-300 font-semibold">app.ts</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.05] theme-accent-text border theme-accent-border text-[10px]">
                    <span className="w-1.5 h-1.5 rounded-full theme-accent-bg animate-pulse" />
                    Live Coding
                  </span>
                </div>
              </div>

              {/* Code lines with line numbers */}
              <div className="font-mono text-xs text-slate-300 space-y-1.5 overflow-x-auto leading-relaxed py-2">
                <p><span className="text-slate-600 mr-3 select-none">1</span><span className="theme-accent-text">import</span> &#123; createServer &#125; <span className="theme-accent-text">from</span> <span className="text-emerald-300">&apos;http&apos;</span>;</p>
                <p><span className="text-slate-600 mr-3 select-none">2</span><span className="theme-accent-text">import</span> &#123; readFile &#125; <span className="theme-accent-text">from</span> <span className="text-emerald-300">&apos;fs/promises&apos;</span>;</p>
                <p><span className="text-slate-600 mr-3 select-none">3</span><span className="theme-accent-text">import</span> path <span className="theme-accent-text">from</span> <span className="text-emerald-300">&apos;path&apos;</span>;</p>
                <p><span className="text-slate-600 mr-3 select-none">4</span></p>
                <p><span className="text-slate-600 mr-3 select-none">5</span><span className="theme-accent-text">const</span> server = createServer(<span className="theme-accent-text">async</span> (req, res) =&gt; &#123;</p>
                <p><span className="text-slate-600 mr-3 select-none">6</span>  <span className="theme-accent-text">const</span> file = path.join(process.cwd(), <span className="text-emerald-300">&apos;public&apos;</span>);</p>
                <p><span className="text-slate-600 mr-3 select-none">7</span>  <span className="theme-accent-text">try</span> &#123;</p>
                <p><span className="text-slate-600 mr-3 select-none">8</span>    <span className="theme-accent-text">const</span> data = <span className="theme-accent-text">await</span> readFile(file);</p>
                <p><span className="text-slate-600 mr-3 select-none">9</span>    res.writeHead(200, &#123; <span className="text-emerald-300">&apos;Content-Type&apos;</span>: <span className="text-emerald-300">&apos;text/html&apos;</span> &#125;);</p>
                <p><span className="text-slate-600 mr-3 select-none">10</span>   res.end(data);</p>
                <p><span className="text-slate-600 mr-3 select-none">11</span> &#125; <span className="theme-accent-text">catch</span> (err) &#123;</p>
                <p><span className="text-slate-600 mr-3 select-none">12</span>   res.writeHead(404);</p>
                <p><span className="text-slate-600 mr-3 select-none">13</span>   res.end(<span className="text-emerald-300">&apos;Not Found&apos;</span>);</p>
                <p><span className="text-slate-600 mr-3 select-none">14</span> &#125;</p>
                <p><span className="text-slate-600 mr-3 select-none">15</span>&#125;);</p>
              </div>
            </div>

            <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-500">
              <span>server.listen(3000)</span>
              <span className="text-emerald-400">● Server running at http://localhost:3000</span>
            </div>
          </div>

          {/* Right: Output Window (JSON Formatter ➔ Converted TypeScript) */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-2xl p-5 shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-xs font-mono">
                <span className="text-slate-300 font-semibold">Output Preview</span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/[0.05] theme-accent-text border theme-accent-border text-[10px]">
                  JSON Formatter
                </span>
              </div>

              {/* JSON preview */}
              <div className="p-3.5 rounded-2xl bg-black/40 border border-white/5 font-mono text-xs text-slate-300 mb-4 leading-relaxed">
                <p className="text-slate-400">&#123;</p>
                <p className="pl-4"><span className="theme-accent-text">&quot;success&quot;</span>: <span className="text-emerald-400">true</span>,</p>
                <p className="pl-4"><span className="theme-accent-text">&quot;data&quot;</span>: &#123;</p>
                <p className="pl-8"><span className="theme-accent-text">&quot;id&quot;</span>: <span className="text-amber-300">&quot;12345&quot;</span>,</p>
                <p className="pl-8"><span className="theme-accent-text">&quot;name&quot;</span>: <span className="text-amber-300">&quot;NexKit&quot;</span>,</p>
                <p className="pl-8"><span className="theme-accent-text">&quot;status&quot;</span>: <span className="text-amber-300">&quot;active&quot;</span></p>
                <p className="pl-4">&#125;</p>
                <p className="text-slate-400">&#125;</p>
              </div>

              {/* Converted TypeScript Interface Box */}
              <div className="p-3.5 rounded-2xl bg-black/50 border border-white/10 font-mono text-xs relative">
                <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-white/5">
                  <span className="text-[11px] font-semibold text-slate-200">Converted Code</span>
                  <button
                    onClick={handleCopyConverted}
                    className="flex items-center gap-1 text-[11px] theme-accent-text hover:text-white transition-colors"
                  >
                    {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <div className="text-slate-200 leading-relaxed">
                  <p><span className="theme-accent-text">interface</span> <span className="text-amber-300">User</span> &#123;</p>
                  <p className="pl-4">id: <span className="theme-accent-text">string</span>;</p>
                  <p className="pl-4">name: <span className="theme-accent-text">string</span>;</p>
                  <p className="pl-4">status: <span className="theme-accent-text">string</span>;</p>
                  <p>&#125;</p>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full theme-accent-bg" />
                JSON ➔ TypeScript
              </span>
              <a href="/tools/json-to-typescript-zod" className="theme-accent-text hover:underline">
                Open Full Tool ➔
              </a>
            </div>
          </div>
        </div>

        {/* 4 Category Cards matching reference */}
        <div id="categories" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          <div
            onClick={() => onSelectCategory('ai-schemas')}
            className="p-5 rounded-3xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] backdrop-blur-2xl transition-all duration-300 cursor-pointer group shadow-xl hover:theme-accent-border"
          >
            <div className="w-10 h-10 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center mb-3 theme-accent-text">
              <Brain className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-white group-hover:theme-accent-text transition-colors">
              AI & Automation
            </h4>
            <p className="text-[11px] text-slate-300 mt-1 line-clamp-2">
              Smarter tools for faster workflows and automation.
            </p>
            <div className="mt-4 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>12 tools</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          <div
            onClick={() => onSelectCategory('security-code')}
            className="p-5 rounded-3xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] backdrop-blur-2xl transition-all duration-300 cursor-pointer group shadow-xl hover:theme-accent-border"
          >
            <div className="w-10 h-10 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center mb-3 text-emerald-400">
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
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          <div
            onClick={() => onSelectCategory('web-devops')}
            className="p-5 rounded-3xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] backdrop-blur-2xl transition-all duration-300 cursor-pointer group shadow-xl hover:theme-accent-border"
          >
            <div className="w-10 h-10 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center mb-3 text-indigo-400">
              <Code className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors">
              Developer Tools
            </h4>
            <p className="text-[11px] text-slate-300 mt-1 line-clamp-2">
              Essential tools for modern developers.
            </p>
            <div className="mt-4 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>20 tools</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          <div
            onClick={() => onSelectCategory('css-design')}
            className="p-5 rounded-3xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] backdrop-blur-2xl transition-all duration-300 cursor-pointer group shadow-xl hover:theme-accent-border"
          >
            <div className="w-10 h-10 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center mb-3 text-purple-400">
              <Zap className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
              Creator Tools
            </h4>
            <p className="text-[11px] text-slate-300 mt-1 line-clamp-2">
              Build, design and create amazing content.
            </p>
            <div className="mt-4 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>10 tools</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>

        {/* Operational Status Pill matching bottom right in reference */}
        <div className="flex justify-end mt-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono text-slate-400 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-slate-200">All systems operational</span>
            <span className="text-slate-600">•</span>
            <span>Fast • Secure • Reliable</span>
          </div>
        </div>

      </div>
    </section>
  );
}
