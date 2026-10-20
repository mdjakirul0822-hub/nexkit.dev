"use client";

import React from 'react';
import { Check, ArrowRight, Sparkles, ShieldCheck, Zap } from 'lucide-react';

export function AutonixPricing() {
  const plans = [
    {
      id: 'community',
      name: 'Community Developer',
      price: '$0',
      period: 'forever free',
      tagline: 'For developers, students & indie hackers.',
      popular: false,
      features: [
        'All 26 developer micro-tools',
        '100% in-browser client-side execution',
        'Zero sign-up or credit card required',
        'Instant code copy & JSON format',
        'Zero ads, zero telemetry & no data tracking',
        'Offline WebWorker ready',
      ],
      ctaText: 'Start Using Free',
      ctaAction: () => {
        const el = document.getElementById('tools');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      },
      ctaStyle: 'white',
    },
    {
      id: 'ai-power',
      name: 'AI Architect (BYOK)',
      price: '$0',
      period: 'forever free',
      tagline: 'For AI researchers & prompt engineers.',
      popular: true,
      popularBadge: '100% FREE',
      features: [
        'Top 10 Multi-AI Arena & comparison',
        '100% Private BYOK (Bring Your Own Keys)',
        'Prompt token budget compressor',
        'AI Agent multi-tier cascade router',
        'Export production TypeScript & Python',
        'Unlimited local benchmark simulations',
      ],
      ctaText: 'Launch AI Suite',
      ctaAction: () => {
        const el = document.getElementById('tools');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      },
      ctaStyle: 'primary',
    },
    {
      id: 'privacy-first',
      name: 'Privacy & Security',
      price: '$0',
      period: 'forever free',
      tagline: 'For enterprise engineers handling sensitive data.',
      popular: false,
      features: [
        'Client-side PII data redactor',
        'Prompt injection & jailbreak auditor',
        '.env secrets leak scanner',
        'JWT token inspector (never sent to server)',
        'API breaking-change diff auditor',
        '100% compliant with enterprise NDAs',
      ],
      ctaText: 'Run Security Tools',
      ctaAction: () => {
        const el = document.getElementById('tools');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      },
      ctaStyle: 'white',
    },
    {
      id: 'agency-custom',
      name: 'Custom Agency Build',
      price: 'Custom',
      period: 'by Nexvoro Studio',
      tagline: 'Need a custom AI agent system or 3D web app?',
      popular: false,
      features: [
        'Engineered by Nexvoro Studio',
        'Custom autonomous multi-agent pipelines',
        'Award-winning 3D WebGL landing pages',
        'Full-stack Next.js 16 SaaS development',
        'Dedicated SLA & fast 24h-7d turnaround',
        'Custom LLM fine-tuning & integrations',
      ],
      ctaText: 'Hire Nexvoro Studio',
      ctaLink: 'https://nexvoro.tech',
      ctaStyle: 'studio',
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-[#f4f3f0] relative">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Header & 100% Free Guarantee Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-xl text-left">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ffedd5] text-[#c2410c] border border-[#fed7aa] text-[11px] font-mono font-semibold tracking-wide shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ea580c] animate-pulse" />
                <span>100% FREE & OPEN • ZERO SUBSCRIPTION</span>
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#111827] tracking-tight">
              Free Forever. <br />
              No Credit Card Needed.
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Every single tool, AI playground, and developer utility is 100% free and runs privately in your browser. Sponsored and engineered by Nexvoro Studio.
            </p>
          </div>

          {/* Top Right Satisfaction & Free Guarantee */}
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-4xl sm:text-5xl font-black text-[#111827] tracking-tight">100%</p>
              <p className="text-xs text-slate-500 font-medium mt-0.5">Free & Private</p>
            </div>

            {/* Free Tag Pill matching video style */}
            <div className="px-4 py-2 bg-white border border-[#e5e4df] rounded-full flex items-center gap-2 shadow-xs text-xs font-semibold text-slate-700">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Zero Ads • No Hidden Fees</span>
            </div>
          </div>
        </div>

        {/* 4 Cards: $0 Community, $0 AI Architect, $0 Privacy First, Custom Studio Build */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {plans.map((plan) => {
            const isFeatured = plan.popular;

            return (
              <div
                key={plan.id}
                className={`bg-white rounded-3xl p-6 flex flex-col justify-between transition-all relative text-left ${
                  isFeatured
                    ? 'ring-2 ring-[#ff5722] shadow-[0_20px_50px_-10px_rgba(255,87,34,0.18)]'
                    : 'border border-[#e5e4df] shadow-[0_4px_20px_-2px_rgba(0,0,0,0.03)] hover:shadow-lg hover:-translate-y-1'
                }`}
              >
                {/* Most Popular Badge */}
                {isFeatured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="px-3.5 py-1 rounded-full bg-[#ff5722] text-white font-bold text-[10px] uppercase tracking-wider shadow-sm flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      <span>{plan.popularBadge}</span>
                    </span>
                  </div>
                )}

                <div className="space-y-6">
                  {/* Title & Tagline */}
                  <div>
                    <h3 className="text-lg font-black text-[#111827]">{plan.name}</h3>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{plan.tagline}</p>
                  </div>

                  {/* Price Display: $0 / Forever Free */}
                  <div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-4xl font-black text-[#111827] tracking-tight">
                        {plan.price}
                      </span>
                      <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
                        / {plan.period}
                      </span>
                    </div>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-3 pt-2 border-t border-slate-100">
                    {plan.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-slate-700">
                        <Check className="w-4 h-4 text-[#ff5722] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Button */}
                <div className="pt-6 mt-6 border-t border-slate-100">
                  {plan.ctaLink ? (
                    <a
                      href={plan.ctaLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#111827] text-white hover:bg-black font-bold text-xs uppercase tracking-wider transition-all shadow-md group"
                    >
                      <span>{plan.ctaText}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform text-[#ff5722]" />
                    </a>
                  ) : plan.ctaStyle === 'primary' ? (
                    <button
                      onClick={plan.ctaAction}
                      className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-full bg-[#111827] text-white hover:bg-black font-bold text-xs uppercase tracking-wider transition-all shadow-md group"
                    >
                      <span>{plan.ctaText}</span>
                      <span className="w-6 h-6 rounded-full bg-[#ff5722] flex items-center justify-center text-white shrink-0 group-hover:translate-x-0.5 transition-transform">
                        <ArrowRight className="w-3 h-3 text-white" />
                      </span>
                    </button>
                  ) : (
                    <button
                      onClick={plan.ctaAction}
                      className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-white text-[#111827] hover:bg-slate-50 border border-[#e5e4df] font-bold text-xs uppercase tracking-wider transition-all shadow-xs"
                    >
                      <span>{plan.ctaText}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
