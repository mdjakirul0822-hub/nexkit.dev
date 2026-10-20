"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { AiModelData, ModelMatchup } from '@/data/aiModels';
import { Award, Zap, ArrowRight, CheckCircle2, TrendingUp, Cpu, DollarSign, ExternalLink, ShieldCheck, BarChart3, ChevronRight, Check, X, Sparkles } from 'lucide-react';

interface CompareDetailClientProps {
  matchup: ModelMatchup;
  modelA: AiModelData;
  modelB: AiModelData;
}

export function CompareDetailClient({ matchup, modelA, modelB }: CompareDetailClientProps) {
  // Interactive Token Economics Calculator
  const [monthlyInputM, setMonthlyInputM] = useState(15); // millions
  const [monthlyOutputM, setMonthlyOutputM] = useState(3); // millions
  const [cacheHitPercent, setCacheHitPercent] = useState(50); // %

  const cachedInputTokensA = monthlyInputM * (cacheHitPercent / 100);
  const uncachedInputTokensA = monthlyInputM - cachedInputTokensA;
  const costA = (uncachedInputTokensA * modelA.inputPerM) + (cachedInputTokensA * modelA.cachedInputPerM) + (monthlyOutputM * modelA.outputPerM);

  const cachedInputTokensB = monthlyInputM * (cacheHitPercent / 100);
  const uncachedInputTokensB = monthlyInputM - cachedInputTokensB;
  const costB = (uncachedInputTokensB * modelB.inputPerM) + (cachedInputTokensB * modelB.cachedInputPerM) + (monthlyOutputM * modelB.outputPerM);

  const costDiff = Math.abs(costA - costB);
  const cheaperModel = costA < costB ? modelA : modelB;
  const moreExpensiveModel = costA < costB ? modelB : modelA;
  const savingsPercent = Math.round((costDiff / Math.max(costA, costB)) * 100);

  const benchmarkKeys: Array<{ key: keyof AiModelData['benchmarks']; label: string }> = [
    { key: 'reasoning', label: 'Complex Reasoning & Logic' },
    { key: 'coding', label: 'Autonomous Coding & Refactoring' },
    { key: 'mathematics', label: 'Formal Mathematics & Proofs' },
    { key: 'speed', label: 'Generation Speed & Latency' },
    { key: 'multimodal', label: 'Multi-Modal (Vision/Audio/PDF)' },
    { key: 'costEfficiency', label: 'Token Cost Efficiency' },
  ];

  return (
    <div className="space-y-12">
      {/* Top Header Card */}
      <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#0c1322] via-[#091523] to-[#120f26] border border-cyan-500/25 shadow-2xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
            <Award className="w-4 h-4" />
            <span>Frontier Model Evaluation Audit</span>
          </div>
          <span className="px-3 py-1 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-400/40 text-xs font-mono">
            {modelA.name} (#{modelA.rank}) vs {modelB.name} (#{modelB.rank})
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-2">
          {/* Model A Card */}
          <div className="p-6 rounded-2xl bg-black/40 border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="w-7 h-7 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 flex items-center justify-center font-bold text-xs font-mono">
                #{modelA.rank}
              </span>
              <span className="text-xs text-slate-400 font-mono">{modelA.provider}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">{modelA.name}</h2>
            <p className="text-xs text-slate-300 leading-relaxed">{modelA.tagline}</p>

            <div className="grid grid-cols-3 gap-2 pt-2 text-center text-xs font-mono">
              <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5">
                <span className="text-[10px] text-slate-500 block">Context</span>
                <span className="text-cyan-300 font-semibold">{modelA.contextWindow}</span>
              </div>
              <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5">
                <span className="text-[10px] text-slate-500 block">Input/1M</span>
                <span className="text-emerald-400 font-semibold">${modelA.inputPerM}</span>
              </div>
              <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5">
                <span className="text-[10px] text-slate-500 block">Velocity</span>
                <span className="text-indigo-300 font-semibold">{modelA.speedTokPerSec} t/s</span>
              </div>
            </div>
          </div>

          {/* Model B Card */}
          <div className="p-6 rounded-2xl bg-black/40 border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="w-7 h-7 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-400/40 flex items-center justify-center font-bold text-xs font-mono">
                #{modelB.rank}
              </span>
              <span className="text-xs text-slate-400 font-mono">{modelB.provider}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">{modelB.name}</h2>
            <p className="text-xs text-slate-300 leading-relaxed">{modelB.tagline}</p>

            <div className="grid grid-cols-3 gap-2 pt-2 text-center text-xs font-mono">
              <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5">
                <span className="text-[10px] text-slate-500 block">Context</span>
                <span className="text-indigo-300 font-semibold">{modelB.contextWindow}</span>
              </div>
              <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5">
                <span className="text-[10px] text-slate-500 block">Input/1M</span>
                <span className="text-emerald-400 font-semibold">${modelB.inputPerM}</span>
              </div>
              <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5">
                <span className="text-[10px] text-slate-500 block">Velocity</span>
                <span className="text-indigo-300 font-semibold">{modelB.speedTokPerSec} t/s</span>
              </div>
            </div>
          </div>
        </div>

        {/* Executive Verdict Banner */}
        <div className="p-5 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 flex items-start gap-4">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 flex items-center justify-center shrink-0 mt-0.5">
            <Sparkles className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <div className="text-sm font-extrabold text-white flex items-center gap-2">
              <span>Executive Benchmark Verdict:</span>
              <span className="text-cyan-300 font-mono">
                {matchup.verdictWinner === 'tie'
                  ? 'Domain-Dependent Trade-off'
                  : `${matchup.verdictWinner === modelA.id ? modelA.name : modelB.name} Wins Overall`}
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              {matchup.verdictSummary}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Token Cost Comparison Calculator */}
      <section className="p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-white/10 backdrop-blur-xl space-y-6">
        <div>
          <h3 className="text-lg sm:text-xl font-extrabold text-white flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-emerald-400" />
            <span>Interactive Monthly Token Cost Simulator</span>
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Simulate monthly API billing based on your anticipated prompt volume, completion generation, and caching rates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-400">Monthly Input Tokens</span>
              <span className="text-cyan-300 font-bold">{monthlyInputM} Million</span>
            </div>
            <input
              type="range"
              min="1"
              max="100"
              value={monthlyInputM}
              onChange={(e) => setMonthlyInputM(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-400">Monthly Output Tokens</span>
              <span className="text-indigo-300 font-bold">{monthlyOutputM} Million</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="20"
              step="0.5"
              value={monthlyOutputM}
              onChange={(e) => setMonthlyOutputM(Number(e.target.value))}
              className="w-full accent-indigo-400 cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-400">Prompt Cache Hit Rate</span>
              <span className="text-emerald-400 font-bold">{cacheHitPercent}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="90"
              step="5"
              value={cacheHitPercent}
              onChange={(e) => setCacheHitPercent(Number(e.target.value))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>
        </div>

        {/* Cost Results Display */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/5">
          <div className="p-4 rounded-2xl bg-black/40 border border-white/10 text-center">
            <span className="text-xs font-mono text-slate-400">{modelA.name} Projected Bill</span>
            <div className="text-2xl sm:text-3xl font-black text-white mt-1">
              ${Math.round(costA).toLocaleString()}
              <span className="text-xs font-normal text-slate-400">/mo</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-black/40 border border-white/10 text-center">
            <span className="text-xs font-mono text-slate-400">{modelB.name} Projected Bill</span>
            <div className="text-2xl sm:text-3xl font-black text-white mt-1">
              ${Math.round(costB).toLocaleString()}
              <span className="text-xs font-normal text-slate-400">/mo</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-center">
            <span className="text-xs font-mono text-emerald-300">Financial Difference</span>
            <div className="text-2xl sm:text-3xl font-black text-emerald-400 mt-1">
              ${Math.round(costDiff).toLocaleString()}
              <span className="text-xs font-normal text-emerald-300/80"> saved</span>
            </div>
            <span className="text-[11px] font-mono text-emerald-300 block mt-0.5">
              {cheaperModel.name} is {savingsPercent}% cheaper
            </span>
          </div>
        </div>
      </section>

      {/* Benchmark Matrix Radar Bars */}
      <section className="space-y-6">
        <div>
          <h3 className="text-lg sm:text-xl font-extrabold text-white flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-cyan-400" />
            <span>Benchmark Metrics Breakdown</span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Direct comparison on formal logic, coding benchmarks, output speeds, and multimodal comprehension.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-slate-900/50 border border-white/10 space-y-5">
          {benchmarkKeys.map(({ key, label }) => {
            const scoreA = modelA.benchmarks[key];
            const scoreB = modelB.benchmarks[key];

            return (
              <div key={key} className="space-y-2">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-300 font-medium">{label}</span>
                  <div className="flex items-center gap-4">
                    <span className={`font-bold ${scoreA >= scoreB ? 'text-cyan-400' : 'text-slate-400'}`}>
                      {modelA.name}: {scoreA}/100
                    </span>
                    <span className="text-slate-600">|</span>
                    <span className={`font-bold ${scoreB >= scoreA ? 'text-indigo-400' : 'text-slate-400'}`}>
                      {modelB.name}: {scoreB}/100
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 h-2.5">
                  <div className="bg-black/40 rounded-full overflow-hidden flex justify-end">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full rounded-full transition-all duration-500"
                      style={{ width: `${scoreA}%` }}
                    />
                  </div>
                  <div className="bg-black/40 rounded-full overflow-hidden flex justify-start">
                    <div
                      className="bg-gradient-to-r from-indigo-500 to-purple-400 h-full rounded-full transition-all duration-500"
                      style={{ width: `${scoreB}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Side-by-Side Strengths & Weaknesses */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Model A Breakdown */}
        <div className="p-6 rounded-3xl bg-slate-900/50 border border-white/10 space-y-4">
          <h4 className="text-base font-extrabold text-white flex items-center justify-between">
            <span>{modelA.name} In-Depth Analysis</span>
            <span className="text-xs font-mono text-cyan-400">Rank #{modelA.rank}</span>
          </h4>

          <div className="space-y-2">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">Key Advantages:</span>
            <ul className="space-y-2 text-xs text-slate-300">
              {modelA.strengths.map((str, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{str}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 pt-2 border-t border-white/5">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">Trade-offs:</span>
            <ul className="space-y-2 text-xs text-slate-400">
              {modelA.weaknesses.map((weak, i) => (
                <li key={i} className="flex items-start gap-2">
                  <X className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{weak}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-3.5 rounded-2xl bg-black/40 border border-white/5 text-xs text-slate-300">
            <strong className="text-cyan-300 block mb-1">Ideal Production Use Case:</strong>
            {modelA.idealFor}
          </div>
        </div>

        {/* Model B Breakdown */}
        <div className="p-6 rounded-3xl bg-slate-900/50 border border-white/10 space-y-4">
          <h4 className="text-base font-extrabold text-white flex items-center justify-between">
            <span>{modelB.name} In-Depth Analysis</span>
            <span className="text-xs font-mono text-indigo-400">Rank #{modelB.rank}</span>
          </h4>

          <div className="space-y-2">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">Key Advantages:</span>
            <ul className="space-y-2 text-xs text-slate-300">
              {modelB.strengths.map((str, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{str}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 pt-2 border-t border-white/5">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">Trade-offs:</span>
            <ul className="space-y-2 text-xs text-slate-400">
              {modelB.weaknesses.map((weak, i) => (
                <li key={i} className="flex items-start gap-2">
                  <X className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{weak}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-3.5 rounded-2xl bg-black/40 border border-white/5 text-xs text-slate-300">
            <strong className="text-indigo-300 block mb-1">Ideal Production Use Case:</strong>
            {modelB.idealFor}
          </div>
        </div>
      </section>

      {/* Recommended Multi-Agent Architecture */}
      <section className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-cyan-950/30 via-slate-900/60 to-indigo-950/30 border border-cyan-500/20 space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-cyan-400" />
          <span>Recommended Pipeline Integration: How to Deploy Both Together</span>
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Modern AI engineering teams rarely choose just one model in isolation. The optimal production strategy is to construct a hierarchical routing pipeline:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-black/50 border border-white/5 text-xs text-slate-300 space-y-1">
            <span className="text-cyan-400 font-bold font-mono">1. Upstream Agent Routing</span>
            <p className="text-slate-400 leading-relaxed">
              Route high-volume data ingestion, file indexing, and fast sub-agent iterations to{' '}
              <strong className="text-white">{cheaperModel.name}</strong> to prevent token cost explosion.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-black/50 border border-white/5 text-xs text-slate-300 space-y-1">
            <span className="text-indigo-400 font-bold font-mono">2. Downstream Synthesis &amp; Decision</span>
            <p className="text-slate-400 leading-relaxed">
              Pass distilled intermediate context to{' '}
              <strong className="text-white">{moreExpensiveModel.name}</strong> for final verification, multi-file code synthesis, and strategic planning.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Action CTAs */}
      <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
        <Link
          href="/tools/multi-ai-playground"
          className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-extrabold text-xs shadow-lg shadow-cyan-500/25 transition-all flex items-center gap-2"
        >
          <Zap className="w-4 h-4 fill-black" />
          <span>Test Both in Multi-AI Arena</span>
        </Link>

        <Link
          href={`/tools/ai-agent-cost-planner?runs=5000&calls=5`}
          className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 text-xs font-semibold transition-all flex items-center gap-2"
        >
          <DollarSign className="w-4 h-4 text-emerald-400" />
          <span>Simulate Fleet Costs in Planner</span>
        </Link>
      </div>
    </div>
  );
}
