"use client";

import React, { useState, useEffect } from 'react';
import { Bot, TrendingUp, Sparkles, Copy, Check, RefreshCw, Cpu, Layers, DollarSign, ArrowRight, Award, Zap, Shield, Search, ExternalLink, Share2 } from 'lucide-react';

interface ModelPricing {
  id: string;
  name: string;
  provider: string;
  providerUrl?: string;
  inputPerM: number;
  cachedInputPerM: number;
  outputPerM: number;
  badge?: string;
  contextWindow: string;
  isTop10: boolean;
  top10Rank: number;
  specialty: string;
}

// Exactly the user's World Top 10 Ranked AI Models
const TOP_10_MODELS: ModelPricing[] = [
  {
    id: 'claude-opus-5-5',
    name: 'Claude Opus 5.5',
    provider: 'Anthropic',
    providerUrl: 'https://www.anthropic.com/',
    inputPerM: 5.00,
    cachedInputPerM: 0.50,
    outputPerM: 25.00,
    badge: 'Rank #1 Global Frontier',
    contextWindow: '500K',
    isTop10: true,
    top10Rank: 1,
    specialty: 'Absolute peak intelligence, complex reasoning, and industry-leading coding architecture.',
  },
  {
    id: 'gemini-4-argon',
    name: 'Gemini 4 Argon',
    provider: 'Google DeepMind',
    providerUrl: 'https://deepmind.google/',
    inputPerM: 1.50,
    cachedInputPerM: 0.375,
    outputPerM: 6.00,
    badge: 'Rank #2 Enterprise Native',
    contextWindow: '5M',
    isTop10: true,
    top10Rank: 2,
    specialty: 'Massive multi-modal analysis and deep integration with native enterprise data pipelines.',
  },
  {
    id: 'claude-fable-5-1',
    name: 'Claude Fable 5.1',
    provider: 'Anthropic',
    providerUrl: 'https://www.anthropic.com/',
    inputPerM: 3.50,
    cachedInputPerM: 0.35,
    outputPerM: 17.50,
    badge: 'Rank #3 Mythos Agentic',
    contextWindow: '300K',
    isTop10: true,
    top10Rank: 3,
    specialty: 'Highly creative and nuanced "mythos-class" agentic reasoning workflows.',
  },
  {
    id: 'gpt-6-astra',
    name: 'GPT-6 Astra',
    provider: 'OpenAI',
    providerUrl: 'https://openai.com/',
    inputPerM: 4.00,
    cachedInputPerM: 1.00,
    outputPerM: 18.00,
    badge: 'Rank #4 Scientific Frontier',
    contextWindow: '256K',
    isTop10: true,
    top10Rank: 4,
    specialty: 'Frontier agent execution, structural mathematics, and advanced scientific reasoning.',
  },
  {
    id: 'claude-sonnet-5-5',
    name: 'Claude Sonnet 5.5',
    provider: 'Anthropic',
    providerUrl: 'https://www.anthropic.com/',
    inputPerM: 2.50,
    cachedInputPerM: 0.25,
    outputPerM: 12.50,
    badge: 'Rank #5 Speed & Intellect',
    contextWindow: '300K',
    isTop10: true,
    top10Rank: 5,
    specialty: 'Best-in-class blend of ultra-fast output speeds paired with near-frontier intelligence.',
  },
  {
    id: 'muse-wonder',
    name: 'Muse Wonder',
    provider: 'SpaceXAI / Independent',
    inputPerM: 1.20,
    cachedInputPerM: 0.30,
    outputPerM: 4.80,
    badge: 'Rank #6 Spatial Multi-Modal',
    contextWindow: '1M',
    isTop10: true,
    top10Rank: 6,
    specialty: 'Exceptional spatial understanding and compositional multi-modality processing.',
  },
  {
    id: 'gpt-6-1-sol',
    name: 'GPT-6.1 Sol',
    provider: 'OpenAI',
    providerUrl: 'https://openai.com/',
    inputPerM: 1.80,
    cachedInputPerM: 0.45,
    outputPerM: 7.20,
    badge: 'Rank #7 Multi-Step Orchestrator',
    contextWindow: '256K',
    isTop10: true,
    top10Rank: 7,
    specialty: 'Advanced multi-step orchestration logic with state-of-the-art agent efficiency.',
  },
  {
    id: 'deepseek-v4-1-flash',
    name: 'DeepSeek V4.1 Flash',
    provider: 'DeepSeek',
    providerUrl: 'https://www.deepseek.com/',
    inputPerM: 0.08,
    cachedInputPerM: 0.008,
    outputPerM: 0.20,
    badge: 'Rank #8 Cost Disruptor',
    contextWindow: '128K',
    isTop10: true,
    top10Rank: 8,
    specialty: 'Hyper-disruptive value; features near-frontier coding capability at a fraction of the cost.',
  },
  {
    id: 'grok-4-6',
    name: 'Grok 4.6',
    provider: 'xAI',
    providerUrl: 'https://x.ai/',
    inputPerM: 2.00,
    cachedInputPerM: 0.50,
    outputPerM: 8.00,
    badge: 'Rank #9 Real-Time Grounded',
    contextWindow: '2M',
    isTop10: true,
    top10Rank: 9,
    specialty: 'Massive multi-token context handling with real-time web grounding pipelines.',
  },
  {
    id: 'kimi-k3',
    name: 'Kimi K3',
    provider: 'Moonshot AI',
    inputPerM: 0.35,
    cachedInputPerM: 0.0875,
    outputPerM: 1.10,
    badge: 'Rank #10 Extreme Context',
    contextWindow: '2M',
    isTop10: true,
    top10Rank: 10,
    specialty: 'Leading open-weights/localized infrastructure model optimizing extreme context processing.',
  },
];

