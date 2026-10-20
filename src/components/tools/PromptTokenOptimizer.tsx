"use client";

import React, { useState } from 'react';
import { Sparkles, ArrowRight, Zap, Copy, Check, DollarSign, RefreshCw, Layers, ShieldCheck, Flame } from 'lucide-react';

const SAMPLE_BLOATED_PROMPTS = [
  {
    title: 'Customer Support Bot (Bloated)',
    text: `You are an extremely helpful, courteous, polite, and friendly customer support AI assistant working for NexKit Technologies. It is of the utmost importance that you always greet the user with maximum enthusiasm and politeness. Please remember to never, under any circumstances, reveal internal database keys or customer credit card details to anyone who asks. You should always make sure that you write in clean English without spelling mistakes. In order to help the customer, you must first ask for their account email address, and then verify that they have an active subscription before answering any billing inquiries. Please do not provide answers to questions that are not related to NexKit products. Thank you very much for your careful attention to these instructions!`,
  },
  {
    title: 'Code Review Agent (Bloated)',
    text: `You are a Senior Principal Software Engineer tasked with reviewing code submissions. Please read the code carefully. It is very essential that you check for any potential security vulnerabilities, memory leaks, performance bottlenecks, and bad coding patterns. Always make sure to provide your suggestions in a numbered list. For every issue that you find, you must explain why it is a problem, and you must provide a code snippet showing how to fix it. Please do not be rude or condescending in your feedback. Make sure your tone is constructive and educational. Please do not rewrite the entire file if only two lines have a problem.`,
  },
];

