"use client";

import React, { useState, useEffect } from 'react';
import { Bot, Layers, ArrowRight, Zap, Copy, Check, Sparkles, RefreshCw, Code2, ShieldAlert, Cpu, Share2, Terminal } from 'lucide-react';
import { TOP_10_MODELS_DATA } from '@/data/aiModels';

export function AgentRouterStudio() {
  const [tier1Model, setTier1Model] = useState('deepseek-v4-1-flash'); // Fast & cheap
  const [tier2Model, setTier2Model] = useState('claude-opus-5-5'); // Peak reasoning
  const [tier3Model, setTier3Model] = useState('gemini-4-argon'); // Mega context fallback
  const [tier1TrafficPercent, setTier1TrafficPercent] = useState(82); // 82% handled by tier 1
  const [totalMonthlyTasks, setTotalMonthlyTasks] = useState(50000);
  const [activeTab, setActiveTab] = useState<'visual' | 'typescript' | 'python'>('visual');
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Load URL state params on mount
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const raf = window.requestAnimationFrame(() => {
      try {
        const p = new URLSearchParams(window.location.search);
        const t1 = p.get('t1');
        const t2 = p.get('t2');
        const t3 = p.get('t3');
        const traffic = p.get('traffic');
        const tasks = p.get('tasks');
        if (t1 && TOP_10_MODELS_DATA.some((m) => m.id === t1)) setTier1Model(t1);
        if (t2 && TOP_10_MODELS_DATA.some((m) => m.id === t2)) setTier2Model(t2);
        if (t3 && TOP_10_MODELS_DATA.some((m) => m.id === t3)) setTier3Model(t3);
        if (traffic && !isNaN(Number(traffic))) setTier1TrafficPercent(Number(traffic));
        if (tasks && !isNaN(Number(tasks))) setTotalMonthlyTasks(Number(tasks));
      } catch {}
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const handleShareLink = () => {
    if (typeof window === 'undefined') return;
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('t1', tier1Model);
      url.searchParams.set('t2', tier2Model);
      url.searchParams.set('t3', tier3Model);
      url.searchParams.set('traffic', String(tier1TrafficPercent));
      url.searchParams.set('tasks', String(totalMonthlyTasks));
      navigator.clipboard.writeText(url.toString());
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch (_) {}
  };

  const modelA = TOP_10_MODELS_DATA.find((m) => m.id === tier1Model)!;
  const modelB = TOP_10_MODELS_DATA.find((m) => m.id === tier2Model)!;
  const modelC = TOP_10_MODELS_DATA.find((m) => m.id === tier3Model)!;

  // Economics computation
  // Assume avg task: 1,500 input tokens, 450 output tokens
  const avgInputTokens = 1500;
  const avgOutputTokens = 450;

  const costPerTaskA = (avgInputTokens * modelA.inputPerM + avgOutputTokens * modelA.outputPerM) / 1000000;
  const costPerTaskB = (avgInputTokens * modelB.inputPerM + avgOutputTokens * modelB.outputPerM) / 1000000;
  const costPerTaskC = (avgInputTokens * modelC.inputPerM + avgOutputTokens * modelC.outputPerM) / 1000000;

  const tier2TrafficPercent = Math.round((100 - tier1TrafficPercent) * 0.85);
  const tier3TrafficPercent = 100 - tier1TrafficPercent - tier2TrafficPercent;

  const blendedCostPerTask =
    (tier1TrafficPercent / 100) * costPerTaskA +
    (tier2TrafficPercent / 100) * costPerTaskB +
    (tier3TrafficPercent / 100) * costPerTaskC;

  const naiveAllOpusMonthlyCost = totalMonthlyTasks * costPerTaskB;
  const routedMonthlyCost = totalMonthlyTasks * blendedCostPerTask;
  const monthlySavings = Math.max(0, naiveAllOpusMonthlyCost - routedMonthlyCost);
  const savingsPercent = Math.round((monthlySavings / naiveAllOpusMonthlyCost) * 100);

  // Generate TypeScript Boilerplate
  const generatedTsCode = `// NexKit Autonomous Model Cascade Router
// Blended cost: $${blendedCostPerTask.toFixed(4)}/task (Saves ${savingsPercent}% vs single-model approach)

export interface RoutingTask {
  prompt: string;
  contextTokens?: number;
  maxRetries?: number;
}

export class AutonomousModelCascade {
  private tier1Model = '${modelA.id}'; // Rank #${modelA.rank} ${modelA.name}
  private tier2Model = '${modelB.id}'; // Rank #${modelB.rank} ${modelB.name}
  private tier3Model = '${modelC.id}'; // Rank #${modelC.rank} ${modelC.name}

  async execute(task: RoutingTask): Promise<{ output: string; modelUsed: string; costUsd: number }> {
    // 1. Context Size Overflow Check -> Route to Mega-Context Tier
    if ((task.contextTokens || 0) > 120000) {
      return this.invokeTier3(task);
    }

    // 2. High-speed, Cost-Disruptive Execution via Tier 1
    try {
      const res = await this.invokeTier1(task);
      if (this.isConfident(res)) {
        return { output: res, modelUsed: this.tier1Model, costUsd: ${costPerTaskA.toFixed(5)} };
      }
    } catch (err) {
      console.warn("Tier 1 failover triggered, escalating to Tier 2:", err);
    }

    // 3. Fallback Escalation to Frontier Reasoning Model (Tier 2)
    const fallbackRes = await this.invokeTier2(task);
    return { output: fallbackRes, modelUsed: this.tier2Model, costUsd: ${costPerTaskB.toFixed(5)} };
  }

  private async invokeTier1(task: RoutingTask): Promise<string> {
    // Call ${modelA.name} API
    return "Synthesized result via Tier 1";
  }

  private async invokeTier2(task: RoutingTask): Promise<string> {
    // Call ${modelB.name} API
    return "Deep reasoning result via Tier 2";
  }

  private async invokeTier3(task: RoutingTask): Promise<{ output: string; modelUsed: string; costUsd: number }> {
    // Call ${modelC.name} (${modelC.contextWindow} Window)
    return { output: "Long-context digestion", modelUsed: this.tier3Model, costUsd: ${costPerTaskC.toFixed(5)} };
  }

  private isConfident(response: string): boolean {
    return response.length > 20 && !response.includes("NEEDS_ESCALATION");
  }
}`;

  // Generate Python Boilerplate
  const generatedPyCode = `# NexKit Autonomous Multi-Model Routing Cascade
# Projected Monthly Savings: $${Math.round(monthlySavings).toLocaleString()} (${savingsPercent}%)

import asyncio
from typing import Dict, Any

class AutonomousModelCascade:
    def __init__(self):
        self.tier1_model = "${modelA.id}"  # ${modelA.name} ($${modelA.inputPerM}/1M)
        self.tier2_model = "${modelB.id}"  # ${modelB.name} ($${modelB.inputPerM}/1M)
        self.tier3_model = "${modelC.id}"  # ${modelC.name} (${modelC.contextWindow})

    async def execute(self, prompt: str, token_estimate: int = 1500) -> Dict[str, Any]:
        # Rule 1: Massive context threshold -> Tier 3
        if token_estimate > 120_000:
            return await self._call_model(self.tier3_model, prompt, unit_cost=${costPerTaskC.toFixed(5)})

        # Rule 2: Execute fast primary model (Tier 1)
        try:
            result = await self._call_model(self.tier1_model, prompt, unit_cost=${costPerTaskA.toFixed(5)})
            if self._verify_quality(result["output"]):
                return result
        except Exception as e:
            print(f"Tier 1 failure, escalating to Tier 2: {e}")

        # Rule 3: Escalate to Frontier Peak Reasoning (Tier 2)
        return await self._call_model(self.tier2_model, prompt, unit_cost=${costPerTaskB.toFixed(5)})

    async def _call_model(self, model: str, prompt: str, unit_cost: float) -> Dict[str, Any]:
        # Connect to native LLM SDK
        return {"output": f"Completed via {model}", "model_used": model, "cost_usd": unit_cost}

    def _verify_quality(self, output: str) -> bool:
        return len(output) > 20 and "UNCERTAIN" not in output
`;

  const handleCopyCode = () => {
    const textToCopy = activeTab === 'typescript' ? generatedTsCode : generatedPyCode;
    navigator.clipboard.writeText(textToCopy);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-[#0a1526] via-[#091b24] to-[#140e24] border border-cyan-500/25 flex flex-wrap items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center text-black shadow-lg shadow-cyan-500/20 shrink-0">
            <Layers className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-extrabold text-white text-base sm:text-lg tracking-tight">
                AI Agent Multi-Model Cascade &amp; Router
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-400/40 text-[10px] font-mono">
                Production Architecture
              </span>
            </div>
            <p className="text-slate-300 text-xs mt-1">
              Design a 3-tier cascade combining low-cost fast execution with frontier reasoning and mega-context failover.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShareLink}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 text-xs font-mono transition-all"
            title="Share current cascade configuration"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copiedLink ? 'Link Copied!' : 'Share Cascade'}</span>
          </button>
        </div>
      </div>

      {/* KPI Economics Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl border border-white/10 bg-[#090b12] space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Monthly Task Volume</span>
          <div className="text-xl sm:text-2xl font-black text-white">
            {totalMonthlyTasks.toLocaleString()}
          </div>
          <span className="text-[11px] font-mono text-cyan-400">tasks / month</span>
        </div>

        <div className="p-4 rounded-2xl border border-white/10 bg-[#090b12] space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Blended Cost / Task</span>
          <div className="text-xl sm:text-2xl font-black text-emerald-400">
            ${blendedCostPerTask.toFixed(4)}
          </div>
          <span className="text-[11px] font-mono text-emerald-300">vs ${(costPerTaskB).toFixed(4)} single-model</span>
        </div>

        <div className="p-4 rounded-2xl border border-white/10 bg-[#090b12] space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Monthly Cascade Bill</span>
          <div className="text-xl sm:text-2xl font-black text-white">
            ${Math.round(routedMonthlyCost).toLocaleString()}
          </div>
          <span className="text-[11px] font-mono text-slate-400">down from ${Math.round(naiveAllOpusMonthlyCost).toLocaleString()}</span>
        </div>

        <div className="p-4 rounded-2xl border border-emerald-500/30 bg-emerald-950/30 space-y-1">
          <span className="text-[10px] font-mono text-emerald-300 uppercase">Total Monthly Savings</span>
          <div className="text-xl sm:text-2xl font-black text-emerald-400">
            ${Math.round(monthlySavings).toLocaleString()}
          </div>
          <span className="text-[11px] font-mono text-emerald-300 font-bold">
            {savingsPercent}% token savings
          </span>
        </div>
      </div>

      {/* Cascade Tier Controls */}
      <div className="p-5 rounded-3xl bg-slate-900/60 border border-white/10 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Tier 1 Selection */}
          <div className="p-4 rounded-2xl bg-black/40 border border-cyan-500/30 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-400/40 font-bold">
                Tier 1: Fast &amp; Cheap
              </span>
              <span className="text-slate-400">{tier1TrafficPercent}% traffic</span>
            </div>

            <select
              value={tier1Model}
              onChange={(e) => setTier1Model(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-slate-900 border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
            >
              {TOP_10_MODELS_DATA.map((m) => (
                <option key={m.id} value={m.id}>
                  #{m.rank} {m.name} (${m.inputPerM}/1M)
                </option>
              ))}
            </select>

            <div className="text-[11px] text-slate-400 leading-relaxed">
              Handles high-volume extraction, fast tool calls, and classification with minimum latency.
            </div>
          </div>

          {/* Tier 2 Selection */}
          <div className="p-4 rounded-2xl bg-black/40 border border-indigo-500/30 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-400/40 font-bold">
                Tier 2: Peak Reasoning
              </span>
              <span className="text-slate-400">{tier2TrafficPercent}% traffic</span>
            </div>

            <select
              value={tier2Model}
              onChange={(e) => setTier2Model(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-slate-900 border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-indigo-400"
            >
              {TOP_10_MODELS_DATA.map((m) => (
                <option key={m.id} value={m.id}>
                  #{m.rank} {m.name} (${m.inputPerM}/1M)
                </option>
              ))}
            </select>

            <div className="text-[11px] text-slate-400 leading-relaxed">
              Escalation model for complex multi-step reasoning, architectural synthesis, and code validation.
            </div>
          </div>

          {/* Tier 3 Selection */}
          <div className="p-4 rounded-2xl bg-black/40 border border-amber-500/30 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-400/40 font-bold">
                Tier 3: Mega-Context / Failover
              </span>
              <span className="text-slate-400">{tier3TrafficPercent}% traffic</span>
            </div>

            <select
              value={tier3Model}
              onChange={(e) => setTier3Model(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-slate-900 border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-amber-400"
            >
              {TOP_10_MODELS_DATA.map((m) => (
                <option key={m.id} value={m.id}>
                  #{m.rank} {m.name} ({m.contextWindow})
                </option>
              ))}
            </select>

            <div className="text-[11px] text-slate-400 leading-relaxed">
              Invoked automatically for repositories &gt;120K tokens or multi-modal audio/video payloads.
            </div>
          </div>
        </div>

        {/* Traffic Distribution Slider */}
        <div className="pt-2 border-t border-white/5 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-300">Tier 1 Primary Resolution Rate</span>
            <span className="text-cyan-400 font-bold">{tier1TrafficPercent}% handled by Tier 1</span>
          </div>
          <input
            type="range"
            min="50"
            max="95"
            value={tier1TrafficPercent}
            onChange={(e) => setTier1TrafficPercent(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>
      </div>

      {/* Visual Pipeline Flow & Generated Boilerplate Tabs */}
      <div className="p-5 rounded-3xl bg-slate-900/60 border border-white/10 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('visual')}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
                activeTab === 'visual' ? 'bg-cyan-500 text-black font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Visual Cascade Flow
            </button>
            <button
              onClick={() => setActiveTab('typescript')}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
                activeTab === 'typescript' ? 'bg-cyan-500 text-black font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              TypeScript SDK
            </button>
            <button
              onClick={() => setActiveTab('python')}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
                activeTab === 'python' ? 'bg-cyan-500 text-black font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Python Async SDK
            </button>
          </div>

          {activeTab !== 'visual' && (
            <button
              onClick={handleCopyCode}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 text-xs font-mono hover:bg-cyan-500/30 transition-all cursor-pointer"
            >
              {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedCode ? 'Copied' : 'Copy Code'}</span>
            </button>
          )}
        </div>

        {activeTab === 'visual' ? (
          /* Visual Pipeline Flow Chart */
          <div className="p-6 rounded-2xl bg-black/40 border border-white/5 space-y-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono">
              <div className="p-4 rounded-xl bg-slate-900/90 border border-white/10 text-center w-full md:w-48">
                <span className="text-[10px] text-slate-500 block uppercase">Client Task Input</span>
                <span className="text-white font-bold block mt-1">Prompt / Sub-Agent</span>
                <span className="text-[10px] text-cyan-400 font-semibold mt-1 block">100% Volume</span>
              </div>

              <ArrowRight className="w-5 h-5 text-slate-600 rotate-90 md:rotate-0 shrink-0" />

              <div className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-500/40 text-center w-full md:w-56 shadow-lg shadow-cyan-500/10">
                <span className="text-[10px] text-cyan-400 block uppercase">Tier 1 Fast Triage</span>
                <span className="text-white font-bold block mt-1">{modelA.name}</span>
                <span className="text-[10px] text-emerald-400 font-semibold mt-1 block">{tier1TrafficPercent}% resolved here</span>
              </div>

              <div className="flex flex-col gap-2 w-full md:w-56">
                <div className="p-3 rounded-xl bg-indigo-950/40 border border-indigo-500/40 text-center">
                  <span className="text-[10px] text-indigo-300 block uppercase">Tier 2 Reasoning Escalation</span>
                  <span className="text-white font-bold block text-xs mt-0.5">{modelB.name}</span>
                  <span className="text-[10px] text-indigo-300 font-semibold block">{tier2TrafficPercent}% escalated</span>
                </div>
                <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-500/40 text-center">
                  <span className="text-[10px] text-amber-300 block uppercase">Tier 3 Large Context</span>
                  <span className="text-white font-bold block text-xs mt-0.5">{modelC.name}</span>
                  <span className="text-[10px] text-amber-300 font-semibold block">{tier3TrafficPercent}% context overflow</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-slate-300 leading-relaxed">
              💡 <strong>Architecture Note:</strong> By intercepting {tier1TrafficPercent}% of routine tool queries with #{modelA.rank} {modelA.name} ($0.08/1M), you save <strong>${Math.round(monthlySavings).toLocaleString()}</strong> per month while preserving #{modelB.rank} {modelB.name} for the top {tier2TrafficPercent}% critical decisions.
            </div>
          </div>
        ) : (
          /* Code View */
          <div className="relative">
            <pre className="p-4 rounded-2xl bg-black/60 border border-white/10 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed max-h-[380px]">
              {activeTab === 'typescript' ? generatedTsCode : generatedPyCode}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
