import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { AutonixNavbar } from '@/components/autonix/AutonixNavbar';
import { AutonixFooter } from '@/components/autonix/AutonixFooter';
import { NexvoroStudioBanner } from '@/components/autonix/NexvoroStudioBanner';
import {
  Zap,
  ShieldCheck,
  Cpu,
  Code2,
  Lock,
  ArrowRight,
  Sparkles,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'About NexKit — Zero-Telemetry Developer Workstation',
  description:
    'Learn about NexKit: our 100% client-side privacy philosophy, zero-telemetry architecture, and mission to build the fastest micro-tools for modern developers.',
  alternates: {
    canonical: 'https://nexkit.dev/about',
  },
  openGraph: {
    title: 'About NexKit.dev',
    description: '100% private in-browser developer utilities built for modern web velocity.',
    url: 'https://nexkit.dev/about',
  },
};

export default function AboutPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': 'https://nexkit.dev/about#page',
        name: 'About NexKit Developer Workstation & Architecture',
        description: 'Learn about NexKit: our 100% client-side privacy philosophy, zero-telemetry architecture, and mission to build the fastest micro-tools for modern developers.',
        url: 'https://nexkit.dev/about',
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
            name: 'About',
            item: 'https://nexkit.dev/about',
          },
        ],
      },
    ],
  };

  const principles = [
    {
      image3d: '/assets/3d/security-shield.png',
      title: '100% Browser-Local Privacy',
      description:
        'Zero data is sent to external cloud servers. Your JSON, auth tokens, database credentials, and business schemas execute exclusively within your local browser sandbox.',
    },
    {
      image3d: '/assets/3d/speed-rocket.png',
      title: 'Sub-Millisecond Execution',
      description:
        'By removing round-trip API network delays, transformations compile in under 0.2ms. Your typing triggers immediate AST parsing and schema validation.',
    },
    {
      image3d: '/assets/3d/ai-brain.png',
      title: 'Zero Barrier & 100% Free',
      description:
        'No email walls, no subscriptions, no gated functionality. Open your browser and immediately begin converting, debugging, and testing AI prompts.',
    },
    {
      image3d: '/assets/3d/code-programming.png',
      title: 'Wasm & Web Worker Engine',
      description:
        'Heavy cryptographic checksums, image compression, and recursive schema inference run on isolated background threads, ensuring a silky smooth 60fps UI.',
    },
  ];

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
            Engineering &amp; Philosophy
          </span>
        </div>

        {/* Hero Section */}
        <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#e5e4df] shadow-xs relative overflow-hidden space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ffedd5] text-[#c2410c] border border-[#fed7aa] text-xs font-mono font-semibold shadow-xs">
            <Zap className="w-3.5 h-3.5 text-[#ea580c]" />
            <span>PHILOSOPHY &amp; MISSION</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#111827] tracking-tight leading-tight">
            Built for Developers Who Value <br />
            Speed, Privacy &amp; Simplicity.
          </h1>

          <p className="text-slate-600 text-sm sm:text-base max-w-3xl leading-relaxed">
            NexKit is an autonomous developer workstation and client-side micro-tool platform designed to eliminate workflow friction. We replace insecure, bloated ad-ridden utility sites with a unified, high-performance, and 100% private workspace.
          </p>
        </div>

        {/* 4 Core Pillars with 3D Icons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {principles.map((item) => (
            <div
              key={item.title}
              className="p-6 sm:p-8 rounded-3xl bg-white border border-[#e5e4df] shadow-xs hover:shadow-md hover:-translate-y-1 transition-all group space-y-4"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#faf9f6] border border-[#e5e4df] p-2 flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
                <Image
                  src={item.image3d}
                  alt={item.title}
                  width={48}
                  height={48}
                  sizes="48px"
                  className="w-full h-full object-contain drop-shadow-sm"
                />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#111827] group-hover:text-[#ff5722] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Architecture & Tech Stack Card */}
        <div className="rounded-3xl p-8 sm:p-10 bg-[#111827] text-white shadow-md space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono text-[#ff5722]">
            <Code2 className="w-4 h-4" />
            <span>UNDER THE HOOD</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Next-Generation Client-Side Stack
          </h2>

          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-3xl">
            NexKit is built with cutting-edge web technologies to guarantee maximum compilation velocity, zero memory leaks, and crystal-clear visual aesthetics:
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-xs">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <span className="text-[#ff5722] font-bold block text-sm">Next.js 16</span>
              <span className="text-slate-400 text-[11px] mt-1 block">Turbopack App Router</span>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <span className="text-blue-400 font-bold block text-sm">React 19</span>
              <span className="text-slate-400 text-[11px] mt-1 block">Concurrent Prerender</span>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <span className="text-emerald-400 font-bold block text-sm">Tailwind CSS v4</span>
              <span className="text-slate-400 text-[11px] mt-1 block">Porcelain Design System</span>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <span className="text-purple-400 font-bold block text-sm">WebAssembly</span>
              <span className="text-slate-400 text-[11px] mt-1 block">Client Edge Sandboxing</span>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center p-8 sm:p-12 rounded-3xl bg-white border border-[#e5e4df] shadow-xs space-y-4">
          <h3 className="text-2xl font-black text-[#111827]">
            Explore All 26+ Developer Micro-Tools
          </h3>
          <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Everything is 100% free and ready to use without an account. Start supercharging your development workflow today.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/tools"
              className="px-6 py-2.5 rounded-full font-semibold text-xs text-white bg-[#111827] hover:bg-black transition-all shadow-sm flex items-center gap-2"
            >
              <span>Explore All Tools</span>
              <ArrowRight className="w-4 h-4 text-[#ff5722]" />
            </Link>
            <Link
              href="/"
              className="px-6 py-2.5 rounded-full font-semibold text-xs text-slate-700 bg-white border border-[#e5e4df] hover:border-slate-300 transition-all shadow-xs"
            >
              Return Home
            </Link>
          </div>
        </div>

        {/* Nexvoro Studio Banner */}
        <NexvoroStudioBanner />
      </main>

      <AutonixFooter />
    </div>
  );
}
