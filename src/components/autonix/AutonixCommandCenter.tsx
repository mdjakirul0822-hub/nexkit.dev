"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Bot, TrendingUp, ShieldCheck } from 'lucide-react';

export function AutonixCommandCenter() {
  const [activeTab, setActiveTab] = useState<'overview' | 'agents'>('overview');

  const agents = [
    {
      name: 'Tier-1 Cascade Triage Router',
      model: 'DeepSeek V4.1 Flash → Sonnet 5.5',
      tasks: '1,420 calls',
      status: 'Running',
      latency: '4ms',
      href: '/tools/agent-router-studio',
    },
    {
      name: 'Prompt Security & Jailbreak Guard',
      model: '8 Frontier Attack Vectors Audited',
      tasks: '380 prompts',
      status: 'Active',
      latency: '0.6ms',
      href: '/tools/prompt-security-guard',
    },
    {
      name: 'Client-Side PII & Secret Redactor',
      model: 'Local Regex + Entropy Scanner',
      tasks: '98 payloads',
      status: 'Protected',
      latency: '0.2ms',
      href: '/tools/pii-redactor',
    },
  ];

  return (
    <section id="command-center" className="py-20 bg-[#f4f3f0] relative">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ffedd5] text-[#c2410c] border border-[#fed7aa] text-[11px] font-mono font-semibold tracking-wide shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ea580c]" aria-hidden="true" />
                <span>PRODUCT OVERVIEW</span>
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-black text-[#111827] tracking-tight leading-[1.12]">
              A Command Center <br />
              for Your AI Workforce
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Design, benchmark, and audit your AI agent pipelines in one unified workstation. From token optimization to multi-model cascade routing — NexKit gives you full control.
            </p>

            <div className="pt-1">
              <Link
                href="/tools"
                className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#111827] text-white hover:bg-black font-semibold text-xs tracking-wider uppercase transition-all shadow-md group"
              >
                <span>Explore Free Tools</span>
                <span
                  aria-hidden="true"
                  className="w-6 h-6 rounded-full bg-[#ff5722] flex items-center justify-center text-white shrink-0 group-hover:translate-x-0.5 transition-transform"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </div>

            <div className="pt-4 border-t border-black/[0.06] space-y-2.5">
              <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                <span className="w-2 h-2 rounded-full bg-[#ff5722]" aria-hidden="true" />
                <span>Visual 3-tier AI cascade router with instant TypeScript &amp; Python export</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                <span className="w-2 h-2 rounded-full bg-[#ff5722]" aria-hidden="true" />
                <span>Real-time token economics across the World Top 10 Ranked AI models</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                <span className="w-2 h-2 rounded-full bg-[#ff5722]" aria-hidden="true" />
                <span>100% browser-sandboxed execution with zero server payload logging</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Dashboard UI */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.07)] border border-[#e5e4df]">
              {/* Dashboard Header Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-600">❖ NEXKIT CORE</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                    <span className="text-[11px] font-mono font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      LOCAL SANDBOX
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-[#111827] mt-1">
                    Engineering Telemetry Preview
                  </h3>
                  <p className="text-xs text-slate-600">
                    Cascade routing reduced monthly LLM spend by{' '}
                    <span className="font-bold text-[#111827]">68.4%</span> across 3 tiers.
                  </p>
                </div>

                {/* Accessible Dashboard Tabs */}
                <div
                  role="tablist"
                  aria-label="Command center views"
                  className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl text-xs font-semibold text-slate-600 self-start sm:self-auto"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'overview'}
                    onClick={() => setActiveTab('overview')}
                    className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                      activeTab === 'overview'
                        ? 'bg-white text-[#111827] shadow-xs'
                        : 'hover:text-slate-900'
                    }`}
                  >
                    Overview
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'agents'}
                    onClick={() => setActiveTab('agents')}
                    className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                      activeTab === 'agents'
                        ? 'bg-white text-[#111827] shadow-xs'
                        : 'hover:text-slate-900'
                    }`}
                  >
                    Pipelines (3)
                  </button>
                </div>
              </div>

              {activeTab === 'overview' ? (
                <>
                  {/* Top Stats Cards */}
                  <div className="grid grid-cols-3 gap-3 sm:gap-4 my-6">
                    <div className="p-3.5 sm:p-4 rounded-2xl bg-[#faf9f6] border border-[#ebe9e4]">
                      <p className="text-[11px] font-medium text-slate-600">Token Savings</p>
                      <p className="text-lg sm:text-2xl font-black text-[#111827] mt-0.5">$12,840</p>
                      <div className="flex items-center gap-1 text-[10px] text-emerald-700 font-semibold mt-1">
                        <TrendingUp className="w-3 h-3" aria-hidden="true" />
                        <span>-68.4% cost</span>
                      </div>
                    </div>

                    <div className="p-3.5 sm:p-4 rounded-2xl bg-[#faf9f6] border border-[#ebe9e4]">
                      <p className="text-[11px] font-medium text-slate-600">Payloads Audited</p>
                      <p className="text-lg sm:text-2xl font-black text-[#111827] mt-0.5">2,341</p>
                      <div className="flex items-center gap-1 text-[10px] text-emerald-700 font-semibold mt-1">
                        <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                        <span>0 cloud leaks</span>
                      </div>
                    </div>

                    <div className="p-3.5 sm:p-4 rounded-2xl bg-[#faf9f6] border border-[#ebe9e4]">
                      <p className="text-[11px] font-medium text-slate-600">AST Velocity</p>
                      <p className="text-lg sm:text-2xl font-black text-[#111827] mt-0.5">0.2ms</p>
                      <div className="flex items-center gap-1 text-[10px] text-slate-600 font-medium mt-1">
                        <span>In-browser V8</span>
                      </div>
                    </div>
                  </div>

                  {/* Chart Overview */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-[#faf9f6] border border-[#ebe9e4]">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4 className="text-xs font-bold text-[#111827]">Throughput &amp; Efficiency Curve</h4>
                        <p className="text-[11px] text-slate-600">Multi-model cascade efficiency index</p>
                      </div>
                      <span className="text-xs font-mono font-bold text-[#c2410c]">
                        99.4% SLA
                      </span>
                    </div>

                    <div className="relative h-28 w-full" aria-hidden="true">
                      <svg className="w-full h-full overflow-visible" viewBox="0 0 500 100" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="revenueGradLight" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#ff5722" stopOpacity="0.25" />
                            <stop offset="100%" stopColor="#ff5722" stopOpacity="0.0" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M 0 80 Q 80 65, 150 45 T 300 35 T 420 15 T 500 8 L 500 100 L 0 100 Z"
                          fill="url(#revenueGradLight)"
                        />
                        <path
                          d="M 0 80 Q 80 65, 150 45 T 300 35 T 420 15 T 500 8"
                          fill="none"
                          stroke="#ff5722"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                        <circle cx="420" cy="15" r="5" fill="#ff5722" stroke="#ffffff" strokeWidth="2" />
                      </svg>
                    </div>

                    <div className="flex justify-between items-center text-[10px] font-mono text-slate-600 mt-2 pt-2 border-t border-slate-200/60">
                      <span>Tier 1: Fast Triage</span>
                      <span className="text-slate-800 font-semibold">Tier 2: Deep Reasoning</span>
                      <span>Tier 3: 2M Fallback</span>
                    </div>
                  </div>
                </>
              ) : (
                <div className="my-6 p-4 rounded-2xl bg-[#faf9f6] border border-[#ebe9e4] space-y-2">
                  <p className="text-xs font-bold text-[#111827]">
                    Click any pipeline below to launch its interactive studio
                  </p>
                  <p className="text-xs text-slate-600">
                    Each pipeline runs 100% locally in your browser tab and exports ready-to-ship TypeScript or Python code.
                  </p>
                </div>
              )}

              {/* Live Agents Status Rows */}
              <div className="mt-5 space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  ACTIVE NEXKIT PIPELINES
                </p>
                {agents.map((agent) => (
                  <Link
                    key={agent.name}
                    href={agent.href}
                    className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#e5e4df] text-xs hover:border-[#ff5722]/60 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700 group-hover:bg-[#fff7ed]">
                        <Bot className="w-4 h-4 text-[#ff5722]" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-bold text-[#111827] group-hover:text-[#c2410c] transition-colors">
                          {agent.name}
                        </p>
                        <p className="text-[11px] text-slate-600">
                          {activeTab === 'agents' ? agent.model : `${agent.tasks} simulated`}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-mono text-slate-600">{agent.latency}</span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
                        {agent.status}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
