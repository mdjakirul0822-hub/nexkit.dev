import { ImageResponse } from 'next/og';
import { FEATURED_MATCHUPS, getMatchupBySlug, getModelById } from '@/data/aiModels';
import { renderNexKitOgCard } from '@/lib/ogCard';

export const alt = 'NexKit AI Model Comparison';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return FEATURED_MATCHUPS.map((m) => ({ slug: m.slug }));
}

export default async function CompareOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const matchup = getMatchupBySlug(slug);
  const modelA = matchup ? getModelById(matchup.modelAId) : undefined;
  const modelB = matchup ? getModelById(matchup.modelBId) : undefined;

  return new ImageResponse(
    renderNexKitOgCard({
      badge:
        modelA && modelB
          ? `Rank #${modelA.rank} vs Rank #${modelB.rank} • AI Benchmark Audit`
          : 'Frontier AI Model Comparison',
      title: matchup ? matchup.title : 'AI Model Head-to-Head Audit',
      subtitle: matchup
        ? matchup.tagline
        : 'Compare Arena Elo, token pricing, context windows, and routing architecture.',
      footerLeft:
        modelA && modelB
          ? `${modelA.name} (${modelA.arenaElo} Elo) vs ${modelB.name} (${modelB.arenaElo} Elo)`
          : 'Consolidated Arena & Artificial Analysis Index',
      accentPill: 'nexkit.dev/compare',
    }),
    { ...size }
  );
}
