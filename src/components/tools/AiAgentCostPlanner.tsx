"use client";

import React, { useState } from 'react';
import { Bot, TrendingUp, Sparkles, Copy, Check, RefreshCw, Cpu, Layers, DollarSign, ArrowRight } from 'lucide-react';

interface ModelPricing {
  id: string;
  name: string;
  provider: 'OpenAI' | 'Anthropic' | 'Google' | 'DeepSeek';
  inputPerM: number;
  cachedInputPerM: number;
  outputPerM: number;
  badge?: string;
}

const PROVIDER_MODELS: ModelPricing[] = [
  { id: 'gpt-4o-mini', name: 'GPT-4o Mini', provider: 'OpenAI', inputPerM: 0.15, cachedInputPerM: 0.075, outputPerM: 0.60, badge: 'Budget Leader' },
  { id: 'gpt-4o', name: 'GPT-4o', provider: 'OpenAI', inputPerM: 2.50, cachedInputPerM: 1.25, outputPerM: 10.00 },
  { id: 'claude-3-5-haiku', name: 'Claude 3.5 Haiku', provider: 'Anthropic', inputPerM: 0.80, cachedInputPerM: 0.08, outputPerM: 4.00, badge: 'Fast Reasoning' },
  { id: 'claude-3-5-sonnet', name: 'Claude 3.5 Sonnet', provider: 'Anthropic', inputPerM: 3.00, cachedInputPerM: 0.30, outputPerM: 15.00, badge: 'Top Benchmark' },
  { id: 'gemini-1-5-flash', name: 'Gemini 1.5 Flash', provider: 'Google', inputPerM: 0.075, cachedInputPerM: 0.01875, outputPerM: 0.30, badge: 'Ultra Cheap' },
  { id: 'gemini-1-5-pro', name: 'Gemini 1.5 Pro', provider: 'Google', inputPerM: 1.25, cachedInputPerM: 0.3125, outputPerM: 5.00 },
  { id: 'deepseek-v3', name: 'DeepSeek V3', provider: 'DeepSeek', inputPerM: 0.14, cachedInputPerM: 0.014, outputPerM: 0.28, badge: 'Cost Disruptor' },
];

