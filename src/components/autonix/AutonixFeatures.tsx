"use client";

import React from 'react';
import { Layers, Workflow, Clock, ShieldCheck, ArrowRight, Zap, Cpu } from 'lucide-react';

interface AutonixFeaturesProps {
  onSelectFeature?: (feature: string) => void;
}

export function AutonixFeatures({ onSelectFeature }: AutonixFeaturesProps) {
  const features = [
    {
      id: 'automate',
      icon: Layers,
      iconColor: 'text-orange-400 bg-orange-500/10 border-orange-500/30',
      title: 'Automate Complex Tasks',
      description: 'Turn multi-step developer and business workflows into simple autonomous goals. Your agents handle the rest.',
      badge: 'Multi-Step',
    },
    {
      id: 'connect',
      icon: Workflow,
      iconColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
      title: 'Connect Your Tools',
      description: 'Native connectors for 100+ tools you already use, from Claude Opus 5.5 and DeepSeek V4.1 to GitHub and Slack.',
      badge: '100+ Connectors',
    },
    {
      id: 'operate',
      icon: Clock,
      iconColor: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30',
      title: 'Operate 24/7',
      description: 'Deploy autonomous agents that never sleep, execute zero-latency client-side operations, and scale with your workload.',
      badge: '99.99% Uptime',
    },
    {
      id: 'secure',
      icon: ShieldCheck,
      iconColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
      title: 'Secure & Enterprise Ready',
      description: 'Built with enterprise-grade local security, client-side encryption, and strict zero-telemetry compliance.',
      badge: '100% Private',
    },
  ];

  return (
    <section className="py-20 relative">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Header matching video exact typography & orange badge */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f97316]/10 border border-[#f97316]/30 text-[#fb923c] text-[11px] font-mono font-semibold tracking-wide">
            <span>NEW — WHY NEXKIT</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            More Than Chat. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400">
              Real Work Gets Done.
            </span>
          </h2>

          <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto">
            NexKit gives you powerful autonomous AI agents that understand your architecture, connect with your tools, and take action — so you can focus on high-leverage decisions.
          </p>
        </div>

        {/* 4 Minimalist Bento Cards matching video layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.id}
                onClick={() => onSelectFeature?.(feat.id)}
                className="group p-7 rounded-3xl bg-slate-900/50 border border-white/10 hover:border-orange-500/40 backdrop-blur-xl transition-all duration-300 hover:shadow-[0_20px_40px_-15px_rgba(249,115,22,0.15)] flex flex-col justify-between cursor-pointer"
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-transform group-hover:scale-110 ${feat.iconColor}`}>
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-orange-300 transition-colors">
                    {feat.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {feat.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-500">
                  <span className="text-[10px] text-slate-400">{feat.badge}</span>
                  <span className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 group-hover:bg-orange-500 group-hover:text-black transition-all">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
