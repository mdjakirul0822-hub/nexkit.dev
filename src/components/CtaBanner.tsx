"use client";

import React from 'react';
import { ArrowRight, Zap, Shield, Rocket } from 'lucide-react';

interface CtaBannerProps {
  onExploreClick?: () => void;
}

export function CtaBanner({ onExploreClick }: CtaBannerProps) {
  return (
    <section className="relative py-6 mb-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl crystal-card overflow-hidden border border-cyan-500/25 bg-gradient-to-r from-[#061126]/90 via-[#0a122e]/80 to-[#120a2e]/90 p-8 sm:p-10 lg:p-12 shadow-[0_25px_60px_rgba(0,0,0,0.7)]">
          
          {/* Subtle Cyber Grid & Light Ray overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:20px_20px] opacity-20 pointer-events-none" />
          <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-cyan-500/15 blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-purple-500/15 blur-[100px] pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Side: Headline, Subtitle, Actions */}
            <div className="lg:col-span-7 space-y-4 text-left">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Ready to Boost Your Productivity?
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
                Join thousands of developers and creators who already use NexKit.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                {/* Explore All Tools button matching photo */}
                <a
                  href="#featured-tools"
                  onClick={(e) => {
                    if (onExploreClick) {
                      e.preventDefault();
                      onExploreClick();
                    }
                  }}
                  className="px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 shadow-[0_0_20px_rgba(99,102,241,0.5)] hover:shadow-[0_0_30px_rgba(99,102,241,0.7)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2 group cursor-pointer"
                >
                  <span>Explore All Tools</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>

                {/* Follow on X button matching photo */}
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm text-slate-200 crystal-input hover:text-white hover:border-white/30 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span className="font-bold text-sm">𝕏</span>
                  <span>Follow on 𝕏</span>
                </a>
              </div>
            </div>

            {/* Right Side: 3 Feature Badges matching photo */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 lg:pt-0 border-t lg:border-t-0 lg:border-l border-white/10 lg:pl-8">
              
              {/* Badge 1: 100% Free */}
              <div className="flex flex-col items-center text-center p-3 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm group hover:border-cyan-500/30 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-2 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                  <Zap className="w-5 h-5 fill-cyan-400/20" />
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-white">100% Free</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">No signup required</p>
              </div>

              {/* Badge 2: Privacy First */}
              <div className="flex flex-col items-center text-center p-3 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm group hover:border-blue-500/30 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-blue-950/60 border border-blue-500/30 flex items-center justify-center text-blue-400 mb-2 shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                  <Shield className="w-5 h-5" />
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-white">Privacy First</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">Your data stays yours</p>
              </div>

              {/* Badge 3: Built for You */}
              <div className="flex flex-col items-center text-center p-3 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm group hover:border-purple-500/30 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-purple-950/60 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-2 shadow-[0_0_15px_rgba(168,85,247,0.3)]">
                  <Rocket className="w-5 h-5" />
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-white">Built for You</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">Developers, creators & more</p>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
