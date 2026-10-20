"use client";

import React, { useState } from 'react';
import { Sparkles, ArrowRight, Copy, Check, Play, RefreshCw, Zap, Shield, FileCode, Database } from 'lucide-react';

const INITIAL_PIPELINE_DATA = `{
  "projectId": "nx_9824",
  "name": "Autonomous Agent Alpha",
  "status": "deployed",
  "metrics": {
    "latencyMs": 14.2,
    "successRate": 0.998
  },
  "tags": ["ai", "edge", "production"]
}`;

export function PipelineCanvas() {
  const [inputJson, setInputJson] = useState(INITIAL_PIPELINE_DATA);
  const [copiedStage, setCopiedStage] = useState<string | null>(null);

  // Derived calculations
  let tsCode = '';
  let zodCode = '';
  let mockCount = 3;

  try {
    const parsed = JSON.parse(inputJson);

    // Generate TS
    const lines = Object.entries(parsed).map(([k, v]) => {
      if (typeof v === 'object' && v !== null && !Array.isArray(v)) {
        return `  ${k}: {\n${Object.entries(v).map(([subK, subV]) => `    ${subK}: ${typeof subV};`).join('\n')}\n  };`;
      }
      if (Array.isArray(v)) return `  ${k}: ${typeof v[0]}[];`;
      return `  ${k}: ${typeof v};`;
    });
    tsCode = `export interface PipelineModel {\n${lines.join('\n')}\n}`;

    // Generate Zod
    const zodLines = Object.entries(parsed).map(([k, v]) => {
      if (typeof v === 'number') return `  ${k}: z.number(),`;
      if (typeof v === 'boolean') return `  ${k}: z.boolean(),`;
      if (Array.isArray(v)) return `  ${k}: z.array(z.${typeof v[0]}()),`;
      if (typeof v === 'object' && v !== null) return `  ${k}: z.record(z.any()),`;
      return `  ${k}: z.string(),`;
    });
    zodCode = `export const PipelineSchema = z.object({\n${zodLines.join('\n')}\n});`;

  } catch (_) {
    tsCode = `// Waiting for valid JSON input...`;
    zodCode = `// Waiting for valid JSON input...`;
  }

  const copyStage = (text: string, stage: string) => {
    navigator.clipboard.writeText(text);
    setCopiedStage(stage);
    setTimeout(() => setCopiedStage(null), 2000);
  };

  return (
    <section id="pipeline" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            <span>NexPipeline • The 1-Screen Workflow</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Stop Opening 5 Browser Tabs.{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-indigo-300 to-violet-400 bg-clip-text text-transparent">
              Chain Tools in Real-Time.
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Input once. NexKit pipes your data across schema generation, runtime validators, and client structures instantly with zero latency.
          </p>
        </div>

        {/* The Visual Pipeline Workflow Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {/* Stage 1: Input Raw Data */}
          <div className="relative rounded-2xl border border-white/10 bg-[#090b12]/90 backdrop-blur-xl p-5 flex flex-col shadow-xl">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/5">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 font-mono text-[11px] flex items-center justify-center font-bold">
                  1
                </span>
                <span className="text-xs font-mono font-semibold text-slate-200">Raw API Input</span>
              </div>
              <button
                onClick={() => setInputJson(INITIAL_PIPELINE_DATA)}
                className="text-[11px] text-slate-400 hover:text-cyan-400 transition-colors"
              >
                Reset
              </button>
            </div>

            <textarea
              value={inputJson}
              onChange={(e) => setInputJson(e.target.value)}
              className="w-full h-56 p-3 font-mono text-xs bg-slate-950/60 border border-white/5 rounded-xl text-cyan-200 resize-none focus:outline-none focus:border-cyan-500/40 leading-relaxed"
              placeholder="Paste JSON payload..."
              spellCheck={false}
            />

            <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500 font-mono">
              <span>Source Payload</span>
              <span className="text-emerald-400 flex items-center gap-1">
                <Check className="w-3 h-3" /> Live Reactive
              </span>
            </div>
          </div>

          {/* Stage 2: Generated TypeScript */}
          <div className="relative rounded-2xl border border-white/10 bg-[#090b12]/90 backdrop-blur-xl p-5 flex flex-col shadow-xl">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/5">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 font-mono text-[11px] flex items-center justify-center font-bold">
                  2
                </span>
                <span className="text-xs font-mono font-semibold text-slate-200">TypeScript Types</span>
              </div>
              <button
                onClick={() => copyStage(tsCode, 'ts')}
                className="flex items-center gap-1 text-[11px] text-indigo-300 hover:text-white"
              >
                {copiedStage === 'ts' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copiedStage === 'ts' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="w-full h-56 p-3 font-mono text-xs bg-slate-950/60 border border-white/5 rounded-xl text-indigo-200 overflow-auto leading-relaxed">
              <pre>{tsCode}</pre>
            </div>

            <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500 font-mono">
              <span className="flex items-center gap-1">
                <FileCode className="w-3 h-3 text-indigo-400" /> Auto-Inferred
              </span>
              <span className="text-indigo-400">Piped ➔ Stage 3</span>
            </div>
          </div>

          {/* Stage 3: Zod Schema */}
          <div className="relative rounded-2xl border border-white/10 bg-[#090b12]/90 backdrop-blur-xl p-5 flex flex-col shadow-xl">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/5">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-violet-500/20 text-violet-400 font-mono text-[11px] flex items-center justify-center font-bold">
                  3
                </span>
                <span className="text-xs font-mono font-semibold text-slate-200">Zod Runtime Validator</span>
              </div>
              <button
                onClick={() => copyStage(zodCode, 'zod')}
                className="flex items-center gap-1 text-[11px] text-violet-300 hover:text-white"
              >
                {copiedStage === 'zod' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copiedStage === 'zod' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="w-full h-56 p-3 font-mono text-xs bg-slate-950/60 border border-white/5 rounded-xl text-violet-200 overflow-auto leading-relaxed">
              <pre>{zodCode}</pre>
            </div>

            <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500 font-mono">
              <span className="flex items-center gap-1">
                <Shield className="w-3 h-3 text-violet-400" /> Runtime Protected
              </span>
              <span className="text-emerald-400">Ready for Production</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
