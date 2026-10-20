"use client";

import React, { useState } from 'react';
import { Terminal, Check, Sparkles, ArrowRight, ShieldCheck, Zap, Layers, CreditCard, Lock, Mail, Database } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: Lock,
    title: 'Pre-Built Authentication',
    desc: 'Google, GitHub, and Magic Link passwordless logins pre-wired with session guards.',
  },
  {
    icon: CreditCard,
    title: 'Stripe & LemonSqueezy Ready',
    desc: 'Customer portals, webhooks, checkout flows, and subscription tiers configured out of the box.',
  },
  {
    icon: Database,
    title: 'Database & ORM Layer',
    desc: 'MongoDB, Supabase, and Prisma adapters with typed migrations and sample schemas.',
  },
  {
    icon: Mail,
    title: 'Transactional Resend Emails',
    desc: 'Welcome onboarding, receipt notifications, and magic link templates designed with React Email.',
  },
  {
    icon: Layers,
    title: '35+ Obsidian UI Blocks',
    desc: 'Hero sections, pricing grids, testimonial carousels, and admin analytics dashboards.',
  },
  {
    icon: Zap,
    title: 'Next.js 15 + React 19',
    desc: 'Built with Turbopack, Server Actions, Partial Prerendering, and Tailwind CSS v4.',
  },
];

export function ProBoilerplateSection() {
  const [selectedTier, setSelectedTier] = useState<'standard' | 'all-access'>('standard');

  return (
    <section id="pro-starter" className="py-24 relative overflow-hidden border-t border-white/[0.08]">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-cyan-600/15 via-violet-600/15 to-transparent blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-violet-950/60 border border-violet-500/30 text-violet-300 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            <span>The Monetization Engine • NexKit Pro</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Ship Your SaaS in 48 Hours,{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-indigo-300 to-violet-400 bg-clip-text text-transparent">
              Not 2 Months.
            </span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Stop wasting 120 hours configuring Auth, Stripe webhooks, database connections, and transactional emails. NexKit Pro gives you a battle-tested, high-converting Next.js boilerplate.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.title}
              className="p-6 rounded-2xl border border-white/10 bg-[#090b12]/80 backdrop-blur-xl hover:border-violet-500/40 transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-xl bg-violet-950/60 border border-violet-800/50 flex items-center justify-center text-violet-300 mb-4 group-hover:scale-110 transition-transform">
                <item.icon className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-white mb-1.5">{item.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Pricing Card */}
        <div className="max-w-xl mx-auto rounded-3xl border border-violet-500/40 bg-gradient-to-b from-[#0e1220] to-[#07090e] p-8 sm:p-10 shadow-2xl relative">
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 text-[11px] font-bold text-white tracking-wide uppercase shadow-lg">
            Early Bird Lifetime License
          </div>

          <div className="text-center space-y-3 pb-6 border-b border-white/10">
            <h3 className="text-2xl font-extrabold text-white">NexKit Pro Boilerplate</h3>
            <p className="text-xs text-slate-400">Everything you need to build and monetize your next digital product.</p>
            <div className="flex items-baseline justify-center gap-2 pt-2">
              <span className="text-4xl sm:text-5xl font-black text-white">$69</span>
              <span className="text-slate-500 text-sm line-through">$149</span>
              <span className="text-xs text-cyan-400 font-mono ml-1">one-time payment</span>
            </div>
          </div>

          {/* Checklist */}
          <div className="py-6 space-y-3 text-xs text-slate-300">
            {[
              'Complete Next.js 15 (App Router) + React 19 source code',
              'Stripe & LemonSqueezy checkout + webhook listeners',
              'NextAuth & Supabase credentials + OAuth ready',
              '35+ copy-paste Obsidian UI Components & Dashboard',
              'Resend email templates & React Email integration',
              'Lifetime updates + Private Discord community access',
              'Commercial license for unlimited personal & client projects',
            ].map((check) => (
              <div key={check} className="flex items-center gap-2.5">
                <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3" />
                </div>
                <span>{check}</span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="pt-2">
            <a
              href="https://lemonsqueezy.com"
              target="_blank"
              rel="noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-cyan-500 via-indigo-600 to-violet-600 hover:from-cyan-400 hover:to-violet-500 shadow-xl shadow-violet-500/25 hover:shadow-violet-500/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Terminal className="w-4 h-4" />
              <span>Get Instant Access to NexKit Pro</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <p className="text-center text-[11px] text-slate-500 mt-3 font-mono">
              30-day money-back guarantee • Zero recurring subscription fees
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
