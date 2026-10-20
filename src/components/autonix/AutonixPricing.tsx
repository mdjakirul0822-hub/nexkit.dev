"use client";

import React, { useState } from 'react';
import { Check, ArrowRight, Sparkles } from 'lucide-react';

export function AutonixPricing() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      priceMonthly: 29,
      priceYearly: 24,
      tagline: 'Perfect for individuals exploring AI agents.',
      popular: false,
      features: [
        '5 AI agents',
        '1,000 tasks/month',
        'Basic integrations',
        'Local client-side execution',
        'Community support',
      ],
      ctaText: 'Get Started',
      ctaStyle: 'white',
    },
    {
      id: 'pro',
      name: 'Pro',
      priceMonthly: 99,
      priceYearly: 79,
      tagline: 'For growing teams and businesses.',
      popular: true,
      features: [
        '20 AI agents',
        '10,000 tasks/month',
        'Advanced integrations',
        'Analytics & reports',
        'Multi-agent consensus cascades',
        'Priority email support',
      ],
      ctaText: 'Start Free Trial',
      ctaStyle: 'primary',
    },
    {
      id: 'business',
      name: 'Business',
      priceMonthly: 299,
      priceYearly: 239,
      tagline: 'For scaling teams with advanced needs.',
      popular: false,
      features: [
        'Unlimited agents',
        '100,000 tasks/month',
        'Custom integrations',
        'Priority support',
        'Dedicated SLA guarantees',
        'Enterprise token caching',
      ],
      ctaText: 'Talk to Sales',
      ctaStyle: 'white',
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      priceMonthly: 'Custom',
      priceYearly: 'Custom',
      tagline: 'For large organizations with specific requirements.',
      popular: false,
      features: [
        'Everything in Business',
        'Dedicated infrastructure',
        'Custom security & compliance',
        'Personalized onboarding',
        'Custom LLM fine-tuning',
        '24/7 dedicated account manager',
      ],
      ctaText: 'Contact Us',
      ctaStyle: 'white',
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-[#f4f3f0] relative">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Header & KPI Bar matching video */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-xl text-left">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ffedd5] text-[#c2410c] border border-[#fed7aa] text-[11px] font-mono font-semibold tracking-wide shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ea580c]" />
                <span>PRICING</span>
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#111827] tracking-tight">
              Simple, Transparent Pricing
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Choose the plan that fits your team. Upgrade or downgrade anytime.
            </p>
          </div>

          {/* Top Right Satisfaction KPI matching video */}
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-4xl sm:text-5xl font-black text-[#111827] tracking-tight">95%</p>
              <p className="text-xs text-slate-500 font-medium mt-0.5">Team satisfaction</p>
            </div>

            {/* Monthly / Yearly Toggle matching video */}
            <div className="p-1.5 bg-white border border-[#e5e4df] rounded-full flex items-center shadow-xs">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  billingCycle === 'monthly'
                    ? 'bg-[#111827] text-white shadow-xs'
                    : 'text-slate-600 hover:text-black'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  billingCycle === 'yearly'
                    ? 'bg-[#111827] text-white shadow-xs'
                    : 'text-slate-600 hover:text-black'
                }`}
              >
                <span>Yearly</span>
                <span className="px-1.5 py-0.5 rounded-full bg-[#fff7ed] text-[#c2410c] text-[10px] font-bold border border-[#fed7aa]">
                  Save 20%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* 4 Pricing Cards matching video */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {plans.map((plan) => {
            const price = billingCycle === 'yearly' ? plan.priceYearly : plan.priceMonthly;
            const isPro = plan.popular;

            return (
              <div
                key={plan.id}
                className={`bg-white rounded-3xl p-6 flex flex-col justify-between transition-all relative ${
                  isPro
                    ? 'ring-2 ring-[#ff5722] shadow-[0_20px_50px_-10px_rgba(255,87,34,0.18)]'
                    : 'border border-[#e5e4df] shadow-[0_4px_20px_-2px_rgba(0,0,0,0.03)] hover:shadow-lg hover:-translate-y-1'
                }`}
              >
                {/* Most Popular Badge matching video */}
                {isPro && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="px-3.5 py-1 rounded-full bg-[#ff5722] text-white font-bold text-[10px] uppercase tracking-wider shadow-sm flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      <span>Most Popular</span>
                    </span>
                  </div>
                )}

                <div className="space-y-6">
                  {/* Title & Tagline */}
                  <div>
                    <h3 className="text-lg font-black text-[#111827]">{plan.name}</h3>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{plan.tagline}</p>
                  </div>

                  {/* Price */}
                  <div>
                    {typeof price === 'number' ? (
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-black text-[#111827] tracking-tight">
                          ${price}
                        </span>
                        <span className="text-xs text-slate-500 font-medium">/month</span>
                      </div>
                    ) : (
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-black text-[#111827] tracking-tight">
                          {price}
                        </span>
                      </div>
                    )}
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

                {/* Card Button matching video */}
                <div className="pt-6 mt-6 border-t border-slate-100">
                  {plan.ctaStyle === 'primary' ? (
                    <button className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-full bg-[#111827] text-white hover:bg-black font-bold text-xs uppercase tracking-wider transition-all shadow-md group">
                      <span>{plan.ctaText}</span>
                      <span className="w-6 h-6 rounded-full bg-[#ff5722] flex items-center justify-center text-white shrink-0 group-hover:translate-x-0.5 transition-transform">
                        <ArrowRight className="w-3 h-3 text-white" />
                      </span>
                    </button>
                  ) : (
                    <button className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-white text-[#111827] hover:bg-slate-50 border border-[#e5e4df] font-bold text-xs uppercase tracking-wider transition-all shadow-xs">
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
