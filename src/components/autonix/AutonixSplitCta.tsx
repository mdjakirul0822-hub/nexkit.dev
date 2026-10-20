"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, Bot, PhoneCall, CheckCircle2, Shield, Zap } from 'lucide-react';

interface AutonixSplitCtaProps {
  onDemoClick?: () => void;
  onExploreClick?: () => void;
}

export function AutonixSplitCta({ onDemoClick, onExploreClick }: AutonixSplitCtaProps) {
  const [activeTab, setActiveTab] = useState<'demo' | 'enterprise'>('demo');

  return (
    <section className="py-20 relative">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Split Container matching video 12s-14s exact layout */}
        <div className="rounded-[36px] overflow-hidden border border-white/10 bg-[#060a14] shadow-[0_30px_90px_-20px_rgba(0,0,0,0.9)] grid grid-cols-1 lg:grid-cols-12 min-h-[500px]">
          
          {/* LEFT COLUMN: Dark Obsidian Card (6 cols) */}
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-between space-y-8 bg-[#090e1c]/90 backdrop-blur-2xl border-b lg:border-b-0 lg:border-r border-white/5">
            <div className="space-y-6">
              {/* Orange Tag */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f97316]/10 border border-[#f97316]/30 text-[#fb923c] text-[11px] font-mono font-semibold tracking-wide">
                <span>NEW — GET STARTED</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                Ready to Deploy Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400">
                  First AI Agent?
                </span>
              </h2>

              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-md">
                Join thousands of engineering teams and fast-moving founders already building the future with NexKit.
              </p>

              {/* Meet Giga Agent Tag matching video */}
              <div className="flex items-center gap-2.5 pt-2">
                <span className="text-xs text-slate-400 font-mono">Meet</span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-black/60 border border-white/10 text-xs font-mono font-bold text-white shadow-sm">
                  <span>🐺</span>
                  <span>Giga — Lead Orchestrator</span>
                </span>
              </div>
            </div>

            {/* Buttons matching video */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <button
                type="button"
                onClick={onDemoClick}
                className="group flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#f97316] to-[#ea580c] hover:from-[#fb923c] hover:to-[#f97316] text-white font-bold text-xs sm:text-sm shadow-[0_10px_25px_rgba(249,115,22,0.35)] transition-all cursor-pointer active:scale-95"
              >
                <span>Book a Demo</span>
                <span className="w-6 h-6 rounded-xl bg-black/20 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                </span>
              </button>

              <button
                type="button"
                onClick={onExploreClick}
                className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-200 font-semibold text-xs sm:text-sm transition-all cursor-pointer"
              >
                <span>Explore Tools</span>
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Scenic Mountain Twilight Backdrop with Floating Live Chat Bubbles (6 cols) */}
          <div className="lg:col-span-6 relative p-8 sm:p-12 flex flex-col justify-center overflow-hidden min-h-[420px] bg-gradient-to-br from-[#121b2d] via-[#1a1c38] to-[#2d1836]">
            {/* Atmospheric Mountain Silhouette Graphic */}
            <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500/30 via-transparent to-transparent" />
            
            {/* Subtle stylized mountain curves */}
            <svg className="absolute bottom-0 left-0 right-0 w-full h-36 opacity-30 text-indigo-950 fill-current pointer-events-none" viewBox="0 0 1000 300" preserveAspectRatio="none">
              <path d="M 0 300 L 0 200 L 250 80 L 450 180 L 700 40 L 900 160 L 1000 100 L 1000 300 Z" />
            </svg>

            {/* Floating Glass Chat Conversation Bubbles matching video exact words & icons */}
            <div className="relative z-10 space-y-4 max-w-lg mx-auto w-full select-none">
              
              {/* Bubble 1: Incoming Emergency Alert from Human/User */}
              <div className="p-4 rounded-2xl bg-[#090d18]/85 border border-white/15 backdrop-blur-xl shadow-2xl flex items-start justify-between gap-3 transform -translate-y-1 hover:translate-y-0 transition-transform">
                <div className="space-y-1">
                  <p className="text-xs sm:text-sm font-medium text-white leading-relaxed">
                    &quot;Our system just went down. Customers are flooding support.&quot;
                  </p>
                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400">
                    <PhoneCall className="w-3 h-3 text-rose-400" />
                    <span>via Voice in 4s</span>
                  </div>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping shrink-0 mt-1" />
              </div>

              {/* Bubble 2: Autonomous Agent Instant Voice & Workflow Resolution */}
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-orange-500/40 backdrop-blur-2xl shadow-[0_15px_40px_-10px_rgba(249,115,22,0.3)] ml-4 sm:ml-8 space-y-1 transform translate-x-1 hover:translate-x-0 transition-transform">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-5 h-5 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-[10px]">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[11px] font-mono font-bold text-orange-300">
                    Giga Agent • Auto-Dispatched
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-medium text-slate-200 leading-relaxed">
                  &quot;I got you covered. I&apos;m already handling the calls. Zero wait time. Your team can focus on the fix.&quot;
                </p>
              </div>

              {/* Bubble 3: User/Team Relief Feedback */}
              <div className="p-3.5 rounded-2xl bg-black/60 border border-white/10 backdrop-blur-xl shadow-lg flex items-center justify-between gap-3 text-xs font-mono ml-8 sm:ml-16">
                <div className="flex items-center gap-2 text-emerald-300 font-semibold truncate">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span className="truncate">&quot;✨ Wow, perfect. Every call is handled.&quot;</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-500/40 shrink-0">
                  Resolved
                </span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
