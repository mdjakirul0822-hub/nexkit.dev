import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BLOG_POSTS } from '@/data/blog';
import { ArrowRight, BookOpen, Clock, Tag, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Blog — NexKit Engineering & Developer Insights',
  description: 'Technical articles, privacy architecture deep dives, AI agent cost modeling, and modern web development workflows from the NexKit team.',
  openGraph: {
    title: 'NexKit Engineering Blog',
    description: 'Insights on 100% private client-side dev tools, AI agent architectures, and web productivity.',
    url: 'https://nexkit.dev/blog',
  },
};

export default function BlogIndexPage() {
  return (
    <div className="min-h-screen text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Header */}
        <div className="text-left mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>NexKit Engineering Publications</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
            Developer Insights &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              Architecture Deep Dives
            </span>
          </h1>
          <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            Practical guides on client-side security, AI agent cost engineering, Turbopack performance, and high-velocity developer micro-tools.
          </p>
        </div>

        {/* Featured Post (Post 0) */}
        {BLOG_POSTS[0] && (
          <div className="mb-12">
            <Link
              href={`/blog/${BLOG_POSTS[0].slug}`}
              className="block group rounded-3xl crystal-card p-6 sm:p-10 border border-cyan-500/30 hover:border-cyan-400/60 transition-all duration-300 bg-gradient-to-br from-blue-950/40 via-[#060b18]/60 to-purple-950/40 relative overflow-hidden"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-cyan-300 mb-4">
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-950/70 border border-cyan-500/40">
                  Featured
                </span>
                <span>{BLOG_POSTS[0].category}</span>
                <span className="text-slate-600">•</span>
                <span className="flex items-center gap-1 text-slate-400">
                  <Clock className="w-3.5 h-3.5" />
                  {BLOG_POSTS[0].readTime}
                </span>
                <span className="text-slate-600">•</span>
                <span className="text-slate-400">{BLOG_POSTS[0].publishedAt}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white group-hover:text-cyan-300 transition-colors leading-tight mb-3">
                {BLOG_POSTS[0].title}
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl mb-6">
                {BLOG_POSTS[0].summary}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300 text-xs font-bold">
                    {BLOG_POSTS[0].author.avatar}
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-white">
                      {BLOG_POSTS[0].author.name}
                    </p>
                    <p className="text-[10px] text-slate-400 font-mono">
                      {BLOG_POSTS[0].author.role}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 group-hover:translate-x-1 transition-transform">
                  Read Article <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          </div>
        )}

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {BLOG_POSTS.slice(1).map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="flex flex-col justify-between p-6 rounded-3xl crystal-card hover:border-cyan-500/50 transition-all duration-300 group"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-3">
                  <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-cyan-300 text-[11px]">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1 text-[11px]">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug mb-2">
                  {post.title}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed line-clamp-3 mb-4">
                  {post.summary}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/40 text-slate-400 border border-white/5"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-slate-400 font-mono">
                    {post.publishedAt}
                  </span>
                  <span className="text-cyan-400 font-medium group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    Read <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
