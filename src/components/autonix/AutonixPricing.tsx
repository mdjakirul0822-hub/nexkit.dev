"use client";

import React, { useState } from 'react';
import { Check, ArrowRight, Zap, Sparkles } from 'lucide-react';

interface AutonixPricingProps {
  onSelectPlan?: (planId: string) => void;
}

export function AutonixPricing({ onSelectPlan }: AutonixPricingProps) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const discount = billingCycle === 'yearly' ? 0.8 : 1.0;

  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      price: Math.round(29 * discount),
      description: 'Perfect for individuals exploring autonomous AI agents.',
      isPopular: false,
      features: [
        '5 AI agents',
        '1,000 tasks / month',
        'Basic tool connectors',
        '100% Client-side privacy',
      ],
      ctaText: 'Get Started',
    },
    {
      id: 'pro',
      name: 'Pro',
      price: Math.round(99 * discount),
      description: 'For growing teams and scaling startups.',
      isPopular: true,
      badge: 'Most Popular',
      features: [
        '20 AI agents',
        '10,000 tasks / month',
        'Advanced integrations',
        'Multi-Model Cascade Router',
        'Real-time Analytics & reports',
      ],
      ctaText: 'Start Free Trial →',
    },
    {
      id: 'business',
      name: 'Business',
      price: Math.round(299 * discount),
      description: 'For scaling teams with high-throughput agent needs.',
      isPopular: false,
      features: [
        'Unlimited AI agents',
        '100,000 tasks / month',
        'Custom integrations',
        'Dedicated token queues',
        '24/7 Priority support',
      ],
      ctaText: 'Talk to Sales',
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 'Custom',
      description: 'For large organizations with specific security policies.',
      isPopular: false,
      features: [
        'Everything in Business',
        'Dedicated private infrastructure',
        'Custom security & compliance',
        'Custom SLA guarantees',
        'Personalized onboarding',
      ],
      ctaText: 'Contact Us',
    },
  ];

  return (
    <section className="py-20 relative">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Header matching video */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
          <div className="space-y-3 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f97316]/10 border border-[#f97316]/30 text-[#fb923c] text-[11px] font-mono font-semibold tracking-wide">
              <span>PRICING</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              Simple, Transparent Pricing
            </h2>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-lg">
              Choose the plan that fits your team. Upgrade, downgrade, or cancel anytime with zero lock-in.
            </p>
          </div>

          {/* Toggle & Satisfaction Stat */}
          <div className="flex flex-wrap items-center gap-6">
            {/* Monthly / Yearly Toggle */}
            <div className="flex items-center bg-black/60 rounded-2xl p-1 border border-white/10 text-xs font-mono">
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`px-3.5 py-1.5 rounded-xl font-medium transition-all cursor-pointer ${
                  billingCycle === 'monthly'
                    ? 'bg-white/10 text-white font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('yearly')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-medium transition-all cursor-pointer ${
                  billingCycle === 'yearly'
                    ? 'bg-white/10 text-white font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span>Yearly</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30">
                  Save 20%
                </span>
              </button>
            </div>

            {/* Satisfaction KPI */}
            <div className="text-right hidden sm:block">
              <div className="text-2xl font-black text-white font-mono leading-none">95%</div>
              <span className="text-[11px] text-slate-500 font-mono">Team satisfaction</span>
            </div>
          </div>
        </div>

        {/* 4 Pricing Cards Grid matching video exact styling */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {plans.map((p) => (
            <div
              key={p.id}
              className={`p-7 rounded-3xl backdrop-blur-xl flex flex-col justify-between transition-all duration-300 relative ${
                p.isPopular
                  ? 'bg-slate-900/90 border-2 border-orange-500/70 shadow-[0_20px_50px_-15px_rgba(249,115,22,0.3)] ring-1 ring-orange-500/30'
                  : 'bg-slate-900/40 border border-white/10 hover:border-white/20'
              }`}
            >
              {p.isPopular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-black font-bold text-[10px] font-mono tracking-wider shadow-md">
                  {p.badge}
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-white">{p.name}</h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed min-h-[36px]">
                    {p.description}
                  </p>
                </div>

                {/* Price Display */}
                <div className="pt-2 pb-4 border-b border-white/10">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl sm:text-4xl font-black text-white font-mono">
                      {typeof p.price === 'number' ? `$${p.price}` : p.price}
                    </span>
                    {typeof p.price === 'number' && (
                      <span className="text-xs text-slate-500 font-mono">/month</span>
                    )}
                  </div>
                </div>

                {/* Features List */}
                <ul className="space-y-2.5 text-xs text-slate-300 pt-2">
                  {p.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button matching video */}
              <div className="pt-8">
                <button
                  type="button"
                  onClick={() => onSelectPlan?.(p.id)}
                  className={`w-full py-3 px-4 rounded-xl font-bold text-xs transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-95 ${
                    p.isPopular
                      ? 'bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-black shadow-lg shadow-orange-500/25'
                      : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                  }`}
                >
                  <span>{p.ctaText}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
