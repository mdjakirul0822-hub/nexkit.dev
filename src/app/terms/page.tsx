import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FileText, Check, ArrowLeft, Scale } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms of Service — NexKit',
  description: 'Terms of Service for using NexKit.dev free developer micro-tools and workstation utilities.',
  openGraph: {
    title: 'NexKit Terms of Service',
    description: 'Free, permissive terms for commercial and private developer usage.',
    url: 'https://nexkit.dev/terms',
  },
};

export default function TermsPage() {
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
        <div className="rounded-3xl crystal-card p-6 sm:p-10 mb-10 border border-blue-500/30 bg-[#060a14]/80">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/70 border border-blue-500/40 text-blue-300 text-xs font-mono mb-4">
            <Scale className="w-4 h-4" />
            <span>Permissive &amp; Developer-Friendly</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-3">
            Terms of Service
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
            By accessing or using NexKit (&quot;nexkit.dev&quot;), you agree to these clear and permissive terms designed to protect both you and the platform.
          </p>
        </div>

        {/* Terms Sections */}
        <div className="space-y-6 text-sm text-slate-300 leading-relaxed">
          <div className="p-6 rounded-2xl crystal-card border border-white/10 space-y-3">
            <h3 className="text-base font-bold text-white">1. Permitted Commercial &amp; Personal Use</h3>
            <p>
              NexKit tools are free to use for hobbyists, independent hackers, agencies, and Fortune 500 enterprises. You may use outputs (such as generated TypeScript interfaces, Zod schemas, converted fetch calls, and formatted markdown) without attribution or royalty obligations.
            </p>
          </div>

          <div className="p-6 rounded-2xl crystal-card border border-white/10 space-y-3">
            <h3 className="text-base font-bold text-white">2. Ownership of Generated Output</h3>
            <p>
              You retain 100% full ownership, intellectual property rights, and copyright over all code, schemas, and media files generated or transformed through NexKit. NexKit claims zero ownership over your intellectual property.
            </p>
          </div>

          <div className="p-6 rounded-2xl crystal-card border border-white/10 space-y-3">
            <h3 className="text-base font-bold text-white">3. Acceptable Use Policy</h3>
            <p>
              You agree not to use NexKit to intentionally generate malicious software, orchestrate DDoS attacks, probe remote endpoints without authorization, or compromise network infrastructure.
            </p>
          </div>

          <div className="p-6 rounded-2xl crystal-card border border-white/10 space-y-3">
            <h3 className="text-base font-bold text-white">4. Disclaimer of Warranty</h3>
            <p>
              NexKit is provided &quot;as is&quot; without warranties of any kind, whether express or implied. While we strive for absolute accuracy in our AST parsers and calculations, we advise testing critical production code prior to deployment.
            </p>
          </div>
        </div>

        <div className="mt-12 text-center text-xs text-slate-400 font-mono">
          Last revised: October 2026 • NexKit Labs
        </div>
      </main>

      <Footer />
    </div>
  );
}
