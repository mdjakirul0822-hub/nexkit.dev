"use client";

import React, { useState } from 'react';
import { ArrowRight, Bot, TrendingUp } from 'lucide-react';

export function AutonixCommandCenter() {
  const [activeTab, setActiveTab] = useState<'overview' | 'agents' | 'logs'>('overview');

  const agents = [
    { name: 'Customer Support Triager', tasks: '1,420 calls', status: 'Running', latency: '4ms' },
    { name: 'Market Competitor Scanner', tasks: '380 sources', status: 'Active', latency: '18ms' },
    { name: 'DevOps Sentry & Incident Bot', tasks: '98 commits', status: 'Standby', latency: '0.8ms' },
  ];

  return (
    <section id="command-center" className="py-20 bg-[#f4f3f0] relative">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Grid: Left Copy, Right Interactive Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* LEFT COLUMN: Section Description matching video (5 cols) */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ffedd5] text-[#c2410c] border border-[#fed7aa] text-[11px] font-mono font-semibold tracking-wide shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ea580c]" />
                <span>PRODUCT OVERVIEW</span>
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-black text-[#111827] tracking-tight leading-[1.12]">
              A Command Center <br />
              for Your AI Workforce
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Build, manage, and monitor all your AI agents in one unified workspace. From simple tasks to complex multi-agent workflows — Autonix gives you full control.
            </p>

            <div className="pt-1">
              <a
                href="#tools"
                className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#111827] text-white hover:bg-black font-semibold text-xs tracking-wider uppercase transition-all shadow-md group"
              >
                <span>Explore Free Tools</span>
                <span className="w-6 h-6 rounded-full bg-[#ff5722] flex items-center justify-center text-white shrink-0 group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            </div>

            {/* Feature Bullets matching video */}
            <div className="pt-4 border-t border-black/[0.06] space-y-2.5">
              <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                <span className="w-2 h-2 rounded-full bg-[#ff5722]" />
                <span>Visual agent workflow builder with zero code requirements</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                <span className="w-2 h-2 rounded-full bg-[#ff5722]" />
                <span>Real-time monitoring, telemetry, and autonomous error recovery</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                <span className="w-2 h-2 rounded-full bg-[#ff5722]" />
                <span>Multi-agent orchestration with consensus voting and fallback routing</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Light Dashboard UI matching video (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.07)] border border-[#e5e4df]">
              
              {/* Dashboard Header Bar matching video */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-400">❖ AUTONIX CORE</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span className="text-[11px] font-mono font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      LIVE
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-[#111827] mt-1">
                    Good morning, Alex
                  </h3>
                  <p className="text-xs text-slate-500">
                    Your AI agents handled <span className="font-bold text-[#111827]">64 tasks</span> yesterday.
                  </p>
                </div>

                {/* Dashboard Tabs */}
                <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl text-xs font-semibold text-slate-600">
                  <button
                    onClick={() => setActiveTab('overview')}
                    className={`px-3 py-1.5 rounded-lg transition-all ${
                      activeTab === 'overview'
                        ? 'bg-white text-[#111827] shadow-xs'
                        : 'hover:text-slate-900'
                    }`}
                  >
                    Overview
                  </button>
                  <button
                    onClick={() => setActiveTab('agents')}
                    className={`px-3 py-1.5 rounded-lg transition-all ${
                      activeTab === 'agents'
                        ? 'bg-white text-[#111827] shadow-xs'
                        : 'hover:text-slate-900'
                    }`}
                  >
                    Agents (3)
                  </button>
                </div>
              </div>

              {/* Top Stats Cards matching video */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 my-6">
                <div className="p-3.5 sm:p-4 rounded-2xl bg-[#faf9f6] border border-[#ebe9e4]">
                  <p className="text-[11px] font-medium text-slate-500">Total Revenue</p>
                  <p className="text-lg sm:text-2xl font-black text-[#111827] mt-0.5">$128,430</p>
                  <div className="flex items-center gap-1 text-[10px] text-emerald-600 font-semibold mt-1">
                    <TrendingUp className="w-3 h-3" />
                    <span>+18.4%</span>
                  </div>
                </div>

                <div className="p-3.5 sm:p-4 rounded-2xl bg-[#faf9f6] border border-[#ebe9e4]">
                  <p className="text-[11px] font-medium text-slate-500">Orders Handled</p>
                  <p className="text-lg sm:text-2xl font-black text-[#111827] mt-0.5">2,341</p>
                  <div className="flex items-center gap-1 text-[10px] text-emerald-600 font-semibold mt-1">
                    <TrendingUp className="w-3 h-3" />
                    <span>+6.2%</span>
                  </div>
                </div>

                <div className="p-3.5 sm:p-4 rounded-2xl bg-[#faf9f6] border border-[#ebe9e4]">
                  <p className="text-[11px] font-medium text-slate-500">Top Products</p>
                  <p className="text-lg sm:text-2xl font-black text-[#111827] mt-0.5">$42,320</p>
                  <div className="flex items-center gap-1 text-[10px] text-slate-500 font-medium mt-1">
                    <span>99.4% accuracy</span>
                  </div>
                </div>
              </div>

              {/* Chart / Revenue Overview matching video */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#faf9f6] border border-[#ebe9e4]">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-xs font-bold text-[#111827]">Revenue Overview</h4>
                    <p className="text-[11px] text-slate-500">Autonomous sales & triage impact</p>
                  </div>
                  <span className="text-xs font-mono font-bold text-[#ff5722]">
                    $128,430.00
                  </span>
                </div>

                {/* SVG Curve Chart */}
                <div className="relative h-28 w-full">
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 500 100" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="revenueGradLight" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#ff5722" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#ff5722" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    {/* Area under curve */}
                    <path
                      d="M 0 80 Q 80 65, 150 45 T 300 35 T 420 15 T 500 8 L 500 100 L 0 100 Z"
                      fill="url(#revenueGradLight)"
                    />
                    {/* Orange trend line */}
                    <path
                      d="M 0 80 Q 80 65, 150 45 T 300 35 T 420 15 T 500 8"
                      fill="none"
                      stroke="#ff5722"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    {/* Peak highlight circle */}
                    <circle cx="420" cy="15" r="5" fill="#ff5722" stroke="#ffffff" strokeWidth="2" />
                  </svg>
                </div>

                <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 mt-2 pt-2 border-t border-slate-200/60">
                  <span>14 Apr - 20 Apr</span>
                  <span className="text-slate-600 font-semibold">Peak: $18,920 / day</span>
                  <span>21 Apr - 28 Apr</span>
                </div>
              </div>

              {/* Live Agents Status Rows */}
              <div className="mt-5 space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  ACTIVE AUTONOMOUS WORKFORCE
                </p>
                {agents.map((agent, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#e5e4df] text-xs hover:border-slate-300 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700">
                        <Bot className="w-3.5 h-3.5 text-[#ff5722]" />
                      </div>
                      <div>
                        <p className="font-bold text-[#111827]">{agent.name}</p>
                        <p className="text-[10px] text-slate-500">{agent.tasks} handled</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-mono text-slate-500">{agent.latency}</span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        {agent.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
