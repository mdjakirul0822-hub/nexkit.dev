"use client";

import React from 'react';
import { ArrowUpRight, Sparkles, Box, Code2, ShoppingBag, Bot, MessageCircle } from 'lucide-react';

export function NexvoroStudioBanner() {
  const services = [
    {
      icon: Box,
      title: '3D WebGL & Interactive Websites',
      description: 'Apple-grade 3D visual experiences, Three.js canvases, and smooth 60fps interactive landing pages.',
      tag: '3D & WebGL',
      color: 'text-indigo-600 bg-indigo-50 border-indigo-200/60',
    },
    {
      icon: Code2,
      title: 'Full-Stack Next.js Applications',
      description: 'Enterprise SaaS architectures with Next.js 14/16, Tailwind CSS, TypeSafe APIs, and sub-second TTFB.',
      tag: 'Next.js 16',
      color: 'text-cyan-600 bg-cyan-50 border-cyan-200/60',
    },
    {
      icon: ShoppingBag,
      title: 'Custom Shopify OS 2.0 Stores',
      description: 'Bespoke luxury eCommerce storefronts, custom Liquid themes, and high-converting checkout flows.',
      tag: 'eCommerce',
      color: 'text-amber-600 bg-amber-50 border-amber-200/60',
    },
    {
      icon: Bot,
      title: 'Bespoke AI Agents & Automation',
      description: 'Proprietary multi-agent workflows, autonomous customer triage, LLM cascades, and custom fine-tuning.',
      tag: 'AI Workflows',
      color: 'text-orange-600 bg-orange-50 border-orange-200/60',
    },
  ];

  return (
    <section className="py-12 bg-[#f4f3f0] relative">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Banner Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#e5e4df] shadow-[0_12px_40px_-10px_rgba(0,0,0,0.06)] relative overflow-hidden text-left">
          
          {/* Subtle Top Gradient Accent Line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-[#ff5722] to-cyan-400" />

          {/* Top Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-100">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 text-white text-[11px] font-mono font-bold tracking-wide shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#ff5722] animate-pulse" />
                <span>NEXVORO STUDIO • PARENT AGENCY</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#111827] tracking-tight leading-tight">
                Need Custom Engineering? <br className="hidden sm:inline" />
                We Build Beyond Pre-Made Tools.
              </h2>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                NexKit is built and maintained by <strong className="text-[#111827]">Nexvoro Studio</strong>. We engineer production 3D digital experiences, high-converting eCommerce stores, and custom enterprise AI systems for visionary founders worldwide.
              </p>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="https://nexvoro.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#111827] text-white hover:bg-black font-bold text-xs uppercase tracking-wider transition-all shadow-md group"
              >
                <span>Hire Nexvoro Studio</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-[#ff5722]" />
              </a>

              <a
                href="https://wa.me/8801617671491?text=Hello%20Nexvoro%20Studio!%20I%20am%20interested%20in%20a%20custom%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-xs transition-all"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-600 fill-emerald-600" />
                <span>WhatsApp Quick Chat</span>
              </a>
            </div>
          </div>

          {/* 4 Service Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-8">
            {services.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-[#faf9f6] border border-[#ebe9e4] flex flex-col justify-between hover:bg-white hover:border-slate-300 hover:shadow-md transition-all group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.color} shadow-xs`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-white text-slate-600 border border-slate-200">
                        {item.tag}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-[#111827] group-hover:text-[#ff5722] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-200/60 flex items-center text-[11px] font-semibold text-slate-400 group-hover:text-[#ff5722] transition-colors">
                    <span>View portfolio</span>
                    <ArrowUpRight className="w-3 h-3 ml-1" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Operational Guarantee Strip */}
          <div className="mt-8 pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Accepting New Client Projects • Guaranteed 24h to 7-Day Fast Turnaround</span>
            </div>
            <a
              href="https://nexvoro.tech/#portfolio"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#ff5722] hover:text-[#ea580c] font-bold flex items-center gap-1"
            >
              <span>See live demos at nexvoro.tech</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