export function AiAgentCostPlanner() {
  // Workload inputs
  const [dailyAgentRuns, setDailyAgentRuns] = useState(2500);
  const [toolCallsPerRun, setToolCallsPerRun] = useState(4);
  const [inputTokensPerCall, setInputTokensPerCall] = useState(1400);
  const [outputTokensPerCall, setOutputTokensPerCall] = useState(380);
  const [cacheHitRate, setCacheHitRate] = useState(60); // %
  const [retryRate, setRetryRate] = useState(5); // %
  const [copied, setCopied] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [sortBy, setSortBy] = useState<'rank' | 'cost'>('rank');

  // Load URL state params on mount if present
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const raf = window.requestAnimationFrame(() => {
      try {
        const params = new URLSearchParams(window.location.search);
        const r = params.get('runs');
        const c = params.get('calls');
        const it = params.get('inTok');
        const ot = params.get('outTok');
        const ch = params.get('cache');
        const rt = params.get('retry');
        if (r && !isNaN(Number(r))) setDailyAgentRuns(Math.max(10, Number(r)));
        if (c && !isNaN(Number(c))) setToolCallsPerRun(Math.max(1, Number(c)));
        if (it && !isNaN(Number(it))) setInputTokensPerCall(Math.max(100, Number(it)));
        if (ot && !isNaN(Number(ot))) setOutputTokensPerCall(Math.max(50, Number(ot)));
        if (ch && !isNaN(Number(ch))) setCacheHitRate(Math.min(99, Math.max(0, Number(ch))));
        if (rt && !isNaN(Number(rt))) setRetryRate(Math.min(50, Math.max(0, Number(rt))));
      } catch {}
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const handleShareLink = () => {
    if (typeof window === 'undefined') return;
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('runs', String(dailyAgentRuns));
      url.searchParams.set('calls', String(toolCallsPerRun));
      url.searchParams.set('inTok', String(inputTokensPerCall));
      url.searchParams.set('outTok', String(outputTokensPerCall));
      url.searchParams.set('cache', String(cacheHitRate));
      url.searchParams.set('retry', String(retryRate));
      navigator.clipboard.writeText(url.toString());
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch (_) {}
  };

  // Calculations
  const monthlyDays = 30;
  const totalCallsPerRun = toolCallsPerRun * (1 + retryRate / 100);
  const totalMonthlyRuns = dailyAgentRuns * monthlyDays;
  const totalMonthlyCalls = totalMonthlyRuns * totalCallsPerRun;

  const totalMonthlyRawInputTokens = totalMonthlyCalls * inputTokensPerCall;
  const totalMonthlyOutputTokens = totalMonthlyCalls * outputTokensPerCall;

  const cachedInputTokens = totalMonthlyRawInputTokens * (cacheHitRate / 100);
  const uncachedInputTokens = totalMonthlyRawInputTokens - cachedInputTokens;

  // Calculate costs per model
  const calculatedModels = TOP_10_MODELS.map((m) => {
    const inputCost = (uncachedInputTokens / 1000000) * m.inputPerM;
    const cachedCost = (cachedInputTokens / 1000000) * m.cachedInputPerM;
    const outputCost = (totalMonthlyOutputTokens / 1000000) * m.outputPerM;
    const totalCost = inputCost + cachedCost + outputCost;
    const costPerRun = totalCost / totalMonthlyRuns;

    // Savings from caching
    const costWithoutCache = ((totalMonthlyRawInputTokens / 1000000) * m.inputPerM) + outputCost;
    const cacheSavings = Math.max(0, costWithoutCache - totalCost);

    return {
      ...m,
      inputCost,
      cachedCost,
      outputCost,
      totalCost,
      costPerRun,
      cacheSavings,
    };
  });

  const sortedModels = [...calculatedModels].sort((a, b) => {
    if (sortBy === 'cost') return a.totalCost - b.totalCost;
    return a.top10Rank - b.top10Rank;
  });

  const cheapest = [...calculatedModels].sort((a, b) => a.totalCost - b.totalCost)[0];
  const peakIntelligence = calculatedModels.find((m) => m.top10Rank === 1)!;

  const handleCopyReport = () => {
    const report = `🏆 The Top 10 AI Models Ranked — Enterprise Cost & Workload Audit (via NexKit.dev)
Source Benchmark Tracking: Artificial Analysis, Arena Leaderboard, and Industry Quality Tracking.

Workload Parameters:
• Daily Runs: ${dailyAgentRuns.toLocaleString()} tasks/day (~${totalMonthlyRuns.toLocaleString()} runs/mo)
• Tool Loops / Run: ${toolCallsPerRun} tool calls (+${retryRate}% retry margin)
• Monthly Invocations: ${Math.round(totalMonthlyCalls).toLocaleString()} API calls
• Token Volume: ${(totalMonthlyRawInputTokens / 1000000).toFixed(1)}M Input (${cacheHitRate}% cached) / ${(totalMonthlyOutputTokens / 1000000).toFixed(1)}M Output

Ranked AI Models & Monthly Cloud Projections:
${TOP_10_MODELS.map((m) => {
  const calc = calculatedModels.find((c) => c.id === m.id)!;
  return `Rank #${m.top10Rank}: ${m.name} (${m.provider})
  - Cost: $${Math.round(calc.totalCost).toLocaleString()}/mo ($${calc.costPerRun.toFixed(4)}/run)
  - Core Strength: ${m.specialty}
  - Context Window: ${m.contextWindow}`;
}).join('\n\n')}

💡 Architectural Cost Optimization Strategy:
Route sub-agent loops and execution checks to #${cheapest.top10Rank} ${cheapest.name} ($${cheapest.inputPerM}/1M), then pass synthesized context to #1 ${peakIntelligence.name} for final reasoning. Slashes monthly bills by up to ${Math.round(
      ((peakIntelligence.totalCost - cheapest.totalCost) / peakIntelligence.totalCost) * 100
    )}% without sacrificing peak accuracy.`;

    navigator.clipboard.writeText(report);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner with Official Citation */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-blue-950/70 via-indigo-950/60 to-purple-950/70 border border-cyan-500/30 flex flex-wrap items-center justify-between gap-4 text-xs shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shrink-0">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-extrabold text-white text-sm sm:text-base tracking-tight">
                The Top 10 AI Models Ranked
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-400/50 text-[10px] font-mono">
                Consolidated Arena &amp; Artificial Analysis
              </span>
            </div>
            <p className="text-slate-300 text-[11px] mt-1 leading-relaxed max-w-2xl">
              Evaluated by human preference, multi-modal capabilities, complex reasoning benchmarks, and real-time enterprise agent token economics.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShareLink}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-cyan-300 border border-cyan-500/30 text-xs font-mono font-medium transition-all active:scale-95 cursor-pointer shadow-md"
            title="Copy shareable link with current agent configuration"
          >
            {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
            <span>{copiedLink ? 'Link Copied!' : 'Share Plan URL'}</span>
          </button>

          <button
            onClick={handleCopyReport}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-bold text-xs shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Audit Copied!' : 'Export Top 10 Audit'}</span>
          </button>
        </div>
      </div>

      {/* KPI Workload Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl border border-white/10 bg-[#090b12] space-y-1 shadow-md">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Monthly Invocations</span>
          <div className="text-xl sm:text-2xl font-black text-white">
            {Math.round(totalMonthlyCalls).toLocaleString()}
          </div>
          <span className="text-[11px] font-mono text-slate-400">
            {totalMonthlyRuns.toLocaleString()} runs / month
          </span>
        </div>

        <div className="p-4 rounded-2xl border border-white/10 bg-[#090b12] space-y-1 shadow-md">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Input Token Flow</span>
          <div className="text-xl sm:text-2xl font-black text-cyan-400">
            {(totalMonthlyRawInputTokens / 1000000).toFixed(1)}M
          </div>
          <span className="text-[11px] font-mono text-cyan-300/80">
            {cacheHitRate}% prompt cache rate
          </span>
        </div>

        <div className="p-4 rounded-2xl border border-white/10 bg-[#090b12] space-y-1 shadow-md">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Output Generation</span>
          <div className="text-xl sm:text-2xl font-black text-indigo-400">
            {(totalMonthlyOutputTokens / 1000000).toFixed(1)}M
          </div>
          <span className="text-[11px] font-mono text-indigo-300/80">
            Avg {outputTokensPerCall} toks / call
          </span>
        </div>

        <div className="p-4 rounded-2xl border border-white/10 bg-[#090b12] space-y-1 shadow-md">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Lowest Monthly Cost</span>
          <div className="text-xl sm:text-2xl font-black text-emerald-400">
            ${Math.round(cheapest.totalCost).toLocaleString()}
          </div>
          <span className="text-[11px] font-mono text-emerald-300/80 truncate block">
            with #{cheapest.top10Rank} {cheapest.name}
          </span>
        </div>
      </div>

      {/* Interactive Sliders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 p-5 sm:p-6 rounded-2xl border border-white/10 bg-[#090b12] text-xs font-mono shadow-md">
        {/* Left Inputs */}
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-slate-300 mb-1">
              <span>Daily Agent Tasks / Runs:</span>
              <span className="text-cyan-400 font-bold">{dailyAgentRuns.toLocaleString()} runs/day</span>
            </div>
            <input
              type="range"
              min="100"
              max="20000"
              step="100"
              value={dailyAgentRuns}
              onChange={(e) => setDailyAgentRuns(Number(e.target.value))}
              className="w-full accent-cyan-400 bg-slate-800 h-1.5 rounded cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-slate-300 mb-1">
              <span>Tool Calls / Loops per Task:</span>
              <span className="text-cyan-400 font-bold">{toolCallsPerRun} tool calls</span>
            </div>
            <input
              type="range"
              min="1"
              max="20"
              value={toolCallsPerRun}
              onChange={(e) => setToolCallsPerRun(Number(e.target.value))}
              className="w-full accent-cyan-400 bg-slate-800 h-1.5 rounded cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-slate-300 mb-1">
              <span>Retry / Error Margin Rate:</span>
              <span className="text-rose-400 font-bold">{retryRate}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="25"
              value={retryRate}
              onChange={(e) => setRetryRate(Number(e.target.value))}
              className="w-full accent-rose-400 bg-slate-800 h-1.5 rounded cursor-pointer"
            />
          </div>
        </div>

        {/* Right Inputs */}
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-slate-300 mb-1">
              <span>Avg Input Tokens (Context + System):</span>
              <span className="text-violet-400 font-bold">{inputTokensPerCall.toLocaleString()} toks</span>
            </div>
            <input
              type="range"
              min="200"
              max="15000"
              step="100"
              value={inputTokensPerCall}
              onChange={(e) => setInputTokensPerCall(Number(e.target.value))}
              className="w-full accent-violet-400 bg-slate-800 h-1.5 rounded cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-slate-300 mb-1">
              <span>Avg Output Tokens per Tool Call:</span>
              <span className="text-indigo-400 font-bold">{outputTokensPerCall.toLocaleString()} toks</span>
            </div>
            <input
              type="range"
              min="50"
              max="3000"
              step="50"
              value={outputTokensPerCall}
              onChange={(e) => setOutputTokensPerCall(Number(e.target.value))}
              className="w-full accent-indigo-400 bg-slate-800 h-1.5 rounded cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-slate-300 mb-1">
              <span>Prompt Cache Hit Rate:</span>
              <span className="text-emerald-400 font-bold">{cacheHitRate}% cached</span>
            </div>
            <input
              type="range"
              min="0"
              max="95"
              step="5"
              value={cacheHitRate}
              onChange={(e) => setCacheHitRate(Number(e.target.value))}
              className="w-full accent-emerald-400 bg-slate-800 h-1.5 rounded cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Sorting Control */}
      <div className="flex items-center justify-between text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="text-slate-400">Sort By:</span>
          <button
            onClick={() => setSortBy('rank')}
            className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
              sortBy === 'rank'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            🏆 Official Benchmark Rank (1 to 10)
          </button>
          <button
            onClick={() => setSortBy('cost')}
            className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
              sortBy === 'cost'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            💲 Lowest Monthly Cost First
          </button>
        </div>

        <span className="text-slate-400 hidden sm:inline">
          10/10 Frontier Models Loaded
        </span>
      </div>

      {/* Consolidated Top 10 Ranked Models Table */}
      <div className="rounded-2xl border border-white/10 bg-[#090b12] overflow-hidden shadow-2xl">
        <div className="px-5 py-3.5 border-b border-white/5 bg-slate-900/90 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white text-sm">
              Global Quality &amp; Agent Workload Matrix
            </span>
          </div>
          <span className="text-[11px] text-cyan-400">
            Real-time prompt caching discount factored in
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-white/5 text-slate-400 text-[11px] bg-black/40">
                <th className="py-3.5 px-4 font-semibold">RANK</th>
                <th className="py-3.5 px-4 font-semibold">AI MODEL</th>
                <th className="py-3.5 px-4 font-semibold">DEVELOPER / PROVIDER</th>
                <th className="py-3.5 px-4 font-semibold">CORE STRENGTH &amp; USE CASE</th>
                <th className="py-3.5 px-4 font-semibold">CONTEXT</th>
                <th className="py-3.5 px-4 font-semibold">INPUT / 1M</th>
                <th className="py-3.5 px-4 font-semibold">OUTPUT / 1M</th>
                <th className="py-3.5 px-4 font-semibold">COST / RUN</th>
                <th className="py-3.5 px-4 font-semibold text-right">TOTAL MONTHLY</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {sortedModels.map((m) => (
                <tr key={m.id} className="hover:bg-slate-900/60 transition-colors">
                  {/* Rank Column */}
                  <td className="py-4 px-4 font-bold">
                    <span
                      className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs ${
                        m.top10Rank === 1
                          ? 'bg-gradient-to-br from-amber-400 to-yellow-600 text-black font-black shadow-[0_0_15px_rgba(245,158,11,0.5)]'
                          : m.top10Rank <= 3
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          : 'bg-white/5 text-slate-300 border border-white/10'
                      }`}
                    >
                      {m.top10Rank}
                    </span>
                  </td>

                  {/* AI Model Name & Badge */}
                  <td className="py-4 px-4 text-white font-bold whitespace-nowrap">
                    <div>
                      <div className="text-sm font-extrabold text-white">{m.name}</div>
                      {m.badge && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800/40 font-normal mt-1 inline-block">
                          {m.badge}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Provider Link */}
                  <td className="py-4 px-4 text-slate-300 whitespace-nowrap">
                    {m.providerUrl ? (
                      <a
                        href={m.providerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1 underline underline-offset-2"
                      >
                        <span>{m.provider}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span>{m.provider}</span>
                    )}
                  </td>

                  {/* Core Strength */}
                  <td className="py-4 px-4 text-slate-300 text-xs font-sans max-w-xs leading-relaxed">
                    {m.specialty}
                  </td>

                  {/* Context Window */}
                  <td className="py-4 px-4 text-cyan-300 font-bold font-mono whitespace-nowrap">
                    {m.contextWindow}
                  </td>

                  {/* Input / 1M */}
                  <td className="py-4 px-4 text-slate-300 whitespace-nowrap">
                    ${m.inputPerM.toFixed(2)}
                    <span className="text-[10px] text-slate-500 block">
                      (${m.cachedInputPerM.toFixed(3)} cached)
                    </span>
                  </td>

                  {/* Output / 1M */}
                  <td className="py-4 px-4 text-slate-300 whitespace-nowrap font-medium">
                    ${m.outputPerM.toFixed(2)}
                  </td>

                  {/* Cost Per Run */}
                  <td className="py-4 px-4 text-slate-200 font-bold whitespace-nowrap">
                    ${m.costPerRun.toFixed(4)}
                  </td>

                  {/* Total Monthly */}
                  <td className="py-4 px-4 text-right whitespace-nowrap">
                    <span className="text-base font-black text-white">
                      ${Math.round(m.totalCost).toLocaleString()}
                    </span>
                    <span className="text-[10px] text-emerald-400 block font-sans">
                      Saved ${Math.round(m.cacheSavings).toLocaleString()} via cache
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
