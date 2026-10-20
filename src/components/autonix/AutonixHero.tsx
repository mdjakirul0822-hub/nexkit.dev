"use client";

import React from 'react';
import { ArrowRight, Star, Workflow, Sparkles, Bot, CheckCircle } from 'lucide-react';

interface AutonixHeroProps {
  onOpenCommand?: () => void;
  onExploreTools?: () => void;
}

export function AutonixHero({ onOpenCommand, onExploreTools }: AutonixHeroProps) {
  const workflowTasks = [
    { title: 'Automate repetitive business tasks', active: true },
    { title: 'Research my competitors & pricing', active: false },
    { title: 'Analyze this spreadsheet & forecast', active: false },
    { title: 'Automate customer support 24/7', active: false },
  ];

  return (
    <section className="relative pt-6 pb-16 overflow-hidden bg-[#f4f3f0]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ============================================================== */}
        {/* MAIN HERO GRID: Left Copy, Center 3D Agent, Right Floating Cards */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center min-h-[580px]">
          
          {/* LEFT COLUMN: Heading, Subtitle, CTA Buttons, Social Proof (5 cols) */}
          <div className="lg:col-span-5 space-y-6 text-left">
            {/* Orange Badge matching video */}
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ffedd5] text-[#c2410c] border border-[#fed7aa] text-[11px] font-mono font-semibold tracking-wide shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ea580c] animate-pulse" />
                <span>NEW · FUTURE OF AGENTIC AI</span>
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-black text-[#111827] tracking-tight leading-[1.08]">
              AI Agents That <br className="hidden sm:inline" />
              Work for You
            </h1>

            {/* Subtitle */}
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-md">
              Empower your business with AI agents that automate work, optimize workflows, and deliver smarter outcomes every day.
            </p>

            {/* CTA Buttons matching video */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={onExploreTools || onOpenCommand}
                className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#111827] text-white hover:bg-black font-semibold text-xs tracking-wider uppercase transition-all shadow-md group cursor-pointer"
              >
                <span>Start Using Free</span>
                <span className="w-6 h-6 rounded-full bg-[#ff5722] flex items-center justify-center text-white shrink-0 group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>

              <button
                onClick={onExploreTools || onOpenCommand}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white text-[#111827] hover:bg-slate-50 border border-[#e5e4df] font-semibold text-xs tracking-wider uppercase transition-all shadow-xs cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#ff5722]" />
                <span>Explore 26 Free Tools</span>
              </button>
            </div>

            {/* Social Proof matching video: 5 Avatars + Star rating */}
            <div className="pt-2 flex items-center gap-3">
              <div className="flex -space-x-2.5 overflow-hidden">
                <img
                  className="inline-block h-8 w-8 rounded-full ring-2 ring-[#f4f3f0] object-cover"
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                  alt="User 1"
                />
                <img
                  className="inline-block h-8 w-8 rounded-full ring-2 ring-[#f4f3f0] object-cover"
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
                  alt="User 2"
                />
                <img
                  className="inline-block h-8 w-8 rounded-full ring-2 ring-[#f4f3f0] object-cover"
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80"
                  alt="User 3"
                />
                <img
                  className="inline-block h-8 w-8 rounded-full ring-2 ring-[#f4f3f0] object-cover"
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80"
                  alt="User 4"
                />
                <img
                  className="inline-block h-8 w-8 rounded-full ring-2 ring-[#f4f3f0] object-cover"
                  src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80"
                  alt="User 5"
                />
              </div>

              <div className="space-y-0.5">
                <div className="flex items-center gap-0.5 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="ml-1 text-xs font-bold text-[#111827]">4.9</span>
                  <span className="text-[11px] text-slate-500">rating</span>
                </div>
                <p className="text-[11px] text-slate-500 font-medium">
                  Trusted by 8,000+ enterprise teams
                </p>
              </div>
            </div>
          </div>

          {/* CENTER COLUMN: 3D Frosted Humanoid Agent Sculpture (4 cols) */}
          <div className="lg:col-span-4 flex items-center justify-center relative min-h-[460px]">
            {/* Ambient soft warm glow */}
            <div className="absolute w-80 h-80 rounded-full bg-gradient-to-tr from-orange-200/40 via-amber-100/30 to-transparent blur-3xl pointer-events-none" />

            {/* Sculpted Visual matching video bust */}
            <div className="relative z-10 w-full max-w-[340px] aspect-square flex flex-col items-center justify-center">
              
              {/* Artistic Ethereal Avatar Graphic */}
              <div className="relative w-72 h-80 flex items-center justify-center">
                {/* Flowing Smoke/Vapor Aura Ring */}
                <div className="absolute inset-0 rounded-full border border-orange-300/40 animate-spin duration-[30000ms] pointer-events-none" />
                <div className="absolute inset-4 rounded-full border border-dashed border-slate-300/50 pointer-events-none" />

                {/* Agent Sculpture Bust Representation */}
                <div className="relative w-60 h-72 rounded-[40px] bg-gradient-to-b from-stone-200/90 via-stone-100/95 to-white shadow-[0_25px_60px_-15px_rgba(0,0,0,0.1)] border border-white flex flex-col items-center justify-between p-6 overflow-hidden backdrop-blur-md">
                  
                  {/* Smoke Vapor clouds */}
                  <div className="absolute -top-12 -left-12 w-44 h-44 bg-gradient-to-br from-white via-orange-100/50 to-transparent rounded-full blur-2xl" />
                  <div className="absolute -top-8 -right-10 w-40 h-40 bg-gradient-to-bl from-slate-200/90 via-white/70 to-transparent rounded-full blur-2xl" />

                  {/* Top Status Pill */}
                  <div className="relative z-10 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/80 text-[10px] font-mono text-slate-700 shadow-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="font-semibold">NEX-01 AUTONOMOUS</span>
                  </div>

                  {/* Center Humanoid Profile Sculpture Graphic with 3D Icon */}
                  <div className="relative z-10 my-auto text-center space-y-2.5">
                    <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
                      <img
                        src="/assets/3d/ai-robot.png"
                        alt="Autonomous AI Agent"
                        className="w-24 h-24 object-contain drop-shadow-xl hover:scale-105 transition-transform"
                      />
                      {/* Luminous ocular pulse */}
                      <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#ff5722] border-2 border-white flex items-center justify-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                      </span>
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-[#111827] tracking-wide">
                        Continuous Reasoning
                      </p>
                      <p className="text-[10px] text-slate-500 font-mono">
                        Neural Cascade v4.2
                      </p>
                    </div>
                  </div>

                  {/* Bottom Stats Row */}
                  <div className="relative z-10 w-full pt-2.5 border-t border-slate-200/80 flex items-center justify-between text-[10px] font-mono text-slate-600">
                    <span className="font-medium">LATENCY: 12ms</span>
                    <span className="text-[#ea580c] font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#ff5722]" />
                      ACTIVE
                    </span>
                  </div>
                </div>

                {/* Floating Interactive Self-Optimizing Tag */}
                <div className="absolute -bottom-2 -left-4 bg-white border border-[#e5e4df] shadow-[0_8px_25px_rgba(0,0,0,0.08)] rounded-xl px-3.5 py-1.5 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#ff5722] animate-ping" />
                  <span className="text-[11px] font-bold text-slate-800">Self-Optimizing</span>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT COLUMN: Floating Task Cards + Bold Statement (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            
            {/* Floating Card 1: Workflow Tasks matching video */}
            <div className="bg-white border border-[#e5e4df] rounded-2xl p-4 sm:p-5 text-left shadow-[0_8px_30px_-4px_rgba(0,0,0,0.05)] hover:shadow-md transition-shadow">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-1">
                <Workflow className="w-3.5 h-3.5 text-[#ff5722]" />
                <span>I know how to</span>
              </div>
              <h3 className="text-sm font-bold text-[#111827] mb-3">
                Create a multi-agent workflow
              </h3>

              <div className="space-y-2">
                {workflowTasks.map((task, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs transition-all ${
                      task.active
                        ? 'bg-slate-100/90 text-[#111827] font-semibold border border-slate-200'
                        : 'text-slate-600 hover:bg-slate-50 border border-transparent'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${task.active ? 'bg-[#ff5722]' : 'bg-slate-300'}`} />
                    <span className="truncate">{task.title}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating Card 2: Tasks Automated KPI matching video */}
            <div className="bg-white border border-[#e5e4df] rounded-2xl p-4 sm:p-5 flex items-center justify-between shadow-[0_8px_30px_-4px_rgba(0,0,0,0.05)] hover:shadow-md transition-shadow">
              <div>
                <p className="text-xs text-slate-500 font-medium">Tasks Automated</p>
                <p className="text-3xl font-black text-[#111827] mt-0.5">98.4%</p>
              </div>
              <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                <span>+12%</span>
                <span className="text-[10px] font-normal text-emerald-600">this week</span>
              </div>
            </div>

            {/* Big Bold Video Statement */}
            <div className="pt-2 text-left">
              <h2 className="text-2xl sm:text-3xl font-black text-[#111827] tracking-tight leading-tight">
                Your AI Agent <br />
                Don&apos;t Sleep.
              </h2>
            </div>

          </div>

        </div>

        {/* ============================================================== */}
        {/* LOGO STRIP: The World's Leading Enterprises matching video */}
        {/* ============================================================== */}
        <div className="mt-14 pt-8 border-t border-black/[0.06] text-center space-y-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            THE WORLD&apos;S LEADING ENTERPRISES
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 text-slate-400 opacity-70">
            <span className="text-base sm:text-lg font-black tracking-tight text-slate-700 hover:text-black transition-colors flex items-center gap-1.5">
              <span className="text-red-500 font-bold">#</span> Slack
            </span>
            <span className="text-base sm:text-lg font-black tracking-tight text-slate-700 hover:text-black transition-colors flex items-center gap-1.5">
              <span className="text-black font-serif text-xl">N</span> Notion
            </span>
            <span className="text-base sm:text-lg font-black tracking-tight text-slate-700 hover:text-black transition-colors flex items-center gap-1.5">
              <span className="text-indigo-600 font-bold">///</span> Stripe
            </span>
            <span className="text-base sm:text-lg font-black tracking-tight text-slate-700 hover:text-black transition-colors flex items-center gap-1.5">
              <span className="text-blue-500">❖</span> Intercom
            </span>
            <span className="text-base sm:text-lg font-black tracking-tight text-slate-700 hover:text-black transition-colors flex items-center gap-1.5">
              <span className="text-red-600">▲</span> Databricks
            </span>
            <span className="text-base sm:text-lg font-black tracking-tight text-slate-700 hover:text-black transition-colors flex items-center gap-1.5">
              <span className="text-blue-500 font-bold">G</span> Google
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
