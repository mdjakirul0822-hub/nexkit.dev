"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Star, CheckCircle2, TrendingUp, Sparkles, Zap, Shield, Bot, Play, Layers } from 'lucide-react';

interface AutonixHeroProps {
  onOpenArena?: () => void;
  onExploreTools?: () => void;
}

export function AutonixHero({ onOpenArena, onExploreTools }: AutonixHeroProps) {
  const [activeWorkflow, setActiveWorkflow] = useState(0);

  const workflows = [
    { title: 'Automate repetitive business tasks', status: 'Completed', time: '0.4s' },
    { title: 'Research competitors & market models', status: 'Active', time: '1.2s' },
    { title: 'Analyze JSON & token pricing spreadsheets', status: 'Queued', time: 'Scheduled' },
    { title: 'Automate customer support & voice triage', status: 'Active', time: '24/7' },
  ];

  return (
    <section className="relative pt-8 pb-16 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ============================================================== */}
        {/* MAIN HERO SPLIT: Left Copy, Center 3D Agent, Right Floating Cards */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center min-h-[580px]">
          
          {/* LEFT COLUMN: Heading, Subtitle, CTA Buttons, Social Proof (4.5 cols) */}
          <div className="lg:col-span-5 space-y-6 text-left">
            {/* Orange Tag matching video */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f97316]/10 border border-[#f97316]/30 text-[#fb923c] text-[11px] font-mono font-semibold tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f97316] animate-pulse" />
              <span>NEW — FUTURE OF AGENTIC AI</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-black tracking-tight leading-[1.08] text-white">
              AI Agents That <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400">
                Work for You
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-slate-400 text-sm sm:text-base max-w-lg leading-relaxed">
              Empower your business with autonomous AI agents that automate work, optimize workflows, and deliver smarter outcomes every single day.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenArena}
                className="group flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#f97316] to-[#ea580c] hover:from-[#fb923c] hover:to-[#f97316] text-white font-bold text-xs sm:text-sm shadow-[0_10px_25px_rgba(249,115,22,0.35)] transition-all cursor-pointer active:scale-95"
              >
                <span>Book a Demo</span>
                <span className="w-6 h-6 rounded-xl bg-black/20 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                </span>
              </button>

              <button
                type="button"
                onClick={onExploreTools}
                className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-200 font-semibold text-xs sm:text-sm transition-all cursor-pointer"
              >
                <span>Explore 24+ Tools</span>
              </button>
            </div>

            {/* Social Proof (Avatar stack + 4.9 rating) */}
            <div className="pt-3 flex items-center gap-3.5 text-xs text-slate-400">
              <div className="flex -space-x-2.5 overflow-hidden">
                <div className="w-8 h-8 rounded-full border-2 border-[#030712] bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-[10px] font-bold text-white shadow-sm">
                  JD
                </div>
                <div className="w-8 h-8 rounded-full border-2 border-[#030712] bg-gradient-to-tr from-purple-500 to-pink-600 flex items-center justify-center text-[10px] font-bold text-white shadow-sm">
                  AK
                </div>
                <div className="w-8 h-8 rounded-full border-2 border-[#030712] bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center text-[10px] font-bold text-white shadow-sm">
                  SR
                </div>
                <div className="w-8 h-8 rounded-full border-2 border-[#030712] bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center text-[10px] font-bold text-white shadow-sm">
                  EM
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1 text-amber-400 text-xs">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="font-bold text-white ml-1">4.9 rating</span>
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  Trusted by 8,000+ enterprise developer teams
                </div>
              </div>
            </div>
          </div>

          {/* CENTER COLUMN: 3D Holographic Frosted Glass Humanoid Agent Bust (4 cols) */}
          <div className="lg:col-span-4 relative flex items-center justify-center py-6 select-none">
            {/* Ambient Backlight Glow Ring */}
            <div className="absolute w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-gradient-to-br from-cyan-500/15 via-purple-500/10 to-orange-500/10 blur-3xl pointer-events-none" />

            {/* Stylized Humanoid 3D Hologram Agent Representation */}
            <div className="relative w-64 h-80 sm:w-72 sm:h-96 rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-b from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] flex flex-col items-center justify-end p-6 group">
              {/* Internal Holographic Grid Lines */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px]" />

              {/* Glowing Aura Ring behind head */}
              <div className="absolute top-12 w-36 h-36 rounded-full border border-cyan-400/30 bg-cyan-500/10 blur-sm animate-pulse" />

              {/* Sculpted Silhouette Figure */}
              <div className="relative z-10 w-full flex flex-col items-center">
                {/* Agent Head & Visor */}
                <div className="w-24 h-28 rounded-[36px] bg-gradient-to-b from-slate-200/90 to-slate-400/60 border border-white/40 shadow-[0_10px_30px_rgba(255,255,255,0.2)] flex flex-col items-center justify-center relative backdrop-blur-md">
                  {/* Cyber Visor Beam */}
                  <div className="w-16 h-3 rounded-full bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 shadow-[0_0_12px_rgba(56,189,248,0.8)] animate-pulse" />
                  <span className="text-[9px] font-mono text-slate-800 font-bold mt-2 tracking-widest">
                    NEX-01
                  </span>
                </div>

                {/* Shoulders & Core */}
                <div className="w-44 h-24 mt-2 rounded-t-[48px] bg-gradient-to-b from-slate-300/40 via-slate-500/20 to-transparent border-t border-x border-white/20 flex items-center justify-center relative">
                  <div className="w-8 h-8 rounded-full bg-orange-500/20 border border-orange-400/40 flex items-center justify-center shadow-[0_0_15px_rgba(249,115,22,0.5)]">
                    <Zap className="w-4 h-4 text-orange-400" />
                  </div>
                </div>
              </div>

              {/* Status Badge in 3D Card */}
              <div className="relative z-20 mt-4 px-3.5 py-1.5 rounded-full bg-black/60 border border-white/15 backdrop-blur-xl flex items-center gap-2 text-[11px] font-mono text-slate-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>Autonomous Core Active</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Floating Dynamic Task Cards + Bold Typography (3.5 cols) */}
          <div className="lg:col-span-3 space-y-5">
            {/* Floating Card 1: Multi-Agent Workflow matching video */}
            <div className="p-4 rounded-3xl bg-slate-900/70 border border-white/10 backdrop-blur-2xl shadow-xl space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="px-2.5 py-1 rounded-xl bg-black/60 text-slate-300 border border-white/5 font-semibold flex items-center gap-1.5">
                  <Bot className="w-3.5 h-3.5 text-orange-400" />
                  <span>Create a multi-agent workflow</span>
                </span>
              </div>

              <div className="space-y-1.5 text-xs font-mono">
                {workflows.map((wf, idx) => (
                  <div
                    key={wf.title}
                    onClick={() => setActiveWorkflow(idx)}
                    className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                      activeWorkflow === idx
                        ? 'bg-orange-500/10 border-orange-500/30 text-white'
                        : 'bg-black/30 border-white/5 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate pr-2">
                      <CheckCircle2
                        className={`w-3.5 h-3.5 shrink-0 ${
                          activeWorkflow === idx ? 'text-orange-400' : 'text-slate-600'
                        }`}
                      />
                      <span className="text-[11px] truncate">{wf.title}</span>
                    </div>
                    <span className="text-[10px] text-slate-500 shrink-0">{wf.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating Card 2: Tasks Automated 98.4% matching video */}
            <div className="p-4 rounded-3xl bg-slate-900/70 border border-white/10 backdrop-blur-2xl shadow-xl flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                  Tasks Automated
                </span>
                <div className="text-2xl font-black text-white font-mono mt-0.5">
                  98.4%
                </div>
              </div>
              <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-mono">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>+12% this week</span>
              </div>
            </div>

            {/* Bold Callout matching video exact typography */}
            <div className="pt-2">
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight">
                Your AI Agent <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">
                  Don&apos;t Sleep.
                </span>
              </h3>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* LOGO STRIP: The World's Leading Enterprises matching video    */}
        {/* ============================================================== */}
        <div className="mt-20 pt-10 border-t border-white/5">
          <p className="text-center text-[10px] font-mono uppercase tracking-[0.2em] text-slate-500 mb-6 font-semibold">
            The World&apos;s Leading Enterprises Build on NexKit
          </p>

          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 opacity-60 hover:opacity-100 transition-opacity">
            {['Slack', 'Notion', 'Stripe', 'GitHub', 'Databricks', 'Google'].map((brand) => (
              <span
                key={brand}
                className="font-sans font-extrabold text-sm sm:text-base tracking-wider text-slate-400 hover:text-white transition-colors"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
