"use client";

import React from 'react';
import { Layers, Workflow, Clock, ShieldCheck, ArrowRight } from 'lucide-react';

interface AutonixFeaturesProps {
  onSelectFeature?: (id: string) => void;
}

export function AutonixFeatures({ onSelectFeature }: AutonixFeaturesProps) {
  const features = [
    {
      id: 'automate',
      icon: Layers,
      iconBg: 'bg-blue-50 text-blue-600 border border-blue-200/60',
      badge: 'Multi-Step',
      title: 'Automate Complex Tasks',
      description: 'Turn multi-step developer and business workflows into simple autonomous goals. Your agents handle the rest.',
    },
    {
      id: 'connect',
      icon: Workflow,
      iconBg: 'bg-orange-50 text-orange-600 border border-orange-200/60',
      badge: '100+ Connectors',
      title: 'Connect Your Tools',
      description: 'Works with 100+ tools you already use, from Slack, GitHub, and Notion to custom Webhook APIs.',
    },
    {
      id: 'operate',
      icon: Clock,
      iconBg: 'bg-purple-50 text-purple-600 border border-purple-200/60',
      badge: '24/7 Runtime',
      title: 'Operate 24/7',
      description: 'Deploy autonomous agents that never sleep, execute zero-latency client-side operations, and scale with your workload.',
    },
    {
      id: 'secure',
      icon: ShieldCheck,
      iconBg: 'bg-emerald-50 text-emerald-600 border border-emerald-200/60',
      badge: '100% Private',
      title: 'Secure & Enterprise Ready',
      description: 'Built with enterprise-grade local security, client-side encryption, and strict zero-telemetry compliance.',
    },
  ];

  return (
    <section id="features" className="py-20 bg-[#f4f3f0] relative">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Section Header matching video */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ffedd5] text-[#c2410c] border border-[#fed7aa] text-[11px] font-mono font-semibold tracking-wide shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ea580c]" />
              <span>NEW · WHY AUTONIX</span>
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#111827] tracking-tight">
            More Than Chat. <br />
            Real Work Gets Done.
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Autonix gives you powerful AI agents that understand your business, connect with your tools, and take action — so you can focus on what matters most.
          </p>
        </div>

        {/* 4 Bento Cards matching video exact light porcelain aesthetic */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                onClick={() => onSelectFeature?.(item.id)}
                className="bg-white border border-[#e5e4df] rounded-2xl p-6 flex flex-col justify-between cursor-pointer group shadow-[0_4px_20px_-2px_rgba(0,0,0,0.03)] hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                <div className="space-y-4">
                  {/* Icon + Mini Badge */}
                  <div className="flex items-center justify-between">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${item.iconBg} shadow-xs`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                      {item.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="text-base font-bold text-[#111827] group-hover:text-[#ff5722] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mt-2">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Subtle bottom indicator */}
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center text-xs font-semibold text-slate-500 group-hover:text-[#ff5722] transition-colors">
                  <span>Learn workflow</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
