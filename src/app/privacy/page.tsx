import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ShieldCheck, Lock, EyeOff, Server, HardDrive, CheckCircle2, ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy — 100% Client-Side Guarantee | NexKit',
  description: 'Our ironclad commitment to developer privacy: Zero server telemetry, zero storage, zero cookies. All tools execute 100% in your browser.',
  openGraph: {
    title: 'NexKit Privacy Manifesto',
    description: '100% Client-Side Private developer micro-tools.',
    url: 'https://nexkit.dev/privacy',
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Back Link */}
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-cyan-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>
        </div>

        {/* Header */}
        <div className="rounded-3xl crystal-card p-6 sm:p-10 mb-10 border border-emerald-500/30 bg-gradient-to-br from-emerald-950/30 via-[#060b14]/70 to-[#07112a]/50">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 text-xs font-mono mb-4">
            <ShieldCheck className="w-4 h-4" />
            <span>Strict Zero-Telemetry Architecture</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-3">
            100% Client-Side Privacy Policy
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
            At NexKit, privacy is not a checkbox or legal disclaimer—it is the foundational engineering principle upon which our entire platform is architected.
          </p>
        </div>

        {/* Core Guarantees */}
        <div className="space-y-6 text-sm text-slate-300 leading-relaxed">
          <div className="p-6 rounded-2xl crystal-card border border-white/10 space-y-3">
            <div className="flex items-center gap-2.5 text-base font-bold text-white">
              <Lock className="w-5 h-5 text-emerald-400" />
              <h3>1. Zero Server-Side Payload Ingestion</h3>
            </div>
            <p>
              When you paste JSON documents, JWT tokens, environment variables, or private API contracts into NexKit tools, that data is <strong>never transmitted across any network socket</strong>. All parsing, schema generation, decoding, and regex evaluation occur strictly inside your local browser tab.
            </p>
          </div>

          <div className="p-6 rounded-2xl crystal-card border border-white/10 space-y-3">
            <div className="flex items-center gap-2.5 text-base font-bold text-white">
              <EyeOff className="w-5 h-5 text-cyan-400" />
              <h3>2. No Third-Party Tracking or Profiling</h3>
            </div>
            <p>
              NexKit does not employ invasive advertising trackers, behavioral session recording tools (such as Hotjar or FullStory), or cross-site fingerprinting scripts. We do not sell, monetize, or harvest user telemetry.
            </p>
          </div>

          <div className="p-6 rounded-2xl crystal-card border border-white/10 space-y-3">
            <div className="flex items-center gap-2.5 text-base font-bold text-white">
              <HardDrive className="w-5 h-5 text-blue-400" />
              <h3>3. Local Browser Storage Only</h3>
            </div>
            <p>
              Any state persistence (such as your chosen visual theme, favorite tools, or recent local drafts) is saved exclusively within your browser&apos;s HTML5 `localStorage`. You can purge this at any time by clearing your browser cache.
            </p>
          </div>

          <div className="p-6 rounded-2xl crystal-card border border-white/10 space-y-3">
            <div className="flex items-center gap-2.5 text-base font-bold text-white">
              <CheckCircle2 className="w-5 h-5 text-purple-400" />
              <h3>4. Offline Verification</h3>
            </div>
            <p>
              You can verify our privacy guarantee yourself: load NexKit, open your browser developer tools (F12) to the Network tab, disconnect your internet connection, and execute any micro-tool. All utilities continue to function without emitting any HTTP requests.
            </p>
          </div>
        </div>

        <div className="mt-12 text-center text-xs text-slate-400 font-mono">
          Last revised: October 2026 • NexKit Labs Privacy &amp; Security Engineering
        </div>
      </main>

      <Footer />
    </div>
  );
}
