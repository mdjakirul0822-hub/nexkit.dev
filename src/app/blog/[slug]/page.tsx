import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BLOG_POSTS } from '@/data/blog';
import { ArrowLeft, Clock, Calendar, Tag, Share2, Sparkles, ArrowRight } from 'lucide-react';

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
    openGraph: {
      title: post.title,
      description: post.summary,
      url: `https://nexkit.dev/blog/${slug}`,
      siteName: 'NexKit',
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

  return (
    <div className="min-h-screen text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-cyan-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Publications</span>
          </Link>
        </div>

        {/* Article Header Card */}
        <header className="rounded-3xl crystal-card p-6 sm:p-10 mb-10 border border-cyan-500/30 bg-[#060a14]/80">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-cyan-300 mb-4">
            <span className="px-3 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/40">
              {post.category}
            </span>
            <span className="flex items-center gap-1 text-slate-400">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
            <span className="text-slate-600">•</span>
            <span className="flex items-center gap-1 text-slate-400">
              <Calendar className="w-3.5 h-3.5" />
              {post.publishedAt}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight mb-4">
            {post.title}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            {post.summary}
          </p>

          <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300 text-sm font-bold">
                {post.author.avatar}
              </span>
              <div>
                <p className="text-xs font-bold text-white">{post.author.name}</p>
                <p className="text-[11px] text-slate-400 font-mono">{post.author.role}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="hidden sm:inline-block text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-black/40 text-slate-400 border border-white/5"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </header>

        {/* Article Body */}
        <article className="rounded-3xl crystal-card p-6 sm:p-10 mb-12 border border-white/10 bg-[#060a14]/60 space-y-6 text-sm sm:text-base text-slate-300 leading-relaxed">
          {post.content.map((paragraph, idx) => (
            <p key={idx} className="leading-relaxed">
              {paragraph}
            </p>
          ))}
        </article>

        {/* Related Articles */}
        <section className="mb-12">
          <h3 className="text-lg font-bold text-white mb-4">Read Next</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {otherPosts.map((other) => (
              <Link
                key={other.slug}
                href={`/blog/${other.slug}`}
                className="p-5 rounded-2xl crystal-card hover:border-cyan-500/40 transition-all group flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-mono text-cyan-400">
                    {other.category}
                  </span>
                  <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors mt-1">
                    {other.title}
                  </h4>
                </div>
                <div className="pt-3 mt-3 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
                  <span>{other.readTime}</span>
                  <span className="text-cyan-400 inline-flex items-center gap-1 font-medium">
                    Read <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
