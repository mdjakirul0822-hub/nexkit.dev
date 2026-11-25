"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface AutonixFeaturesProps {
  onSelectFeature?: (id: string) => void;
}

export function AutonixFeatures({ onSelectFeature }: AutonixFeaturesProps) {
  const features = [
    {
      id: 'automate',
      href: '/tools/agent-router-studio',
      image3d: '/assets/3d/ai-brain.png',
      badge: 'Multi-Step',
      title: 'Automate Complex Tasks',
      description:
        'Design multi-tier AI cascades, compress bloated system prompts, and model production token budgets in seconds.',
    },
    {
      id: 'connect',
      href: '/tools/json-to-typescript-zod',
      image3d: '/assets/3d/code-programming.png',
      badge: 'TypeSafe AST',
      title: 'Compile Clean Schemas',
      description:
        'Convert raw JSON payloads, cURL requests, OpenAPI diffs, and SVGs into strict TypeScript, Zod, and React code.',
    },
    {
      id: 'operate',
      href: '/tools/multi-ai-playground',
      image3d: '/assets/3d/speed-rocket.png',
      badge: 'Sub-ms Speed',
      title: 'Zero-Latency Runtime',
      description:
        'Every transformation executes inside your local browser V8 sandbox with zero server roundtrips and offline PWA support.',
    },
    {
      id: 'secure',
      href: '/security',
      image3d: '/assets/3d/security-shield.png',
      badge: '100% Private',
      title: 'Zero-Trust Security',
      description:
        'JWT tokens, .env files, API keys, and customer PII never leave your tab — aligned with GDPR, HIPAA, and SOC 2.',
    },
  ];

  return (
    <section id="features" className="py-20 bg-[#f4f3f0] relative">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ffedd5] text-[#c2410c] border border-[#fed7aa] text-[11px] font-mono font-semibold tracking-wide shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ea580c]" aria-hidden="true" />
              <span>WHY NEXKIT • ZERO TELEMETRY</span>
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#111827] tracking-tight">
            More Than Chat. <br />
            Real Work Gets Done.
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            NexKit gives developers and engineering teams fast, 100% private client-side micro-tools and AI agent workflows — with zero sign-up and zero data leakage.
          </p>
        </div>

        {/* 4 Accessible Bento Cards with Optimized Next/Image 3D Assets */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              onClick={(e) => {
                if (onSelectFeature) {
                  e.preventDefault();
                  onSelectFeature(item.id);
                }
              }}
              className="bg-white border border-[#e5e4df] rounded-2xl p-6 flex flex-col justify-between group shadow-[0_4px_20px_-2px_rgba(0,0,0,0.03)] hover:shadow-lg hover:-translate-y-1 transition-all text-left"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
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
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                    {item.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-[#111827] group-hover:text-[#c2410c] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center text-xs font-semibold text-slate-600 group-hover:text-[#c2410c] transition-colors">
                <span>Explore workflow</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
