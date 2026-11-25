import { ImageResponse } from 'next/og';
import { BLOG_POSTS } from '@/data/blog';
import { renderNexKitOgCard } from '@/lib/ogCard';

export const alt = 'NexKit Engineering Blog';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export default async function BlogOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  return new ImageResponse(
    renderNexKitOgCard({
      badge: post ? `${post.category} • ${post.readTime}` : 'NexKit Engineering Blog',
      title: post ? post.title : 'NexKit Engineering Insights',
      subtitle: post
        ? post.summary
        : 'Architecture deep dives on client-side privacy, AI agent economics, and web velocity.',
      footerLeft: post ? `${post.author.name} • ${post.publishedAt}` : 'NexKit Engineering',
      accentPill: 'nexkit.dev/blog',
    }),
    { ...size }
  );
}