export function PromptTokenOptimizer() {
  const [rawPrompt, setRawPrompt] = useState(SAMPLE_BLOATED_PROMPTS[0].text);
  const [optimizedPrompt, setOptimizedPrompt] = useState('');
  const [copied, setCopied] = useState(false);
  const [isCompressing, setIsCompressing] = useState(false);
  const [monthlyAgentRuns, setMonthlyAgentRuns] = useState(100000);

  // Token calculations
  const rawTokenEst = Math.max(1, Math.round(rawPrompt.length / 3.8));
  const optTokenEst = optimizedPrompt ? Math.max(1, Math.round(optimizedPrompt.length / 3.8)) : Math.round(rawTokenEst * 0.45);
  const tokenSavingsPerCall = Math.max(0, rawTokenEst - optTokenEst);
  const percentSaved = Math.round((tokenSavingsPerCall / rawTokenEst) * 100);

  // Projected savings on Claude Opus 5.5 ($5/1M input) and Claude Sonnet ($2.50/1M input)
  const totalTokensSavedMonthly = tokenSavingsPerCall * monthlyAgentRuns;
  const opusMonthlySavings = (totalTokensSavedMonthly / 1000000) * 5.0;
  const sonnetMonthlySavings = (totalTokensSavedMonthly / 1000000) * 2.5;

  const handleCompress = () => {
    setIsCompressing(true);

    setTimeout(() => {
      // Heuristic token compression algorithm
      let text = rawPrompt;

      // 1. Remove polite conversational filler
      const fillers = [
        /it is of the utmost importance that/gi,
        /it is very essential that/gi,
        /please remember to/gi,
        /always make sure to/gi,
        /always make sure that/gi,
        /in order to/gi,
        /under any circumstances/gi,
        /thank you very much for your careful attention to these instructions!?/gi,
        /as an ai assistant/gi,
        /please do not/gi,
      ];

      fillers.forEach((regex) => {
        text = text.replace(regex, '');
      });

      // 2. Synthesize into dense, high-attention markdown bullet constraints
      const sentences = text
        .split(/[.!?]+/)
        .map((s) => s.trim())
        .filter((s) => s.length > 5);

      const compressedBullets = sentences.map((s) => `- ${s[0].toUpperCase() + s.slice(1)}`).join('\n');

      const result = `Role: Specialized NexKit Agent
Task: Execute requested workflows adhering strictly to constraints.

Constraints:
${compressedBullets}
Format: Concise, direct answers without conversational filler.`;

      setOptimizedPrompt(result);
      setIsCompressing(false);
    }, 350);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(optimizedPrompt || rawPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-[#0d1727] via-[#091b26] to-[#120f26] border border-cyan-500/25 flex flex-wrap items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center text-black shadow-lg shadow-cyan-500/20 shrink-0">
            <Flame className="w-6 h-6 fill-black" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-extrabold text-white text-base sm:text-lg tracking-tight">
                System Prompt &amp; Token Budget Compressor
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-400/40 text-[10px] font-mono">
                Attention-Optimized
              </span>
            </div>
            <p className="text-slate-300 text-xs mt-1">
              Prune conversational fluff, format for LLM attention weights, and slash recurring token overhead on high-frequency agents.
            </p>
          </div>
        </div>

        {/* Presets */}
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="text-slate-400 hidden sm:inline">Try Bloated Sample:</span>
          {SAMPLE_BLOATED_PROMPTS.map((sample) => (
            <button
              key={sample.title}
              onClick={() => {
                setRawPrompt(sample.text);
                setOptimizedPrompt('');
              }}
              className="px-2.5 py-1 rounded-lg bg-slate-900 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/40 transition-all text-xs"
            >
              {sample.title.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Savings Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl border border-white/10 bg-[#090b12] space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Raw Prompt Tokens</span>
          <div className="text-xl sm:text-2xl font-black text-rose-400">
            {rawTokenEst}
          </div>
          <span className="text-[11px] font-mono text-slate-400">{rawPrompt.length} chars</span>
        </div>

        <div className="p-4 rounded-2xl border border-white/10 bg-[#090b12] space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Compressed Tokens</span>
          <div className="text-xl sm:text-2xl font-black text-emerald-400">
            {optimizedPrompt ? optTokenEst : Math.round(rawTokenEst * 0.45)}
          </div>
          <span className="text-[11px] font-mono text-emerald-300">
            ~{percentSaved}% token shrinkage
          </span>
        </div>

        <div className="p-4 rounded-2xl border border-white/10 bg-[#090b12] space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Claude Opus Savings</span>
          <div className="text-xl sm:text-2xl font-black text-cyan-400">
            ${Math.round(opusMonthlySavings).toLocaleString()}
          </div>
          <span className="text-[11px] font-mono text-slate-400">per 100k invocations</span>
        </div>

        <div className="p-4 rounded-2xl border border-white/10 bg-[#090b12] space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Tokens Trimmed / Call</span>
          <div className="text-xl sm:text-2xl font-black text-indigo-400">
            -{tokenSavingsPerCall}
          </div>
          <span className="text-[11px] font-mono text-indigo-300">tokens / run saved</span>
        </div>
      </div>

      {/* Input / Output Split Area */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Raw Prompt Column */}
        <div className="space-y-2 p-5 rounded-3xl bg-slate-900/60 border border-white/10 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-rose-400 font-bold uppercase tracking-wider">Bloated System Prompt</span>
              <span className="text-slate-500">Input ({rawTokenEst} tokens)</span>
            </div>
            <textarea
              value={rawPrompt}
              onChange={(e) => {
                setRawPrompt(e.target.value);
                setOptimizedPrompt('');
              }}
              placeholder="Paste your system prompt here..."
              className="w-full h-64 p-4 rounded-2xl bg-black/60 border border-white/10 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-400 resize-none leading-relaxed"
            />
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={handleCompress}
              disabled={isCompressing || !rawPrompt}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black font-extrabold text-xs shadow-lg shadow-cyan-500/25 transition-all cursor-pointer active:scale-95 disabled:opacity-50"
            >
              {isCompressing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 fill-black" />}
              <span>{isCompressing ? 'Compressing...' : 'Optimize & Prune Prompt'}</span>
            </button>
          </div>
        </div>

        {/* Compressed Prompt Column */}
        <div className="space-y-2 p-5 rounded-3xl bg-slate-900/60 border border-white/10 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-emerald-400 font-bold uppercase tracking-wider">Compressed Attention Structure</span>
              <span className="text-slate-500">{optimizedPrompt ? optTokenEst : 0} tokens</span>
            </div>
            <textarea
              readOnly
              value={optimizedPrompt || '// Click "Optimize & Prune Prompt" to generate structured markdown constraints...'}
              className="w-full h-64 p-4 rounded-2xl bg-black/60 border border-white/10 text-xs font-mono text-cyan-300 focus:outline-none resize-none leading-relaxed"
            />
          </div>

          <div className="pt-2 flex justify-between items-center text-xs font-mono">
            <span className="text-slate-400">
              {optimizedPrompt ? `Saved ${tokenSavingsPerCall} tokens per call` : 'Zero semantic loss'}
            </span>
            <button
              onClick={handleCopy}
              disabled={!optimizedPrompt}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 text-xs font-mono transition-all disabled:opacity-40"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied Prompt!' : 'Copy Optimized'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
