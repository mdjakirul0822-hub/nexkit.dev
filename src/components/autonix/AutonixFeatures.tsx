"use client";

import React from 'react';
import { ArrowRight } from 'lucide-react';

interface AutonixFeaturesProps {
  onSelectFeature?: (id: string) => void;
}

export function AutonixFeatures({ onSelectFeature }: AutonixFeaturesProps) {
  const features = [
    {
      id: 'automate',
      image3d: '/assets/3d/ai-brain.png',
      badge: 'Multi-Step',
      title: 'Automate Complex Tasks',
      description: 'Turn multi-step developer and business workflows into simple autonomous goals. Your agents handle the rest.',
    },
    {
      id: 'connect',
      image3d: '/assets/3d/code-programming.png',
      badge: '100+ Connectors',
      title: 'Connect Your Tools',
      description: 'Works with 100+ tools you already use, from Slack, GitHub, and Notion to custom Webhook APIs.',
    },
    {
      id: 'operate',
      image3d: '/assets/3d/speed-rocket.png',
      badge: '24/7 Runtime',
      title: 'Operate 24/7',
      description: 'Deploy autonomous agents that never sleep, execute zero-latency client-side operations, and scale with your workload.',
    },
    {
      id: 'secure',
      image3d: '/assets/3d/security-shield.png',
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

        {/* 4 Bento Cards with 3D Icons from IconScout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectFeature?.(item.id)}
              className="bg-white border border-[#e5e4df] rounded-2xl p-6 flex flex-col justify-between cursor-pointer group shadow-[0_4px_20px_-2px_rgba(0,0,0,0.03)] hover:shadow-lg hover:-translate-y-1 transition-all"
            >
              <div className="space-y-4">
                {/* 3D Icon + Mini Badge */}
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 rounded-2xl bg-[#faf9f6] border border-[#e5e4df] p-2 flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
                    <img
                      src={item.image3d}
                      alt={item.title}
                      className="w-full h-full object-contain drop-shadow-sm"
                    />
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
          ))}
        </div>

      </div>
    </section>
  );
}
