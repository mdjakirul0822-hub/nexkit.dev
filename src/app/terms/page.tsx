import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { AutonixNavbar } from '@/components/autonix/AutonixNavbar';
import { AutonixFooter } from '@/components/autonix/AutonixFooter';
import { NexvoroStudioBanner } from '@/components/autonix/NexvoroStudioBanner';
import { Scale, ArrowLeft, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Terms of Service for using NexKit.dev free developer micro-tools and workstation utilities.',
  alternates: {
    canonical: 'https://nexkit.dev/terms',
  },
  openGraph: {
    title: 'NexKit Terms of Service',
    description: 'Free, permissive terms for commercial and private developer usage.',
    url: 'https://nexkit.dev/terms',
  },
};

export default function TermsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://nexkit.dev/terms#terms',
        name: 'NexKit Terms of Service',
        description: 'Terms of Service for using NexKit.dev free developer micro-tools and workstation utilities.',
        url: 'https://nexkit.dev/terms',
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
            name: 'Terms of Service',
            item: 'https://nexkit.dev/terms',
          },
        ],
      },
    ],
  };

  const termsList = [
    {
      title: '1. Permitted Commercial & Personal Use',
      desc: 'NexKit tools are 100% free to use for hobbyists, independent developers, agencies, and enterprise organizations. You may use all outputs (such as generated TypeScript interfaces, Zod schemas, converted fetch code, formatted markdown, and optimized prompts) in private, open-source, or commercial production products without royalties or attribution requirements.',
    },
    {
      title: '2. Ownership of Generated Output',
      desc: 'You retain 100% intellectual property rights, ownership, and copyright over all code, schemas, and media files generated or transformed using NexKit. NexKit claims zero ownership over your intellectual property or data payloads.',
    },
    {
      title: '3. Client-Side Execution & Privacy',
      desc: 'All tools operate directly within your web browser. NexKit does not store, intercept, or log your input payloads, secret keys, or database credentials on remote servers.',
    },
    {
      title: '4. Acceptable Use Policy',
      desc: 'You agree not to use NexKit to intentionally generate malicious software, orchestrate denial-of-service attacks, conduct unauthorized penetration tests, or compromise network infrastructure.',
    },
    {
      title: '5. Disclaimer of Warranty',
      desc: 'NexKit is provided "as is" without express or implied warranties. While we strive for rigorous accuracy in our AST parsers, schema validators, and cost estimators, developers are advised to verify critical production code prior to deployment.',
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

          <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider hidden sm:inline">
            Legal &amp; Permissive License
          </span>
        </div>

        {/* Hero Card */}
        <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#e5e4df] shadow-xs space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ffedd5] text-[#c2410c] border border-[#fed7aa] text-xs font-mono font-semibold shadow-xs">
            <Scale className="w-3.5 h-3.5 text-[#ea580c]" />
            <span>PERMISSIVE &amp; DEVELOPER-FRIENDLY</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#111827] tracking-tight">
            Terms of Service
          </h1>

          <p className="text-slate-600 text-sm sm:text-base max-w-2xl leading-relaxed">
            By accessing or using NexKit (&quot;nexkit.dev&quot;), you agree to these clear and permissive terms designed to protect both you and the platform.
          </p>
        </div>

        {/* Terms Sections */}
        <div className="space-y-5">
          {termsList.map((term) => (
            <div
              key={term.title}
              className="p-6 sm:p-8 rounded-3xl bg-white border border-[#e5e4df] shadow-xs space-y-2 text-left"
            >
              <h3 className="text-base sm:text-lg font-bold text-[#111827]">
                {term.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {term.desc}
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
