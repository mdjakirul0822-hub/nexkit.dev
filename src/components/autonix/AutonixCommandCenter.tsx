"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Bot, Cpu, TrendingUp, Layers, CheckCircle2, Shield, Activity, BarChart3, Zap } from 'lucide-react';

interface AutonixCommandCenterProps {
  onActionClick?: () => void;
}

export function AutonixCommandCenter({ onActionClick }: AutonixCommandCenterProps) {
  const [selectedAgent, setSelectedAgent] = useState('opus');

  const liveAgents = [
    {
      id: 'opus',
      name: 'Claude Opus 5.5',
      role: 'Lead Architect & Synthesis',
      status: 'Active',
      load: '92%',
      tasksToday: 28,
      speed: '44 tok/s',
      color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
    },
    {
      id: 'deepseek',
      name: 'DeepSeek V4.1 Flash',
      role: 'High-Frequency Sub-Agent Triage',
      status: 'Active',
      load: '98%',
      tasksToday: 412,
      speed: '124 tok/s',
      color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    },
    {
      id: 'gemini',
      name: 'Gemini 4 Argon',
      role: '5M Token Context Repository Indexer',
      status: 'Standby',
      load: '14%',
      tasksToday: 12,
      speed: '88 tok/s',
      color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30',
    },
    {
      id: 'guard',
      name: 'Security Guard Agent',
      role: 'Prompt Injection & PII Sanitizer',
      status: 'Shield Active',
      load: '100%',
      tasksToday: 1540,
      speed: '0.1ms',
      color: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
    },
  ];

  return (
    <section className="py-20 relative">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Grid: Left Copy & CTA, Right Dashboard UI Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* LEFT COLUMN: Heading & Action CTA (5 cols) */}
          <div className="lg:col-span-5 space-y-6 text-left">
            {/* Orange Badge matching video */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f97316]/10 border border-[#f97316]/30 text-[#fb923c] text-[11px] font-mono font-semibold tracking-wide">
              <span>PRODUCT OVERVIEW</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              A Command Center <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400">
                for Your AI Workforce
              </span>
            </h2>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-lg">
              Build, manage, and monitor all your autonomous AI agents in one unified local-first workspace. From simple background jobs to complex multi-agent cascades — NexKit gives you absolute visibility and deterministic control.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={onActionClick}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#f97316] to-[#ea580c] hover:from-[#fb923c] hover:to-[#f97316] text-white font-bold text-xs sm:text-sm shadow-[0_10px_25px_rgba(249,115,22,0.35)] transition-all cursor-pointer active:scale-95"
              >
                <span>See It In Action</span>
                <span className="w-6 h-6 rounded-xl bg-black/20 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                </span>
              </button>
            </div>

            {/* Quick bullets */}
            <div className="space-y-2.5 pt-2 text-xs font-mono text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Unified multi-provider token rate limiting</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Autonomous tool execution and retry loops</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% Client-Side zero telemetry privacy</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive High-End Dashboard UI Mock matching video (7 cols) */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/10 bg-[#090d18]/95 p-6 sm:p-8 backdrop-blur-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] space-y-6">
              
              {/* Dashboard Greeting Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/5">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    Good morning, Alex.
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5 font-mono">
                    Your autonomous AI agents handled <span className="text-orange-400 font-bold">64 tasks</span> yesterday.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-emerald-300 font-semibold">All Systems Nominal</span>
                </div>
              </div>

              {/* KPI Cards Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
                <div className="p-3.5 rounded-2xl bg-black/40 border border-white/5 space-y-1">
                  <span className="text-[10px] text-slate-500 uppercase">Revenue Impact</span>
                  <div className="text-lg font-bold text-white font-sans">$128,430</div>
                  <span className="text-[10px] text-emerald-400">+18.4%</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-black/40 border border-white/5 space-y-1">
                  <span className="text-[10px] text-slate-500 uppercase">Tasks Solved</span>
                  <div className="text-lg font-bold text-cyan-400 font-sans">2,341</div>
                  <span className="text-[10px] text-cyan-300">Zero wait-time</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-black/40 border border-white/5 space-y-1">
                  <span className="text-[10px] text-slate-500 uppercase">Active Agents</span>
                  <div className="text-lg font-bold text-indigo-400 font-sans">8 Fleet</div>
                  <span className="text-[10px] text-indigo-300">Autonomous</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-black/40 border border-white/5 space-y-1">
                  <span className="text-[10px] text-slate-500 uppercase">Tokens Trimmed</span>
                  <div className="text-lg font-bold text-emerald-400 font-sans">44.2M</div>
                  <span className="text-[10px] text-emerald-300">-$382 saved</span>
                </div>
              </div>

              {/* Visual Performance Activity Curve (SVG) */}
              <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">Agent Fleet Execution Velocity</span>
                  <span className="text-emerald-400 font-semibold">99.8% Success Rate</span>
                </div>

                <div className="h-28 w-full pt-2">
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 500 100" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="curveGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#f97316" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#f97316" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    {/* Fill */}
                    <path
                      d="M 0,80 Q 70,30 140,50 T 280,20 T 420,40 T 500,10 L 500,100 L 0,100 Z"
                      fill="url(#curveGradient)"
                    />
                    {/* Stroke */}
                    <path
                      d="M 0,80 Q 70,30 140,50 T 280,20 T 420,40 T 500,10"
                      fill="none"
                      stroke="#f97316"
                      strokeWidth="2.5"
                    />
                  </svg>
                </div>
              </div>

              {/* Active Agents Fleet Status List */}
              <div className="space-y-2">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                  Active Fleet Instances:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                  {liveAgents.map((ag) => (
                    <div
                      key={ag.id}
                      onClick={() => setSelectedAgent(ag.id)}
                      className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                        selectedAgent === ag.id
                          ? 'bg-white/[0.06] border-orange-500/40 text-white'
                          : 'bg-black/20 border-white/5 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate pr-2">
                        <span className={`w-2 h-2 rounded-full ${selectedAgent === ag.id ? 'bg-orange-400' : 'bg-slate-600'}`} />
                        <div className="truncate">
                          <span className="font-semibold text-white block truncate">{ag.name}</span>
                          <span className="text-[10px] text-slate-500 block truncate">{ag.role}</span>
                        </div>
                      </div>
                      <span className="text-[10px] font-semibold text-cyan-400 shrink-0">{ag.speed}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
