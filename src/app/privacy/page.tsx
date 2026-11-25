import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { AutonixNavbar } from '@/components/autonix/AutonixNavbar';
import { AutonixFooter } from '@/components/autonix/AutonixFooter';
import { NexvoroStudioBanner } from '@/components/autonix/NexvoroStudioBanner';
import {
  ShieldCheck,
  Lock,
  EyeOff,
  Server,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy — 100% Client-Side Guarantee',
  description:
    'Our ironclad commitment to developer privacy: Zero server telemetry, zero storage, zero cookies. All tools execute 100% in your browser.',
  alternates: {
    canonical: 'https://nexkit.dev/privacy',
  },
  openGraph: {
    title: 'NexKit Privacy Manifesto',
    description: '100% Client-Side Private developer micro-tools.',
    url: 'https://nexkit.dev/privacy',
  },
};

export default function PrivacyPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://nexkit.dev/privacy#policy',
        name: 'NexKit Privacy Policy & Manifesto',
        description: 'Our ironclad commitment to developer privacy: Zero server telemetry, zero storage, zero cookies.',
        url: 'https://nexkit.dev/privacy',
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
            name: 'Privacy Policy',
            item: 'https://nexkit.dev/privacy',
          },
        ],
      },
    ],
  };

  const privacyPoints = [
    {
      icon: Lock,
      title: '1. Zero Server-Side Payload Ingestion',
      desc: 'When you paste JSON documents, JWT tokens, environment variables, or private API contracts into NexKit tools, that data is never transmitted across any network socket. All parsing, schema generation, decoding, and regex evaluation occur strictly inside your local browser tab.',
    },
    {
      icon: EyeOff,
      title: '2. Zero Keystroke & Analytics Tracking',
      desc: 'NexKit does not log keystrokes, clipboard paste events, or generated outputs. We do not use third-party behavioral replay tools (such as Hotjar or FullStory). What happens in your browser stays in your browser.',
    },
    {
      icon: Server,
      title: '3. No Remote Database Storage',
      desc: 'NexKit maintains no cloud database of developer inputs. There is no central server to breach, leak, or subpoena regarding your confidential schemas, prompts, or proprietary architectures.',
    },
    {
      icon: ShieldCheck,
      title: '4. Ephemeral Multi-AI Key Storage',
      desc: 'When using Bring-Your-Own-Key (BYOK) in the Multi-AI Playground, your API keys are stored only in memory for the duration of your session and sent directly to the model provider (Anthropic, Google, OpenAI) via client-side HTTPS. We never see or store your keys.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#f4f3f0] text-[#111827] selection:bg-[#ff5722]/20 selection:text-[#ff5722]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AutonixNavbar />

      <main id="main-content" className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-slate-600 hover:text-[#111827] px-3.5 py-2 rounded-full bg-white border border-[#e5e4df] shadow-xs hover:border-slate-300 transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>← Return to Home</span>
          </Link>

          <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Strict Zero-Telemetry Architecture
          </span>
        </div>

        {/* Header */}
        <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#e5e4df] shadow-xs space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ffedd5] text-[#c2410c] border border-[#fed7aa] text-xs font-mono font-semibold shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-[#ea580c]" />
            <span>100% CLIENT-SIDE PRIVACY MANIFESTO</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#111827] tracking-tight">
            Privacy Policy
          </h1>

          <p className="text-slate-600 text-sm sm:text-base max-w-2xl leading-relaxed">
            At NexKit, privacy is not a marketing checkbox or legal disclaimer—it is the foundational engineering principle upon which our entire platform is built.
          </p>
        </div>

        {/* Core Guarantees */}
        <div className="space-y-5">
          {privacyPoints.map((item) => (
            <div
              key={item.title}
              className="p-6 sm:p-8 rounded-3xl bg-white border border-[#e5e4df] shadow-xs space-y-3 text-left"
            >
              <div className="flex items-center gap-2.5 text-base sm:text-lg font-bold text-[#111827]">
                <item.icon className="w-5 h-5 text-emerald-600 shrink-0" />
                <h3>{item.title}</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center text-xs text-slate-500 font-mono pt-4">
          Last revised: October 2026 • NexKit &amp; Nexvoro Studio
        </div>

        {/* Nexvoro Studio Banner */}
        <NexvoroStudioBanner />
      </main>

      <AutonixFooter />
    </div>
  );
}
