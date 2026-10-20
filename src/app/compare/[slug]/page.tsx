import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FEATURED_MATCHUPS, getMatchupBySlug, getModelById } from '@/data/aiModels';
import { CompareDetailClient } from './CompareDetailClient';
import { ChevronRight, ArrowLeft } from 'lucide-react';

export async function generateStaticParams() {
  return FEATURED_MATCHUPS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const matchup = getMatchupBySlug(slug);

  if (!matchup) {
    return { title: 'Matchup Not Found — NexKit' };
  }

  const modelA = getModelById(matchup.modelAId);
  const modelB = getModelById(matchup.modelBId);

  return {
    title: `${matchup.title} — Comprehensive AI Benchmark & Pricing Audit | NexKit.dev`,
    description: `${matchup.tagline} Compare ${modelA?.name} vs ${modelB?.name} on Arena Elo, coding benchmarks, output velocity, and token economics.`,
    keywords: [
      matchup.slug.replace(/-/g, ' '),
      modelA?.name || '',
      modelB?.name || '',
      'ai model comparison',
      'arena leaderboard',
      'token pricing audit',
      'nexkit',
    ],
    openGraph: {
      title: `${matchup.title} — NexKit.dev`,
      description: matchup.tagline,
      url: `https://nexkit.dev/compare/${slug}`,
      siteName: 'NexKit',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${matchup.title} — NexKit.dev`,
      description: matchup.tagline,
    },
  };
}

export default async function CompareSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const matchup = getMatchupBySlug(slug);

  if (!matchup) {
    notFound();
  }

  const modelA = getModelById(matchup.modelAId);
  const modelB = getModelById(matchup.modelBId);

  if (!modelA || !modelB) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
          <Link href="/compare" className="hover:text-white transition-colors">
            Compare Hub
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
          <span className="text-cyan-300 font-medium truncate">{matchup.title}</span>
        </div>

        {/* Back Link */}
        <div>
          <Link
            href="/compare"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Comparisons</span>
          </Link>
        </div>

        {/* Interactive Comparison Client Component */}
        <CompareDetailClient matchup={matchup} modelA={modelA} modelB={modelB} />
      </main>

      <Footer />
    </div>
  );
}
