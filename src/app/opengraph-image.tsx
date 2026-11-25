import { ImageResponse } from 'next/og';
import { renderNexKitOgCard } from '@/lib/ogCard';

export const alt = 'NexKit — 26+ Autonomous Developer Tools & AI Workflows';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    renderNexKitOgCard({
      badge: '26+ Developer Micro-Tools • AI Workflows',
      title: 'Fast, 100% Private In-Browser Developer Workstation',
      subtitle:
        'Multi-AI prompt arena, agent cascade routers, token optimizers, JSON-to-Zod compilers, and security auditors with zero server telemetry.',
    }),
    { ...size }
  );
}
