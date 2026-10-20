import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Zap, ShieldCheck, Cpu, Code2, Lock, ArrowRight, Heart, Users, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About — NexKit Developer Workstation & Architecture',
  description: 'Learn about NexKit: our 100% client-side privacy philosophy, zero-telemetry architecture, and mission to build the fastest micro-tools for modern developers.',
  openGraph: {
    title: 'About NexKit.dev',
    description: '100% private in-browser developer utilities built for modern web velocity.',
    url: 'https://nexkit.dev/about',
  },
};

export default function AboutPage() {
  const principles = [
    {
      icon: ShieldCheck,
      color: 'text-emerald-400 bg-emerald-950/60 border-emerald-500/30',
      title: '100% Browser-Local Privacy',
      description: 'Zero data is sent to external cloud servers. Your JSON, auth tokens, database credentials, and business schemas execute exclusively within your local browser sandbox.',
    },
    {
      icon: Zap,
      color: 'text-cyan-400 bg-cyan-950/60 border-cyan-500/30',
      title: 'Sub-Millisecond Execution',
      description: 'By removing round-trip API network delays, transformations compile in under 0.2ms. Your typing triggers immediate AST parsing and schema validation.',
    },
    {
      icon: Lock,
      color: 'text-blue-400 bg-blue-950/60 border-blue-500/30',
      title: 'Zero Barrier & No Signup',
      description: 'No email walls, no subscriptions for core tools, no gated functionality. Open your browser and immediately begin converting, debugging, and building.',
    },
    {
      icon: Cpu,
      color: 'text-purple-400 bg-purple-950/60 border-purple-500/30',
      title: 'Wasm & Web Worker Engine',
      description: 'Heavy cryptographic checksums, image compression, and recursive schema inference run on isolated background threads, ensuring a silky smooth 60fps UI.',
    },
  ];

  return (
    <div className="min-h-screen text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        
        {/* Hero Section */}
        <div className="text-left mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-4">
            <Zap className="w-3.5 h-3.5" />
            <span>Developer Tools for Modern Web</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
            Built for Developers Who Value{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400">
              Speed, Privacy &amp; Simplicity
            </span>
          </h1>

          <p className="mt-4 text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
            NexKit is an autonomous developer workstation and micro-tool platform designed to eliminate workflow friction. We replace insecure, bloated ad-ridden utility sites with a unified, high-performance crystal glass workspace.
          </p>
        </div>

        {/* 4 Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {principles.map((item) => (
            <div
              key={item.title}
              className="p-6 sm:p-8 rounded-3xl crystal-card border border-white/10 hover:border-cyan-500/40 transition-all duration-300 group"
            >
              <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center mb-5 ${item.color} group-hover:scale-105 transition-transform`}>
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Architecture & Tech Stack Card */}
        <div className="rounded-3xl crystal-card p-8 sm:p-10 mb-16 border border-cyan-500/25 bg-gradient-to-br from-[#060b18]/80 via-[#07112a]/60 to-[#0e0722]/80 shadow-2xl">
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-3">
            <Code2 className="w-4 h-4" />
            <span>Under The Hood</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
            Next-Generation Web Stack
          </h2>

          <p className="text-slate-300 text-sm leading-relaxed mb-6 max-w-3xl">
            NexKit is built with cutting-edge web technologies to guarantee maximum compilation velocity, zero memory leaks, and crystal-clear visual aesthetics:
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-xs">
            <div className="p-4 rounded-2xl bg-black/40 border border-white/10">
              <span className="text-cyan-400 font-bold block text-sm">Next.js 16</span>
              <span className="text-slate-400 text-[11px] mt-1 block">Turbopack App Router</span>
            </div>
            <div className="p-4 rounded-2xl bg-black/40 border border-white/10">
              <span className="text-blue-400 font-bold block text-sm">React 19</span>
              <span className="text-slate-400 text-[11px] mt-1 block">Concurrent Prerender</span>
            </div>
            <div className="p-4 rounded-2xl bg-black/40 border border-white/10">
              <span className="text-emerald-400 font-bold block text-sm">Tailwind CSS v4</span>
              <span className="text-slate-400 text-[11px] mt-1 block">Crystal Glass System</span>
            </div>
            <div className="p-4 rounded-2xl bg-black/40 border border-white/10">
              <span className="text-purple-400 font-bold block text-sm">WebAssembly</span>
              <span className="text-slate-400 text-[11px] mt-1 block">Client Edge Sandboxing</span>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center p-8 sm:p-12 rounded-3xl crystal-card border border-white/10 bg-[#060a14]/60">
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
            Explore All 12+ Developer Micro-Tools
          </h3>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto mb-6">
            Everything is 100% free and ready to use without an account. Start supercharging your development workflow today.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/tools"
              className="px-6 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 shadow-[0_0_20px_rgba(99,102,241,0.5)] hover:scale-105 transition-all flex items-center gap-2"
            >
              <span>Explore All Tools</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/"
              className="px-5 py-2.5 rounded-xl font-medium text-xs sm:text-sm text-slate-300 crystal-input hover:text-white transition-all"
            >
              Return Home
            </Link>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
