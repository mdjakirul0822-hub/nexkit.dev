import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { AutonixNavbar } from '@/components/autonix/AutonixNavbar';
import { AutonixFooter } from '@/components/autonix/AutonixFooter';
import { NexvoroStudioBanner } from '@/components/autonix/NexvoroStudioBanner';
import { TOP_10_MODELS_DATA, FEATURED_MATCHUPS } from '@/data/aiModels';
import { Award, Zap, ArrowRight, DollarSign, ExternalLink, BarChart3, ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Top 10 AI Models Head-to-Head Comparison Hub',
  description:
    'Compare the World Top 10 Ranked AI Models side-by-side: Claude Opus 5.5, Gemini 4 Argon, GPT-6 Astra, DeepSeek V4.1 Flash, and more. Benchmark scores, token pricing, and architectural verdicts.',
  alternates: {
    canonical: 'https://nexkit.dev/compare',
  },
  openGraph: {
    title: 'Top 10 AI Models Head-to-Head Comparison Hub — NexKit.dev',
    description:
      'Side-by-side Arena Elo, token pricing, context windows, and cascade routing benchmarks for the World Top 10 AI Models.',
    url: 'https://nexkit.dev/compare',
    siteName: 'NexKit',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Top 10 AI Models Comparison Hub — NexKit.dev',
    description:
      'Side-by-side Arena Elo, token pricing, and architectural verdicts across the World Top 10 AI Models.',
  },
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
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://nexkit.dev/compare#hub',
        name: 'Top 10 AI Models Comparison Hub — NexKit',
        description: 'Compare the World Top 10 Ranked AI Models side-by-side: Claude Opus 5.5, Gemini 4 Argon, GPT-6 Astra, DeepSeek V4.1 Flash, and more.',
        url: 'https://nexkit.dev/compare',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://nexkit.dev',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'AI Model Comparisons',
            item: 'https://nexkit.dev/compare',
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#f4f3f0] text-[#111827] flex flex-col font-sans selection:bg-[#ff5722]/20 selection:text-[#ff5722]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AutonixNavbar />

      <main id="main-content" className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-slate-600 hover:text-[#111827] px-3.5 py-2 rounded-full bg-white border border-[#e5e4df] shadow-xs hover:border-slate-300 transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>← Return to Home</span>
          </Link>

          <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider hidden sm:inline">
            Arena &amp; Artificial Analysis Index
          </span>
        </div>

        {/* Hero Section */}
        <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#e5e4df] shadow-xs space-y-4 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ffedd5] text-[#c2410c] border border-[#fed7aa] text-xs font-mono font-semibold shadow-xs">
            <Award className="w-4 h-4 text-[#ea580c]" />
            <span>CONSOLIDATED ARENA &amp; ARTIFICIAL ANALYSIS INDEX</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#111827] tracking-tight leading-tight">
            World Top 10 AI Models <br />
            Head-to-Head Comparisons
          </h1>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Rigorous benchmarks, token economics, context window capabilities, and architectural routing strategies across the world&apos;s leading frontier models.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/tools/multi-ai-playground"
              className="px-5 py-2.5 rounded-full bg-[#111827] hover:bg-black text-white font-semibold text-xs shadow-sm transition-all flex items-center gap-2"
            >
              <Zap className="w-4 h-4 text-[#ff5722]" />
              <span>Launch Live Multi-AI Arena</span>
            </Link>

            <Link
              href="/tools/ai-agent-cost-planner"
              className="px-5 py-2.5 rounded-full bg-white hover:bg-slate-50 text-slate-700 border border-[#e5e4df] text-xs font-semibold transition-all flex items-center gap-2 shadow-xs"
            >
              <DollarSign className="w-4 h-4 text-emerald-600" />
              <span>Calculate Fleet Costs</span>
            </Link>
          </div>
        </div>

        {/* Featured Head-to-Head Matchups Grid */}
        <section className="space-y-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#111827] flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-[#ff5722]" />
              <span>Featured Frontier Matchups</span>
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Detailed breakdowns evaluating reasoning depth, cost efficiency, and optimal architectural use cases.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED_MATCHUPS.map((matchup) => {
              const modelA = TOP_10_MODELS_DATA.find((m) => m.id === matchup.modelAId)!;
              const modelB = TOP_10_MODELS_DATA.find((m) => m.id === matchup.modelBId)!;

              return (
                <div
                  key={matchup.slug}
                  className="rounded-3xl bg-white border border-[#e5e4df] hover:border-[#ff5722]/50 p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-lg shadow-xs group text-left"
                >
                  <div className="space-y-4">
                    {/* Top pill */}
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#ffedd5] text-[#c2410c] border border-[#fed7aa] font-semibold">
                        Rank #{modelA.rank} vs #{modelB.rank}
                      </span>
                      <span className="text-slate-400">Benchmark Audit</span>
                    </div>

                    <h3 className="text-base font-bold text-[#111827] group-hover:text-[#ff5722] transition-colors">
                      {matchup.title}
                    </h3>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {matchup.tagline}
                    </p>

                    {/* Quick Specs Comparison Bar */}
                    <div className="p-3.5 rounded-2xl bg-[#faf9f6] border border-[#e5e4df] space-y-2 text-xs font-mono">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-900 font-semibold">{modelA.name}</span>
                        <span className="text-slate-500">${modelA.inputPerM}/1M • {modelA.speedTokPerSec} t/s</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden flex">
                        <div
                          className="bg-[#ea580c] h-full"
                          style={{ width: `${(modelA.arenaElo / (modelA.arenaElo + modelB.arenaElo)) * 100}%` }}
                        />
                        <div
                          className="bg-[#111827] h-full"
                          style={{ width: `${(modelB.arenaElo / (modelA.arenaElo + modelB.arenaElo)) * 100}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-900 font-semibold">{modelB.name}</span>
                        <span className="text-slate-500">${modelB.inputPerM}/1M • {modelB.speedTokPerSec} t/s</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500 font-mono">
                      {matchup.verdictWinner === 'tie'
                        ? 'Architectural Trade-off'
                        : `Winner: ${TOP_10_MODELS_DATA.find((m) => m.id === matchup.verdictWinner)?.name}`}
                    </span>
                    <Link
                      href={`/compare/${matchup.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ff5722] hover:text-[#ea580c] transition-colors"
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
            <h2 className="text-xl sm:text-2xl font-black text-[#111827] flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              <span>World Top 10 AI Leaderboard Matrix</span>
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Consolidated evaluation of human preference, multi-modal capabilities, and complex reasoning benchmarks.
            </p>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-[#e5e4df] bg-white shadow-xs">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-[#faf9f6] border-b border-[#e5e4df] text-slate-500 uppercase text-[10px] tracking-wider">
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
              <tbody className="divide-y divide-[#e5e4df] text-slate-700">
                {TOP_10_MODELS_DATA.map((model) => (
                  <tr key={model.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-black">
                      <span
                        className={`w-6 h-6 rounded-lg inline-flex items-center justify-center text-[11px] font-bold ${
                          model.rank === 1
                            ? 'bg-amber-100 text-amber-800 border border-amber-300'
                            : model.rank === 2
                            ? 'bg-[#ffedd5] text-[#c2410c] border border-[#fed7aa]'
                            : model.rank === 3
                            ? 'bg-slate-200 text-slate-800'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        #{model.rank}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[#111827]">
                      <div className="font-sans text-sm font-bold text-[#111827]">{model.name}</div>
                      <div className="text-[11px] text-slate-500 font-sans font-normal truncate max-w-xs">{model.tagline}</div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">
                      <a href={model.providerUrl} target="_blank" rel="noopener noreferrer" className="hover:text-black inline-flex items-center gap-1">
                        <span>{model.provider}</span>
                        <ExternalLink className="w-2.5 h-2.5 text-slate-400" />
                      </a>
                    </td>
                    <td className="py-3.5 px-4 text-slate-800 font-semibold">{model.contextWindow}</td>
                    <td className="py-3.5 px-4 text-emerald-700 font-semibold">${model.inputPerM.toFixed(2)}</td>
                    <td className="py-3.5 px-4 text-slate-600">${model.outputPerM.toFixed(2)}</td>
                    <td className="py-3.5 px-4 text-slate-800">{model.speedTokPerSec} tok/s</td>
                    <td className="py-3.5 px-4 text-right font-black text-amber-600">{model.arenaElo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Nexvoro Studio Banner */}
        <NexvoroStudioBanner />
      </main>

      <AutonixFooter />
    </div>
  );
}
