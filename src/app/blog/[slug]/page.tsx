import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { AutonixNavbar } from '@/components/autonix/AutonixNavbar';
import { AutonixFooter } from '@/components/autonix/AutonixFooter';
import { NexvoroStudioBanner } from '@/components/autonix/NexvoroStudioBanner';
import { BLOG_POSTS } from '@/data/blog';
import { ArrowLeft, Clock, Calendar, ArrowRight } from 'lucide-react';

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return { title: 'Article Not Found — NexKit Blog' };
  }

  return {
    title: `${post.title} — NexKit Blog`,
    description: post.summary,
    alternates: {
      canonical: `https://nexkit.dev/blog/${slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.summary,
      url: `https://nexkit.dev/blog/${slug}`,
      siteName: 'NexKit',
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author.name],
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.summary,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 2);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `https://nexkit.dev/blog/${slug}#article`,
        headline: post.title,
        description: post.summary,
        url: `https://nexkit.dev/blog/${slug}`,
        datePublished: post.publishedAt,
        author: {
          '@type': 'Organization',
          name: post.author.name,
        },
        publisher: {
          '@type': 'Organization',
          name: 'NexKit',
          url: 'https://nexkit.dev',
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `https://nexkit.dev/blog/${slug}`,
        },
        keywords: post.tags.join(', '),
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
            name: 'Blog',
            item: 'https://nexkit.dev/blog',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: post.title,
            item: `https://nexkit.dev/blog/${slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#f4f3f0] text-[#111827] selection:bg-[#ff5722]/20 selection:text-[#ff5722]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AutonixNavbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        {/* Back Link */}
        <div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-slate-600 hover:text-[#111827] px-3.5 py-2 rounded-full bg-white border border-[#e5e4df] shadow-xs hover:border-slate-300 transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>← Back to All Publications</span>
          </Link>
        </div>

        {/* Article Header Card */}
        <header className="rounded-3xl bg-white p-6 sm:p-10 border border-[#e5e4df] shadow-xs space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-500">
            <span className="px-3 py-1 rounded-full bg-[#ffedd5] text-[#c2410c] border border-[#fed7aa] font-semibold">
              {post.category}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {post.publishedAt}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#111827] leading-tight">
            {post.title}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
            {post.summary}
          </p>

          <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-slate-100 text-[#111827] flex items-center justify-center text-sm font-bold">
                {post.author.avatar}
              </span>
              <div>
                <p className="text-xs font-bold text-[#111827]">{post.author.name}</p>
                <p className="text-[11px] text-slate-500 font-mono">{post.author.role}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="hidden sm:inline-block text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </header>

        {/* Article Body */}
        <article className="rounded-3xl bg-white p-6 sm:p-10 border border-[#e5e4df] shadow-xs space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
          {post.content.map((paragraph, idx) => (
            <p key={idx} className="leading-relaxed">
              {paragraph}
            </p>
          ))}
        </article>

        {/* Related Articles */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold text-[#111827]">Read Next</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {otherPosts.map((other) => (
              <Link
                key={other.slug}
                href={`/blog/${other.slug}`}
                className="p-5 rounded-2xl bg-white border border-[#e5e4df] hover:border-[#ff5722]/50 hover:shadow-md transition-all group flex flex-col justify-between shadow-xs"
              >
                <div>
                  <span className="text-[10px] font-mono font-semibold text-[#c2410c] px-2 py-0.5 rounded-full bg-[#ffedd5]">
                    {other.category}
                  </span>
                  <h4 className="text-sm font-bold text-[#111827] group-hover:text-[#ff5722] transition-colors mt-2">
                    {other.title}
                  </h4>
                </div>
                <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>{other.readTime}</span>
                  <span className="text-[#ff5722] inline-flex items-center gap-1 font-bold">
                    Read <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Nexvoro Studio Banner */}
        <NexvoroStudioBanner />
      </main>

      <AutonixFooter />
    </div>
  );
}
