"use client";

import React from 'react';
import { ArrowRight, Bot, Sparkles, CheckCircle2 } from 'lucide-react';

export function AutonixSplitCta() {
  return (
    <section className="py-20 bg-[#f4f3f0] relative">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Giant Split Rounded Container matching video */}
        <div className="rounded-[32px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.12)] border border-[#e5e4df]">
          
          {/* LEFT HALF: Obsidian Dark Card (6 cols) */}
          <div className="lg:col-span-6 bg-[#111318] text-white p-8 sm:p-12 lg:p-16 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              {/* Orange Tag matching video */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f97316]/15 border border-[#f97316]/30 text-[#fb923c] text-[10px] font-mono font-bold tracking-wider uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff5722] animate-pulse" />
                <span>100% FREE &amp; OPEN ACCESS</span>
              </div>

              {/* White Headline */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.12]">
                Ready to Deploy Your <br />
                First AI Agent?
              </h2>

              {/* Subtitle */}
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-md">
                All 26 micro-tools, AI cost calculators, and cascade routers are free forever. Zero sign-up, zero tracking, and 100% in-browser security.
              </p>

              {/* Partners Proof & Studio Cross-Link */}
              <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                <span>Engineered by:</span>
                <a
                  href="https://nexvoro.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-200 hover:text-white font-bold flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 transition-colors"
                >
                  <span className="text-[#ff5722]">❖</span> Nexvoro Studio
                  <span className="text-[10px] text-slate-400">↗</span>
                </a>
                <span className="text-slate-600">•</span>
                <span className="text-slate-400">Custom enterprise builds available</span>
              </div>
            </div>

            {/* Action Buttons matching video */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <a
                href="#tools"
                className="inline-flex items-center gap-3 bg-white text-[#111827] hover:bg-slate-100 rounded-full px-6 py-3 font-bold text-xs uppercase tracking-wider transition-all shadow-md group"
              >
                <span>Explore 26 Free Tools</span>
                <span className="w-6 h-6 rounded-full bg-[#ff5722] flex items-center justify-center text-white group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>

              <a
                href="https://nexvoro.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-white/20 text-white text-xs font-semibold hover:bg-white/10 transition-all"
              >
                Hire Nexvoro Studio ↗
              </a>
            </div>
          </div>

          {/* RIGHT HALF: Twilight Mountain Scenic Backdrop + Live Chat Bubbles (6 cols) */}
          <div className="lg:col-span-6 relative min-h-[420px] lg:min-h-[480px] p-6 sm:p-10 flex flex-col justify-center overflow-hidden bg-gradient-to-br from-[#201d3b] via-[#2d254b] to-[#121626]">
            
            {/* Atmospheric Mountain Silhouette Background */}
            <div
              className="absolute inset-0 bg-cover bg-center opacity-45 mix-blend-overlay pointer-events-none"
              style={{
                backgroundImage: 'url("https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80")',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111318]/70 via-transparent to-transparent pointer-events-none" />

            {/* Floating Live Chat Conversation Bubbles matching video */}
            <div className="relative z-10 space-y-4 max-w-md mx-auto w-full">
              
              {/* Bubble 1: Customer Emergency (Dark Translucent Glass) */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#1c1d24]/90 backdrop-blur-md border border-white/10 text-white shadow-xl space-y-1 transform -rotate-1 hover:rotate-0 transition-transform">
                <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                    <span className="text-slate-300 font-bold">INCIDENT ALERT</span>
                  </div>
                  <span>via Voice in 4s</span>
                </div>
                <p className="text-xs sm:text-sm font-medium text-slate-200">
                  &ldquo;Our system just went down. Customers are flooding support.&rdquo;
                </p>
              </div>

              {/* Bubble 2: Autonix AI Agent Instant Resolution (Crisp White Card) */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white/95 backdrop-blur-md border border-white/40 text-[#111827] shadow-2xl space-y-1.5 transform rotate-1 hover:rotate-0 transition-transform ml-4">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-[#111827] text-white flex items-center justify-center text-xs">
                    ❖
                  </div>
                  <span className="text-xs font-bold text-[#111827]">Autonix Sentinel Agent</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                    Zero Wait
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
                  &ldquo;I got you covered. I&apos;m already handling the calls. Zero wait time. Your team can focus on the fix.&rdquo;
                </p>
              </div>

              {/* Bubble 3: Delighted Reaction (Dark Translucent Pill) */}
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1c1d24]/90 backdrop-blur-md border border-white/15 text-white shadow-lg text-xs font-medium">
                <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="text-slate-200">
                  &ldquo;Wow, perfect. Every single call is handled.&rdquo;
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 ml-1" />
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
