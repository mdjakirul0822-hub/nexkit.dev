import { ImageResponse } from 'next/og';
import { TOOLS } from '@/data/tools';
import { renderNexKitOgCard } from '@/lib/ogCard';

export const alt = 'NexKit Developer Micro-Tool';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return TOOLS.map((t) => ({ slug: t.id }));
}

export default async function ToolOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = TOOLS.find((t) => t.id === slug);

  return new ImageResponse(
    renderNexKitOgCard({
      badge: tool?.badge ? `${tool.badge} • Free Browser Utility` : '100% Private Micro-Tool',
      title: tool ? tool.name : 'NexKit Developer Micro-Tool',
      subtitle: tool
        ? tool.description
        : '100% client-side developer utility with zero server telemetry.',
      accentPill: `nexkit.dev/tools/${slug}`,
    }),
    { ...size }
  );
}
