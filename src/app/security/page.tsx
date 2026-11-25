import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { AutonixNavbar } from '@/components/autonix/AutonixNavbar';
import { AutonixFooter } from '@/components/autonix/AutonixFooter';
import { NexvoroStudioBanner } from '@/components/autonix/NexvoroStudioBanner';
import {
  ShieldCheck,
  Lock,
  EyeOff,
  Server,
  HardDrive,
  CheckCircle2,
  ArrowLeft,
  FileCheck,
  Cpu,
  Terminal,
  AlertTriangle,
  Mail,
  Zap,
  Globe2,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Security & Compliance Architecture — 100% Client-Side',
  description:
    'Comprehensive enterprise security audit and compliance posture for NexKit: Zero-telemetry execution, local browser V8 sandbox, GDPR, HIPAA and SOC 2 alignment.',
  alternates: {
    canonical: 'https://nexkit.dev/security',
  },
  openGraph: {
    title: 'NexKit Security & Compliance Architecture',
    description: '100% Client-Side Private, Zero-Telemetry Developer Infrastructure.',
    url: 'https://nexkit.dev/security',
  },
};

export default function SecurityPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://nexkit.dev/security#page',
        name: 'Security & Compliance Architecture — NexKit',
        description: 'Comprehensive enterprise security audit and compliance posture for NexKit: Zero-telemetry execution, local browser V8 sandbox, GDPR, HIPAA and SOC 2 alignment.',
        url: 'https://nexkit.dev/security',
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
            name: 'Security & Compliance',
            item: 'https://nexkit.dev/security',
          },
        ],
      },
    ],
  };
  const complianceFrameworks = [
    {
      framework: 'GDPR (EU 2016/679)',
      status: 'Compliant by Architecture',
      description:
        'Because zero personal data, IP addresses, or payloads are transmitted or stored on remote servers, no cross-border data transfer or data processor agreements are required.',
      badge: 'Zero PII Ingestion',
    },
    {
      framework: 'HIPAA Safe Harbor',
      status: 'Safe for Sanitization',
      description:
        'Healthcare developers and data engineers can safely use NexKit PII Redactor and JSON tools to sanitize schemas directly inside their local environment before touching cloud APIs.',
      badge: 'Zero PHI Transmission',
    },
    {
      framework: 'SOC 2 Type II Alignment',
      status: 'Zero Cloud Storage Risk',
      description:
        'Traditional cloud tool risks (S3 bucket misconfigurations, data lake leaks, unauthorized employee access) are mathematically eliminated since NexKit operates without cloud persistence.',
      badge: 'Zero Multi-Tenant DB',
    },
    {
      framework: 'ISO / IEC 27001',
      status: 'Zero-Trust Principle',
      description:
        'Strict adherence to zero-trust principles: Client-side compute, isolated Web Workers, and cryptographic memory disposal on tab closure.',
      badge: 'Ephemeral Memory',
    },
  ];

  const architecturalPillars = [
    {
      icon: Cpu,
      title: 'Local V8 Browser Sandbox',
      desc: 'All token optimization, schema inference, regex compilation, and cryptographic hashing run exclusively inside your browser’s local JavaScript sandbox or Web Workers. No remote servers ever execute your code.',
    },
    {
      icon: EyeOff,
      title: 'Zero Outbound Telemetry',
      desc: 'We do not capture keyboard strokes, payload text, variable values, or AST structures. Third-party session recording trackers (Hotjar, FullStory) are strictly prohibited across the entire platform.',
    },
    {
      icon: Lock,
      title: 'Ephemeral BYOK Memory Lifecycle',
      desc: 'Bring-Your-Own-Key (BYOK) multi-AI credentials are kept in transient React component state. They are never committed to cookies, localStorage, or remote telemetry endpoints, and vanish on page refresh.',
    },
    {
      icon: Server,
      title: 'Zero Data-at-Rest Footprint',
      desc: 'NexKit does not own or maintain multi-tenant user databases for developer payloads. There are no relational tables or object buckets holding your company’s internal schemas or proprietary code.',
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
        {/* Breadcrumb / Back */}
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-slate-600 hover:text-[#111827] px-3.5 py-2 rounded-full bg-white border border-[#e5e4df] shadow-xs hover:border-slate-300 transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>← Return to Home</span>
          </Link>

          <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Live Compliance Status: Verified 100% Client-Side
          </span>
        </div>

        {/* Hero Banner with 3D Security Shield */}
        <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#e5e4df] shadow-xs relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ffedd5] text-[#c2410c] border border-[#fed7aa] text-xs font-mono font-semibold shadow-xs">
              <ShieldCheck className="w-4 h-4 text-[#ea580c]" />
              <span>ENTERPRISE SECURITY &amp; COMPLIANCE POSTURE</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#111827] tracking-tight">
              Zero-Trust Architecture. <br />
              Zero Server Footprint.
            </h1>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              The safest way to protect proprietary tokens, database credentials, confidential schemas, and customer PII is to <strong>never transmit them over a network</strong>. NexKit executes 100% inside your local browser tab.
            </p>
          </div>

          <div className="w-32 h-32 md:w-40 md:h-40 shrink-0 mx-auto md:mx-0 p-3 rounded-3xl bg-[#faf9f6] border border-[#e5e4df] flex items-center justify-center shadow-xs">
            <Image
              src="/assets/3d/security-shield.png"
              alt="NexKit Zero-Trust Security Shield"
              width={144}
              height={144}
              priority
              sizes="(max-width: 768px) 128px, 144px"
              className="w-full h-full object-contain drop-shadow-md"
            />
          </div>
        </div>

        {/* 4 Architectural Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {architecturalPillars.map((pillar) => (
            <div
              key={pillar.title}
              className="p-6 rounded-2xl bg-white border border-[#e5e4df] shadow-xs space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-[#ff5722]">
                <pillar.icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#111827]">{pillar.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>

        {/* Compliance Matrix */}
        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#e5e4df] shadow-xs space-y-6">
          <div>
            <span className="text-[11px] font-mono font-semibold text-[#ff5722] uppercase tracking-wider">
              Regulatory Alignment
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#111827] tracking-tight mt-1">
              Global Compliance Frameworks
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              How NexKit’s client-side computing paradigm solves enterprise regulatory challenges by design.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {complianceFrameworks.map((cf) => (
              <div
                key={cf.framework}
                className="p-5 rounded-2xl bg-[#faf9f6] border border-[#e5e4df] flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-bold text-[#111827]">{cf.framework}</h4>
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                      {cf.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{cf.description}</p>
                </div>
                <div className="pt-2 border-t border-[#e5e4df]">
                  <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">
                    Architecture guarantee: {cf.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Developer Self-Verification Guide */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#111827] text-white shadow-md space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#ff5722]">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                How to Independently Verify Zero Network Transmission
              </h3>
              <p className="text-xs text-slate-400">
                Don’t take our word for it. Inspect our execution in real-time with your browser developer tools.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
              <span className="text-[#ff5722] font-bold">STEP 01</span>
              <p className="text-slate-300 font-sans leading-relaxed">
                Open Chrome / Firefox / Safari DevTools by pressing <kbd className="px-1.5 py-0.5 rounded bg-black/50 border border-white/20">F12</kbd> or <kbd className="px-1.5 py-0.5 rounded bg-black/50 border border-white/20">⌘ + Option + I</kbd>.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
              <span className="text-[#ff5722] font-bold">STEP 02</span>
              <p className="text-slate-300 font-sans leading-relaxed">
                Switch to the <strong>Network</strong> tab and filter by <strong>Fetch/XHR</strong>. Check &ldquo;Preserve log&rdquo;.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
              <span className="text-[#ff5722] font-bold">STEP 03</span>
              <p className="text-slate-300 font-sans leading-relaxed">
                Paste any confidential JSON, format PII, or run token calculations. Observe <strong>zero outgoing network calls</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* Vulnerability Reporting & Bug Bounty */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#e5e4df] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-left">
            <h4 className="text-base font-bold text-[#111827]">
              Responsible Vulnerability Disclosure &amp; Bug Bounty
            </h4>
            <p className="text-xs text-slate-600 max-w-xl leading-relaxed">
              Have you discovered a potential security flaw or unexpected network behavior? We adhere to responsible disclosure protocols and reward security researchers.
            </p>
          </div>

          <Link
            href="/contact?subject=Security+Vulnerability+Report"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111827] text-white text-xs font-semibold hover:bg-black transition-all shrink-0 shadow-xs"
          >
            <Mail className="w-3.5 h-3.5 text-[#ff5722]" />
            <span>Contact Security Team</span>
          </Link>
        </div>

        {/* Nexvoro Studio Banner */}
        <NexvoroStudioBanner />
      </main>

      <AutonixFooter />
    </div>
  );
}
