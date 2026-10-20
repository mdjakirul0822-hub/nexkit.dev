import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { TOP_10_MODELS_DATA, FEATURED_MATCHUPS } from '@/data/aiModels';
import { Award, Zap, ArrowRight, CheckCircle2, TrendingUp, Cpu, DollarSign, ExternalLink, ShieldCheck, BarChart3, Layers } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Top 10 AI Models Head-to-Head Comparison Hub | NexKit.dev',
  description: 'Compare the World Top 10 Ranked AI Models side-by-side: Claude Opus 5.5, Gemini 4 Argon, GPT-6 Astra, DeepSeek V4.1 Flash, and more. Benchmark scores, token pricing, and architectural verdicts.',
  keywords: [
    'ai comparison',
    'claude opus 5.5 vs gpt-6 astra',
    'gemini 4 argon vs claude opus 5.5',
    'deepseek v4.1 vs sonnet 5.5',
    'arena leaderboard',
    'ai benchmark 2026',
    'top 10 ai models',
  ],
};

export default function CompareHubPage() {
  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {/* Hero Section */}
        <div className="text-center space-y-4 max-w-3xl mx-auto pt-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <Award className="w-4 h-4 text-cyan-400" />
            <span>Consolidated Arena &amp; Artificial Analysis Index</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
            World Top 10 AI Models <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-400 bg-clip-text text-transparent">
              Head-to-Head Comparisons
            </span>
          </h1>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Rigorous benchmarks, token economics, context window capabilities, and architectural routing strategies across the world&apos;s leading frontier models.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/tools/multi-ai-playground"
              className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-extrabold text-xs shadow-lg shadow-cyan-500/25 transition-all flex items-center gap-2"
            >
              <Zap className="w-4 h-4 fill-black" />
              <span>Launch Live Multi-AI Arena</span>
            </Link>

            <Link
              href="/tools/ai-agent-cost-planner"
              className="px-5 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 border border-white/10 text-xs font-semibold transition-all flex items-center gap-2"
            >
              <DollarSign className="w-4 h-4 text-emerald-400" />
              <span>Calculate Fleet Costs</span>
            </Link>
          </div>
        </div>

        {/* Featured Head-to-Head Matchups Grid */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-cyan-400" />
                <span>Featured Frontier Matchups</span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Detailed breakdowns evaluating reasoning depth, cost efficiency, and optimal use cases.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED_MATCHUPS.map((matchup) => {
              const modelA = TOP_10_MODELS_DATA.find((m) => m.id === matchup.modelAId)!;
              const modelB = TOP_10_MODELS_DATA.find((m) => m.id === matchup.modelBId)!;

              return (
                <div
                  key={matchup.slug}
                  className="rounded-3xl bg-slate-900/50 border border-white/10 hover:border-cyan-500/40 p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_20px_40px_-15px_rgba(6,182,212,0.15)] group"
                >
                  <div className="space-y-4">
                    {/* Top pill */}
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                      <span className="px-2 py-0.5 rounded bg-black/60 border border-white/5 text-cyan-300">
                        Rank #{modelA.rank} vs #{modelB.rank}
                      </span>
                      <span className="text-slate-500">Benchmark Audit</span>
                    </div>

                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {matchup.title}
                    </h3>

                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {matchup.tagline}
                    </p>

                    {/* Quick Specs Comparison Bar */}
                    <div className="p-3.5 rounded-2xl bg-black/40 border border-white/5 space-y-2 text-xs font-mono">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-300 font-semibold">{modelA.name}</span>
                        <span className="text-slate-400">${modelA.inputPerM}/1M • {modelA.speedTokPerSec} t/s</span>
                      </div>
                      <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden flex">
                        <div
                          className="bg-cyan-400 h-full"
                          style={{ width: `${(modelA.arenaElo / (modelA.arenaElo + modelB.arenaElo)) * 100}%` }}
                        />
                        <div
                          className="bg-indigo-500 h-full"
                          style={{ width: `${(modelB.arenaElo / (modelA.arenaElo + modelB.arenaElo)) * 100}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-300 font-semibold">{modelB.name}</span>
                        <span className="text-slate-400">${modelB.inputPerM}/1M • {modelB.speedTokPerSec} t/s</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-5 mt-4 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400 font-mono">
                      {matchup.verdictWinner === 'tie' ? 'Architectural Trade-off' : `Winner: ${TOP_10_MODELS_DATA.find((m) => m.id === matchup.verdictWinner)?.name}`}
                    </span>
                    <Link
                      href={`/compare/${matchup.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      <span>Read Deep Audit</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Global Top 10 Models Master Table */}
        <section className="space-y-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" />
              <span>World Top 10 AI Leaderboard Matrix</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Consolidated evaluation of human preference, multi-modal capabilities, and complex reasoning benchmarks.
            </p>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-white/10 bg-slate-900/40 backdrop-blur-xl shadow-xl">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-black/60 border-b border-white/10 text-slate-400 uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="py-3.5 px-4 font-bold">Rank</th>
                  <th className="py-3.5 px-4 font-bold">Model</th>
                  <th className="py-3.5 px-4 font-bold">Provider</th>
                  <th className="py-3.5 px-4 font-bold">Context</th>
                  <th className="py-3.5 px-4 font-bold">Input / 1M</th>
                  <th className="py-3.5 px-4 font-bold">Output / 1M</th>
                  <th className="py-3.5 px-4 font-bold">Velocity</th>
                  <th className="py-3.5 px-4 font-bold text-right">Arena Elo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-300">
                {TOP_10_MODELS_DATA.map((model) => (
                  <tr key={model.id} className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-3.5 px-4 font-black">
                      <span className={`w-6 h-6 rounded-lg inline-flex items-center justify-center text-[11px] ${
                        model.rank === 1 ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' :
                        model.rank === 2 ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' :
                        model.rank === 3 ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40' :
                        'bg-slate-800 text-slate-400'
                      }`}>
                        #{model.rank}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-white">
                      <div className="font-sans text-sm font-bold text-white">{model.name}</div>
                      <div className="text-[11px] text-slate-400 font-sans font-normal truncate max-w-xs">{model.tagline}</div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-400">
                      <a href={model.providerUrl} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300 inline-flex items-center gap-1">
                        <span>{model.provider}</span>
                        <ExternalLink className="w-2.5 h-2.5 text-slate-500" />
                      </a>
                    </td>
                    <td className="py-3.5 px-4 text-cyan-300 font-semibold">{model.contextWindow}</td>
                    <td className="py-3.5 px-4 text-emerald-400 font-semibold">${model.inputPerM.toFixed(2)}</td>
                    <td className="py-3.5 px-4 text-slate-300">${model.outputPerM.toFixed(2)}</td>
                    <td className="py-3.5 px-4 text-indigo-300">{model.speedTokPerSec} tok/s</td>
                    <td className="py-3.5 px-4 text-right font-black text-amber-400">{model.arenaElo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-blue-950/60 via-cyan-950/40 to-indigo-950/60 border border-cyan-500/30 text-center space-y-4 shadow-2xl">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
            Build with the World&apos;s Best AI Models on NexKit
          </h3>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Test prompts side-by-side in our 100% private Multi-AI Arena, or simulate complex sub-agent token overhead with the AI Agent Workload &amp; Cost Planner.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/tools/multi-ai-playground"
              className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-extrabold text-xs shadow-lg shadow-cyan-500/25 transition-all"
            >
              Open Multi-AI Playground
            </Link>
            <Link
              href="/tools/ai-agent-cost-planner"
              className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-all border border-white/10"
            >
              Open Cost &amp; Workload Planner
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
