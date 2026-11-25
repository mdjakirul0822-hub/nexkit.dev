import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { AutonixNavbar } from '@/components/autonix/AutonixNavbar';
import { AutonixFooter } from '@/components/autonix/AutonixFooter';
import { NexvoroStudioBanner } from '@/components/autonix/NexvoroStudioBanner';
import { BLOG_POSTS } from '@/data/blog';
import { ArrowRight, Clock, Sparkles, ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Engineering Blog & Developer Insights',
  description:
    'Technical articles, privacy architecture deep dives, AI agent cost modeling, and modern web development workflows from the NexKit team.',
  alternates: {
    canonical: 'https://nexkit.dev/blog',
  },
  openGraph: {
    title: 'NexKit Engineering Blog',
    description: 'Insights on 100% private client-side dev tools, AI agent architectures, and web productivity.',
    url: 'https://nexkit.dev/blog',
  },
};

export default function BlogIndexPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': 'https://nexkit.dev/blog#blog',
        name: 'NexKit Engineering & Developer Insights',
        description: 'Technical articles, privacy architecture deep dives, AI agent cost modeling, and modern web development workflows from the NexKit team.',
        url: 'https://nexkit.dev/blog',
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

      <main id="main-content" className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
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
            Engineering &amp; Research Publications
          </span>
        </div>

        {/* Header */}
        <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#e5e4df] shadow-xs space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ffedd5] text-[#c2410c] border border-[#fed7aa] text-xs font-mono font-semibold shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#ea580c]" />
            <span>NEXKIT ENGINEERING PUBLICATIONS</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#111827] tracking-tight">
            Developer Insights &amp; Architecture Deep Dives
          </h1>

          <p className="text-slate-600 text-sm sm:text-base max-w-2xl leading-relaxed">
            Practical guides on client-side security, AI agent cost engineering, Turbopack performance, and high-velocity developer micro-tools.
          </p>
        </div>

        {/* Featured Post (Post 0) */}
        {BLOG_POSTS[0] && (
          <div>
            <Link
              href={`/blog/${BLOG_POSTS[0].slug}`}
              className="block group rounded-3xl bg-white border border-[#e5e4df] hover:border-[#ff5722]/50 p-6 sm:p-10 shadow-xs hover:shadow-lg transition-all duration-300"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-500 mb-4">
                <span className="px-2.5 py-0.5 rounded-full bg-[#ffedd5] text-[#c2410c] border border-[#fed7aa] font-semibold text-[11px]">
                  Featured
                </span>
                <span className="font-semibold text-slate-700">{BLOG_POSTS[0].category}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {BLOG_POSTS[0].readTime}
                </span>
                <span>•</span>
                <span>{BLOG_POSTS[0].publishedAt}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-[#111827] group-hover:text-[#ff5722] transition-colors leading-tight mb-3">
                {BLOG_POSTS[0].title}
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl mb-6">
                {BLOG_POSTS[0].summary}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-slate-100 text-[#111827] flex items-center justify-center font-bold text-xs">
                    {BLOG_POSTS[0].author.avatar}
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#111827]">
                      {BLOG_POSTS[0].author.name}
                    </p>
                    <p className="text-[10px] text-slate-500 font-mono">
                      {BLOG_POSTS[0].author.role}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ff5722] group-hover:translate-x-1 transition-transform">
                  Read Article <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          </div>
        )}

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_POSTS.slice(1).map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="flex flex-col justify-between p-6 rounded-3xl bg-white border border-[#e5e4df] hover:border-[#ff5722]/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-semibold">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] text-slate-500">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#111827] group-hover:text-[#ff5722] transition-colors leading-snug mb-2">
                  {post.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 mb-4">
                  {post.summary}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-100 text-slate-600"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-slate-500 font-mono">
                    {post.publishedAt}
                  </span>
                  <span className="text-[#ff5722] font-bold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    Read <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Nexvoro Studio Banner */}
        <NexvoroStudioBanner />
      </main>

      <AutonixFooter />
    </div>
  );
}
