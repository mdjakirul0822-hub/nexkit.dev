"use client";

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { TOOLS } from '@/data/tools';

export function AutonixSplitCta() {
  return (
    <section className="py-20 bg-[#f4f3f0] relative">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="rounded-[32px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.12)] border border-[#e5e4df]">
          {/* LEFT HALF: Obsidian Dark Card (6 cols) */}
          <div className="lg:col-span-6 bg-[#111318] text-white p-8 sm:p-12 lg:p-16 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f97316]/15 border border-[#f97316]/30 text-[#fb923c] text-[10px] font-mono font-bold tracking-wider uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff5722] animate-pulse" aria-hidden="true" />
                <span>100% FREE &amp; OPEN ACCESS</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.12]">
                Ready to Supercharge <br />
                Your Workflow?
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-md">
                All {TOOLS.length} micro-tools, AI cost calculators, and cascade routers are free forever. Zero sign-up, zero tracking, and 100% in-browser security.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                <span>Engineered by:</span>
                <a
                  href="https://nexvoro.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-100 hover:text-white font-bold flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 transition-colors"
                >
                  <span className="text-[#ff5722]" aria-hidden="true">❖</span> Nexvoro Studio
                  <span className="text-[10px] text-slate-400" aria-hidden="true">↗</span>
                </a>
                <span className="text-slate-500" aria-hidden="true">•</span>
                <span className="text-slate-300">Custom enterprise builds available</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4">
              <Link
                href="/tools"
                className="inline-flex items-center gap-3 bg-white text-[#111827] hover:bg-slate-100 rounded-full px-6 py-3 font-bold text-xs uppercase tracking-wider transition-all shadow-md group"
              >
                <span>Explore {TOOLS.length} Free Tools</span>
                <span
                  aria-hidden="true"
                  className="w-6 h-6 rounded-full bg-[#ff5722] flex items-center justify-center text-white group-hover:translate-x-0.5 transition-transform"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>

              <a
                href="https://nexvoro.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-white/25 text-white text-xs font-semibold hover:bg-white/10 transition-all"
              >
                Hire Nexvoro Studio ↗
              </a>
            </div>
          </div>

          {/* RIGHT HALF: Zero-Network Inline SVG Twilight Mountain Scenic Backdrop + Live Chat Bubbles */}
          <div className="lg:col-span-6 relative min-h-[420px] lg:min-h-[480px] p-6 sm:p-10 flex flex-col justify-center overflow-hidden bg-gradient-to-br from-[#1d1a39] via-[#2c234b] to-[#101424]">
            {/* Crisp Vector Twilight Mountain Horizon (0 external requests) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 800 500"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 w-full h-full pointer-events-none opacity-65"
            >
              <defs>
                <linearGradient id="twilightGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#ff5722" stopOpacity="0.28" />
                  <stop offset="55%" stopColor="#7c3aed" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
                </linearGradient>
              </defs>
              <circle cx="620" cy="120" r="140" fill="url(#twilightGlow)" />
              <path
                d="M0 360 L140 250 L270 325 L430 195 L590 305 L710 235 L800 290 L800 500 L0 500 Z"
                fill="#191630"
                opacity="0.7"
              />
              <path
                d="M0 405 L110 330 L245 385 L375 280 L525 375 L665 305 L800 370 L800 500 L0 500 Z"
                fill="#0f1221"
                opacity="0.9"
              />
            </svg>
            <div className="absolute inset-0 bg-gradient-to-t from-[#111318]/70 via-transparent to-transparent pointer-events-none" />

            {/* Floating Live Chat Conversation Bubbles */}
            <div className="relative z-10 space-y-4 max-w-md mx-auto w-full">
              <div className="p-4 sm:p-5 rounded-2xl bg-[#1c1d24]/90 backdrop-blur-md border border-white/10 text-white shadow-xl space-y-1 transform -rotate-1 hover:rotate-0 transition-transform">
                <div className="flex items-center justify-between text-[10px] text-slate-300 font-mono">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" aria-hidden="true" />
                    <span className="text-slate-200 font-bold">INCIDENT ALERT</span>
                  </div>
                  <span>via Cascade in 4ms</span>
                </div>
                <p className="text-xs sm:text-sm font-medium text-slate-100">
                  &ldquo;Traffic just spiked 10x and token costs are climbing fast.&rdquo;
                </p>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-white/95 backdrop-blur-md border border-white/40 text-[#111827] shadow-2xl space-y-1.5 transform rotate-1 hover:rotate-0 transition-transform ml-4">
                <div className="flex items-center gap-2">
                  <div
                    aria-hidden="true"
                    className="w-6 h-6 rounded-lg bg-[#111827] text-white flex items-center justify-center text-xs"
                  >
                    ❖
                  </div>
                  <span className="text-xs font-bold text-[#111827]">NexKit Sentinel Agent</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                    Zero Wait
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
                  &ldquo;Routed 85% of routine triage to Tier-1 Flash and compressed prompts locally. Costs dropped 72% with zero latency.&rdquo;
                </p>
              </div>

              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1c1d24]/90 backdrop-blur-md border border-white/15 text-white shadow-lg text-xs font-medium">
                <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                <span className="text-slate-100">
                  &ldquo;Every request handled privately with zero downtime.&rdquo;
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 ml-1" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
