import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { AutonixNavbar } from '@/components/autonix/AutonixNavbar';
import { AutonixFooter } from '@/components/autonix/AutonixFooter';
import { NexvoroStudioBanner } from '@/components/autonix/NexvoroStudioBanner';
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
    alternates: {
      canonical: `https://nexkit.dev/compare/${slug}`,
    },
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

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `https://nexkit.dev/compare/${slug}#webpage`,
        name: matchup.title,
        description: matchup.tagline,
        url: `https://nexkit.dev/compare/${slug}`,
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
            name: 'Model Comparisons',
            item: 'https://nexkit.dev/compare',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: matchup.title,
            item: `https://nexkit.dev/compare/${slug}`,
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

      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
          <Link href="/" className="hover:text-black transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link href="/compare" className="hover:text-black transition-colors">
            Compare Hub
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-[#111827] font-semibold truncate">{matchup.title}</span>
        </div>

        {/* Back Link */}
        <div>
          <Link
            href="/compare"
            className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-slate-600 hover:text-[#111827] px-3.5 py-2 rounded-full bg-white border border-[#e5e4df] shadow-xs hover:border-slate-300 transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>← Back to All Comparisons</span>
          </Link>
        </div>

        {/* Interactive Comparison Client Component */}
        <CompareDetailClient matchup={matchup} modelA={modelA} modelB={modelB} />

        {/* Nexvoro Studio Banner */}
        <NexvoroStudioBanner />
      </main>

      <AutonixFooter />
    </div>
  );
}