export function AiAgentCostPlanner() {
  // Workload inputs
  const [dailyAgentRuns, setDailyAgentRuns] = useState(2500);
  const [toolCallsPerRun, setToolCallsPerRun] = useState(4);
  const [inputTokensPerCall, setInputTokensPerCall] = useState(1400);
  const [outputTokensPerCall, setOutputTokensPerCall] = useState(380);
  const [cacheHitRate, setCacheHitRate] = useState(60); // %
  const [retryRate, setRetryRate] = useState(5); // %
  const [copied, setCopied] = useState(false);

  // Calculations
  const monthlyDays = 30;
  const totalCallsPerRun = toolCallsPerRun * (1 + retryRate / 100);
  const totalMonthlyRuns = dailyAgentRuns * monthlyDays;
  const totalMonthlyCalls = totalMonthlyRuns * totalCallsPerRun;

  const totalMonthlyRawInputTokens = totalMonthlyCalls * inputTokensPerCall;
  const totalMonthlyOutputTokens = totalMonthlyCalls * outputTokensPerCall;

  const cachedInputTokens = totalMonthlyRawInputTokens * (cacheHitRate / 100);
  const uncachedInputTokens = totalMonthlyRawInputTokens - cachedInputTokens;

  // Calculate costs per model
  const modelEstimates = PROVIDER_MODELS.map((m) => {
    const inputCost = (uncachedInputTokens / 1000000) * m.inputPerM;
    const cachedCost = (cachedInputTokens / 1000000) * m.cachedInputPerM;
    const outputCost = (totalMonthlyOutputTokens / 1000000) * m.outputPerM;
    const totalCost = inputCost + cachedCost + outputCost;
    const costPerRun = totalCost / totalMonthlyRuns;

    // Savings from caching
    const costWithoutCache = ((totalMonthlyRawInputTokens / 1000000) * m.inputPerM) + outputCost;
    const cacheSavings = Math.max(0, costWithoutCache - totalCost);

    return {
      ...m,
      inputCost,
      cachedCost,
      outputCost,
      totalCost,
      costPerRun,
      cacheSavings,
    };
  }).sort((a, b) => a.totalCost - b.totalCost);

  const cheapest = modelEstimates[0];
  const flagshipSonnet = modelEstimates.find((m) => m.id === 'claude-3-5-sonnet') || modelEstimates[modelEstimates.length - 1];

  const handleCopyReport = () => {
    const report = `🤖 AI Agent Workload & Multi-Model Cost Audit (via NexKit.dev)
• Daily Agent Runs: ${dailyAgentRuns.toLocaleString()} runs/day (~${totalMonthlyRuns.toLocaleString()} runs/mo)
• Tool Calls per Run: ${toolCallsPerRun} calls (+${retryRate}% retry margin)
• Monthly Invocations: ${Math.round(totalMonthlyCalls).toLocaleString()} calls
• Avg Tokens/Call: ${inputTokensPerCall} input / ${outputTokensPerCall} output (${cacheHitRate}% cached)

Estimated Monthly Costs Across Providers:
${modelEstimates
  .map(
    (m) =>
      `• ${m.name} (${m.provider}): $${Math.round(m.totalCost).toLocaleString()}/mo ($${m.costPerRun.toFixed(4)}/run)`
  )
  .join('\n')}

💡 Recommendation:
Switching loop calls to ${cheapest.name} while reserving ${flagshipSonnet.name} for final summaries saves up to ${Math.round(
      ((flagshipSonnet.totalCost - cheapest.totalCost) / flagshipSonnet.totalCost) * 100
    )}% of monthly budget.`;

    navigator.clipboard.writeText(report);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-cyan-400">
          <Bot className="w-4 h-4" />
          <span className="font-semibold">Full AI Agent Multi-Step Workload & Provider Cost Matrix</span>
        </div>
        <button
          onClick={handleCopyReport}
          className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-medium transition-all"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied' : 'Export Workload Audit'}</span>
        </button>
      </div>

      {/* KPI Workload Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl border border-white/10 bg-[#090b12] space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Monthly Agent Invocations</span>
          <div className="text-xl sm:text-2xl font-black text-white">
            {Math.round(totalMonthlyCalls).toLocaleString()}
          </div>
          <span className="text-[11px] font-mono text-slate-400">
            {totalMonthlyRuns.toLocaleString()} full runs
          </span>
        </div>

        <div className="p-4 rounded-xl border border-white/10 bg-[#090b12] space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Monthly Input Tokens</span>
          <div className="text-xl sm:text-2xl font-black text-cyan-400">
            {(totalMonthlyRawInputTokens / 1000000).toFixed(1)}M
          </div>
          <span className="text-[11px] font-mono text-cyan-300/80">
            {cacheHitRate}% cached tokens
          </span>
        </div>

        <div className="p-4 rounded-xl border border-white/10 bg-[#090b12] space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Monthly Output Tokens</span>
          <div className="text-xl sm:text-2xl font-black text-indigo-400">
            {(totalMonthlyOutputTokens / 1000000).toFixed(1)}M
          </div>
          <span className="text-[11px] font-mono text-indigo-300/80">
            Avg {outputTokensPerCall} toks / call
          </span>
        </div>

        <div className="p-4 rounded-xl border border-white/10 bg-[#090b12] space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Lowest Monthly Cost</span>
          <div className="text-xl sm:text-2xl font-black text-emerald-400">
            ${Math.round(cheapest.totalCost).toLocaleString()}
          </div>
          <span className="text-[11px] font-mono text-emerald-300/80">
            with {cheapest.name}
          </span>
        </div>
      </div>

      {/* Interactive Sliders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-5 rounded-2xl border border-white/10 bg-[#090b12] text-xs font-mono">
        {/* Left Inputs */}
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-slate-300 mb-1">
              <span>Daily Agent Tasks / Runs:</span>
              <span className="text-cyan-400 font-bold">{dailyAgentRuns.toLocaleString()} runs</span>
            </div>
            <input
              type="range"
              min="100"
              max="20000"
              step="100"
              value={dailyAgentRuns}
              onChange={(e) => setDailyAgentRuns(Number(e.target.value))}
              className="w-full accent-cyan-400 bg-slate-800 h-1.5 rounded"
            />
          </div>

          <div>
            <div className="flex justify-between text-slate-300 mb-1">
              <span>Tool Calls / Loops per Task:</span>
              <span className="text-cyan-400 font-bold">{toolCallsPerRun} tool calls</span>
            </div>
            <input
              type="range"
              min="1"
              max="20"
              value={toolCallsPerRun}
              onChange={(e) => setToolCallsPerRun(Number(e.target.value))}
              className="w-full accent-cyan-400 bg-slate-800 h-1.5 rounded"
            />
          </div>

          <div>
            <div className="flex justify-between text-slate-300 mb-1">
              <span>Retry / Error Margin Rate:</span>
              <span className="text-rose-400 font-bold">{retryRate}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="25"
              value={retryRate}
              onChange={(e) => setRetryRate(Number(e.target.value))}
              className="w-full accent-rose-400 bg-slate-800 h-1.5 rounded"
            />
          </div>
        </div>

        {/* Right Inputs */}
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-slate-300 mb-1">
              <span>Avg Input Tokens (Context + System):</span>
              <span className="text-violet-400 font-bold">{inputTokensPerCall.toLocaleString()} toks</span>
            </div>
            <input
              type="range"
              min="200"
              max="15000"
              step="100"
              value={inputTokensPerCall}
              onChange={(e) => setInputTokensPerCall(Number(e.target.value))}
              className="w-full accent-violet-400 bg-slate-800 h-1.5 rounded"
            />
          </div>

          <div>
            <div className="flex justify-between text-slate-300 mb-1">
              <span>Avg Output Tokens per Tool Call:</span>
              <span className="text-indigo-400 font-bold">{outputTokensPerCall.toLocaleString()} toks</span>
            </div>
            <input
              type="range"
              min="50"
              max="3000"
              step="50"
              value={outputTokensPerCall}
              onChange={(e) => setOutputTokensPerCall(Number(e.target.value))}
              className="w-full accent-indigo-400 bg-slate-800 h-1.5 rounded"
            />
          </div>

          <div>
            <div className="flex justify-between text-slate-300 mb-1">
              <span>Prompt Cache Hit Rate:</span>
              <span className="text-emerald-400 font-bold">{cacheHitRate}% cached</span>
            </div>
            <input
              type="range"
              min="0"
              max="95"
              step="5"
              value={cacheHitRate}
              onChange={(e) => setCacheHitRate(Number(e.target.value))}
              className="w-full accent-emerald-400 bg-slate-800 h-1.5 rounded"
            />
          </div>
        </div>
      </div>

      {/* Comparative Provider Breakdown Table */}
      <div className="rounded-2xl border border-white/10 bg-[#090b12] overflow-hidden">
        <div className="px-5 py-3 border-b border-white/5 bg-slate-900/80 flex items-center justify-between text-xs font-mono text-slate-400">
          <span>Multi-Provider Model Comparison (Ordered by Monthly Cost)</span>
          <span className="text-[11px] text-cyan-400">Includes prompt caching discount</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-white/5 text-slate-500 text-[11px]">
                <th className="py-3 px-4 font-normal">MODEL</th>
                <th className="py-3 px-4 font-normal">PROVIDER</th>
                <th className="py-3 px-4 font-normal">INPUT / 1M</th>
                <th className="py-3 px-4 font-normal">OUTPUT / 1M</th>
                <th className="py-3 px-4 font-normal">COST / RUN</th>
                <th className="py-3 px-4 font-normal text-right">TOTAL MONTHLY</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {modelEstimates.map((m) => (
                <tr key={m.id} className="hover:bg-slate-900/40 transition-colors">
                  <td className="py-3 px-4 text-white font-semibold flex items-center gap-2">
                    <span>{m.name}</span>
                    {m.badge && (
                      <span className="text-[10px] px-1.5 py-0.2 rounded bg-cyan-950 text-cyan-400 border border-cyan-800/40 font-normal">
                        {m.badge}
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-slate-400">{m.provider}</td>
                  <td className="py-3 px-4 text-slate-300">
                    ${m.inputPerM.toFixed(2)}
                    <span className="text-[10px] text-slate-500 block">
                      (${m.cachedInputPerM.toFixed(3)} cached)
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-300">${m.outputPerM.toFixed(2)}</td>
                  <td className="py-3 px-4 text-slate-300 font-bold">${m.costPerRun.toFixed(4)}</td>
                  <td className="py-3 px-4 text-right">
                    <span className="text-base font-extrabold text-white">
                      ${Math.round(m.totalCost).toLocaleString()}
                    </span>
                    <span className="text-[10px] text-emerald-400 block">
                      Saved ${Math.round(m.cacheSavings)} via cache
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
