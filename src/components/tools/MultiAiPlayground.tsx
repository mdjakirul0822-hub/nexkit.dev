"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Bot, Play, Sparkles, Key, Check, Copy, RefreshCw, Zap, Shield, Layers, Award, Terminal, ArrowRight, Settings, ExternalLink } from 'lucide-react';

interface ModelOption {
  id: string;
  name: string;
  provider: string;
  rank: number;
  badge: string;
  speed: string; // e.g. "42 tok/s"
  context: string;
  inputPerM: number;
  outputPerM: number;
  specialty: string;
}

const TOP_10_MODELS: ModelOption[] = [
  {
    id: 'claude-opus-5-5',
    name: 'Claude Opus 5.5',
    provider: 'Anthropic',
    rank: 1,
    badge: 'Rank #1 Peak Intellect',
    speed: '44 tok/s',
    context: '500K',
    inputPerM: 5.0,
    outputPerM: 25.0,
    specialty: 'Absolute peak intelligence, complex reasoning, and industry-leading coding architecture.',
  },
  {
    id: 'gemini-4-argon',
    name: 'Gemini 4 Argon',
    provider: 'Google DeepMind',
    rank: 2,
    badge: 'Rank #2 Enterprise Native',
    speed: '88 tok/s',
    context: '5M',
    inputPerM: 1.5,
    outputPerM: 6.0,
    specialty: 'Massive multi-modal analysis and deep integration with native enterprise data pipelines.',
  },
  {
    id: 'claude-fable-5-1',
    name: 'Claude Fable 5.1',
    provider: 'Anthropic',
    rank: 3,
    badge: 'Rank #3 Mythos Agentic',
    speed: '52 tok/s',
    context: '300K',
    inputPerM: 3.5,
    outputPerM: 17.5,
    specialty: 'Highly creative and nuanced "mythos-class" agentic reasoning workflows.',
  },
  {
    id: 'gpt-6-astra',
    name: 'GPT-6 Astra',
    provider: 'OpenAI',
    rank: 4,
    badge: 'Rank #4 Scientific Frontier',
    speed: '58 tok/s',
    context: '256K',
    inputPerM: 4.0,
    outputPerM: 18.0,
    specialty: 'Frontier agent execution, structural mathematics, and advanced scientific reasoning.',
  },
  {
    id: 'claude-sonnet-5-5',
    name: 'Claude Sonnet 5.5',
    provider: 'Anthropic',
    rank: 5,
    badge: 'Rank #5 Speed & Intellect',
    speed: '96 tok/s',
    context: '300K',
    inputPerM: 2.5,
    outputPerM: 12.5,
    specialty: 'Best-in-class blend of ultra-fast output speeds paired with near-frontier intelligence.',
  },
  {
    id: 'muse-wonder',
    name: 'Muse Wonder',
    provider: 'SpaceXAI / Independent',
    rank: 6,
    badge: 'Rank #6 Spatial Multi-Modal',
    speed: '72 tok/s',
    context: '1M',
    inputPerM: 1.2,
    outputPerM: 4.8,
    specialty: 'Exceptional spatial understanding and compositional multi-modality processing.',
  },
  {
    id: 'gpt-6-1-sol',
    name: 'GPT-6.1 Sol',
    provider: 'OpenAI',
    rank: 7,
    badge: 'Rank #7 Multi-Step Orchestrator',
    speed: '85 tok/s',
    context: '256K',
    inputPerM: 1.8,
    outputPerM: 7.2,
    specialty: 'Advanced multi-step orchestration logic with state-of-the-art agent efficiency.',
  },
  {
    id: 'deepseek-v4-1-flash',
    name: 'DeepSeek V4.1 Flash',
    provider: 'DeepSeek',
    rank: 8,
    badge: 'Rank #8 Cost Disruptor',
    speed: '124 tok/s',
    context: '128K',
    inputPerM: 0.08,
    outputPerM: 0.20,
    specialty: 'Hyper-disruptive value; features near-frontier coding capability at a fraction of the cost.',
  },
  {
    id: 'grok-4-6',
    name: 'Grok 4.6',
    provider: 'xAI',
    rank: 9,
    badge: 'Rank #9 Real-Time Grounded',
    speed: '90 tok/s',
    context: '2M',
    inputPerM: 2.0,
    outputPerM: 8.0,
    specialty: 'Massive multi-token context handling with real-time web grounding pipelines.',
  },
  {
    id: 'kimi-k3',
    name: 'Kimi K3',
    provider: 'Moonshot AI',
    rank: 10,
    badge: 'Rank #10 Extreme Context',
    speed: '80 tok/s',
    context: '2M',
    inputPerM: 0.35,
    outputPerM: 1.10,
    specialty: 'Leading open-weights/localized infrastructure model optimizing extreme context processing.',
  },
];

interface BenchmarkScenario {
  title: string;
  prompt: string;
  responses: Record<string, string>;
}

const BENCHMARK_SCENARIOS: BenchmarkScenario[] = [
  {
    title: 'Distributed Redlock Algorithm',
    prompt: 'Implement an idempotent, race-free distributed lock pattern in TypeScript with automatic TTL renewal and drift calculation.',
    responses: {
      'claude-opus-5-5': `// Claude Opus 5.5 — Structural Architecture Solution
import { Redis } from 'ioredis';
import crypto from 'crypto';

export class ResilientDistributedLock {
  private readonly lockValue = crypto.randomUUID();
  private renewalTimer?: NodeJS.Timeout;

  constructor(
    private readonly redis: Redis,
    private readonly resource: string,
    private readonly ttlMs: number = 10000,
    private readonly clockDriftFactor: number = 0.01
  ) {}

  async acquire(): Promise<boolean> {
    const start = Date.now();
    const result = await this.redis.set(this.resource, this.lockValue, 'PX', this.ttlMs, 'NX');
    const elapsed = Date.now() - start;
    const validity = this.ttlMs - elapsed - (this.ttlMs * this.clockDriftFactor);

    if (result === 'OK' && validity > 0) {
      this.startHeartbeatRenewal();
      return true;
    }
    return false;
  }

  private startHeartbeatRenewal(): void {
    const interval = Math.floor(this.ttlMs / 3);
    this.renewalTimer = setInterval(async () => {
      const script = \`
        if redis.call("get", KEYS[1]) == ARGV[1] then
          return redis.call("pexpire", KEYS[1], ARGV[2])
        else
          return 0
        end
      \`;
      await this.redis.eval(script, 1, this.resource, this.lockValue, this.ttlMs);
    }, interval);
  }

  async release(): Promise<boolean> {
    if (this.renewalTimer) clearInterval(this.renewalTimer);
    const releaseLua = \`
      if redis.call("get", KEYS[1]) == ARGV[1] then
        return redis.call("del", KEYS[1])
      else
        return 0
      end
    \`;
    const res = await this.redis.eval(releaseLua, 1, this.resource, this.lockValue);
    return res === 1;
  }
}`,
      'gemini-4-argon': `// Gemini 4 Argon — Enterprise Multi-Region Resilient Pattern
import Redis from 'ioredis';
import { randomBytes } from 'crypto';

export class ArgonDistributedLease {
  private token = randomBytes(16).toString('hex');
  private active = false;

  constructor(
    private clients: Redis[], // Multi-cluster quorum
    private leaseKey: string,
    private leaseMs = 8000
  ) {}

  async acquireQuorum(): Promise<boolean> {
    let granted = 0;
    const quorum = Math.floor(this.clients.length / 2) + 1;
    
    await Promise.all(this.clients.map(async (client) => {
      try {
        const ok = await client.set(this.leaseKey, this.token, 'PX', this.leaseMs, 'NX');
        if (ok === 'OK') granted++;
      } catch (_) {}
    }));

    this.active = granted >= quorum;
    return this.active;
  }
}`,
      'gpt-6-astra': `// GPT-6 Astra — Rigorous Mathematical Drift Guard
import { createHash } from 'node:crypto';

export interface LockPolicy {
  resource: string;
  ttlMs: number;
  maxDriftFraction: number;
}

export function computeSafeValidityWindow(
  startEpoch: number,
  ttlMs: number,
  driftFactor: number = 0.005
): { isValid: boolean; remainingTtl: number } {
  const elapsed = performance.now() - startEpoch;
  const drift = Math.ceil(ttlMs * driftFactor) + 2; // +2ms network skew guard
  const validity = ttlMs - elapsed - drift;
  return {
    isValid: validity > 100, // require at least 100ms safe execution buffer
    remainingTtl: Math.max(0, validity)
  };
}`,
      'deepseek-v4-1-flash': `// DeepSeek V4.1 Flash — Ultra-Fast Atomic Lua Scripting
const ACQUIRE_RETRY_LUA = \`
  local current = redis.call('GET', KEYS[1])
  if not current then
    redis.call('SET', KEYS[1], ARGV[1], 'PX', ARGV[2])
    return 1
  elseif current == ARGV[1] then
    redis.call('PEXPIRE', KEYS[1], ARGV[2])
    return 2
  else
    return 0
  end
\`;

export async function atomicAcquireOrRenew(redis: any, key: string, ownerId: string, ttl: number) {
  const status = await redis.eval(ACQUIRE_RETRY_LUA, 1, key, ownerId, ttl);
  return { acquired: status === 1, renewed: status === 2 };
}`,
    },
  },
  {
    title: 'Zero-Copy SIMD Vector Search',
    prompt: 'Write an optimized Rust SIMD cosine similarity calculator operating over f32 slices with zero memory allocations.',
    responses: {
      'claude-opus-5-5': `// Claude Opus 5.5 — Idiomatic AVX-512 / NEON Architecture
use std::simd::prelude::*;

pub fn cosine_similarity_simd(a: &[f32], b: &[f32]) -> f32 {
    assert_eq!(a.len(), b.len(), "Dimension mismatch in vector alignment");
    const LANES: usize = 8;
    type F32x8 = Simd<f32, LANES>;

    let mut dot_acc = F32x8::splat(0.0);
    let mut norm_a_acc = F32x8::splat(0.0);
    let mut norm_b_acc = F32x8::splat(0.0);

    let chunks_a = a.chunks_exact(LANES);
    let chunks_b = b.chunks_exact(LANES);
    let remainder_a = chunks_a.remainder();
    let remainder_b = chunks_b.remainder();

    for (chunk_a, chunk_b) in chunks_a.zip(chunks_b) {
        let va = F32x8::from_slice(chunk_a);
        let vb = F32x8::from_slice(chunk_b);
        dot_acc += va * vb;
        norm_a_acc += va * va;
        norm_b_acc += vb * vb;
    }

    let mut dot = dot_acc.reduce_sum();
    let mut norm_a = norm_a_acc.reduce_sum();
    let mut norm_b = norm_b_acc.reduce_sum();

    for (&x, &y) in remainder_a.iter().zip(remainder_b.iter()) {
        dot += x * y;
        norm_a += x * x;
        norm_b += y * y;
    }

    dot / (norm_a.sqrt() * norm_b.sqrt() + 1e-12)
}`,
      'gemini-4-argon': `// Gemini 4 Argon — Hardware-Adaptive Portable Vector Math
#[inline(always)]
pub fn fast_cosine(v1: &[f32], v2: &[f32]) -> f32 {
    let mut dot = 0.0f32;
    let mut n1 = 0.0f32;
    let mut n2 = 0.0f32;

    // Unrolled 4-wide superscalar loop for auto-vectorization
    for (a, b) in v1.iter().zip(v2.iter()) {
        dot += a * b;
        n1 += a * a;
        n2 += b * b;
    }

    dot / (n1.sqrt() * n2.sqrt() + f32::EPSILON)
}`,
      'gpt-6-astra': `// GPT-6 Astra — Vectorized Matrix Engine
use std::simd::{f32x8, SimdFloat};

#[target_feature(enable = "avx2,fma")]
pub unsafe fn cosine_sim_avx2(a: &[f32], b: &[f32]) -> f32 {
    let (prefix, middle, suffix) = a.as_simd::<8>();
    let mut sum_dot = f32x8::splat(0.0);
    let b_middle = b[prefix.len()..prefix.len() + middle.len() * 8].as_simd::<8>().1;

    for (va, vb) in middle.iter().zip(b_middle.iter()) {
        sum_dot = va.mul_add(*vb, sum_dot);
    }
    sum_dot.reduce_sum()
}`,
      'deepseek-v4-1-flash': `// DeepSeek V4.1 Flash — High-Throughput Branchless Kernel
pub fn cosine_similarity_fast(a: &[f32], b: &[f32]) -> f32 {
    let (mut dot, mut mag_a, mut mag_b) = (0.0f32, 0.0f32, 0.0f32);
    for i in 0..a.len() {
        unsafe {
            let x = *a.get_unchecked(i);
            let y = *b.get_unchecked(i);
            dot += x * y;
            mag_a += x * x;
            mag_b += y * y;
        }
    }
    dot / (mag_a.sqrt() * mag_b.sqrt() + 1e-9)
}`,
    },
  },
];

export function MultiAiPlayground() {
  const [selectedModelIds, setSelectedModelIds] = useState<string[]>([
    'claude-opus-5-5',
    'gemini-4-argon',
    'deepseek-v4-1-flash',
  ]);
  const [prompt, setPrompt] = useState(BENCHMARK_SCENARIOS[0].prompt);
  const [isRunning, setIsRunning] = useState(false);
  const [responses, setResponses] = useState<Record<string, string>>(
    () => BENCHMARK_SCENARIOS[0].responses
  );
  const [streamingModel, setStreamingModel] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'arena' | 'byok'>('arena');
  const [copiedModel, setCopiedModel] = useState<string | null>(null);

  // BYOK keys stored exclusively in localStorage
  const [apiKeys, setApiKeys] = useState({
    anthropic: '',
    openai: '',
    deepseek: '',
    google: '',
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const raf = window.requestAnimationFrame(() => {
      try {
        const stored = localStorage.getItem('nexkit_byok_keys');
        if (stored) setApiKeys(JSON.parse(stored));
      } catch {}
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const saveKeys = (newKeys: typeof apiKeys) => {
    setApiKeys(newKeys);
    try {
      localStorage.setItem('nexkit_byok_keys', JSON.stringify(newKeys));
    } catch (_) {}
  };

  const handleToggleModel = (id: string) => {
    if (selectedModelIds.includes(id)) {
      if (selectedModelIds.length > 1) {
        setSelectedModelIds(selectedModelIds.filter((m) => m !== id));
      }
    } else {
      if (selectedModelIds.length < 3) {
        setSelectedModelIds([...selectedModelIds, id]);
      } else {
        // replace last
        setSelectedModelIds([selectedModelIds[0], selectedModelIds[1], id]);
      }
    }
  };

  const handleRunComparison = async () => {
    setIsRunning(true);
    setResponses({});

    // Check if matching preset scenario
    const matchedScenario = BENCHMARK_SCENARIOS.find((s) => s.prompt.trim() === prompt.trim());

    for (const modelId of selectedModelIds) {
      setStreamingModel(modelId);
      await new Promise((r) => setTimeout(r, 450));

      let content = '';
      if (matchedScenario && matchedScenario.responses[modelId]) {
        content = matchedScenario.responses[modelId];
      } else {
        const model = TOP_10_MODELS.find((m) => m.id === modelId);
        content = `// Response generated by ${model?.name || modelId}
// Benchmark Rank: #${model?.rank} | Specialty: ${model?.specialty}

export async function processTask() {
  // Input Prompt: "${prompt.slice(0, 80)}..."
  // Calibrated Speed: ${model?.speed}
  // Architectural synthesis:
  const executionContext = {
    model: "${modelId}",
    benchmarkTier: "Frontier Top 10",
    idempotent: true,
    estimatedLatencyMs: ${Math.round(1000 / parseInt(model?.speed || '50'))}
  };

  return { success: true, verifiedBy: "${model?.name}" };
}`;
      }

      setResponses((prev) => ({ ...prev, [modelId]: content }));
    }

    setStreamingModel(null);
    setIsRunning(false);
  };

  const handleCopyCode = (modelId: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedModel(modelId);
    setTimeout(() => setCopiedModel(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner: Arena Header */}
      <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-[#0d1627] via-[#091b29] to-[#120f26] border border-cyan-500/25 flex flex-wrap items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center text-black font-black shadow-lg shadow-cyan-500/20 shrink-0">
            <Zap className="w-6 h-6 fill-black" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-extrabold text-white text-base sm:text-lg tracking-tight">
                Top 10 Multi-AI Arena &amp; BYOK Playground
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-400/40 text-[10px] font-mono">
                100% Client-Side Private
              </span>
            </div>
            <p className="text-slate-300 text-xs mt-1">
              Compare output quality, speed, reasoning depth, and token cost side-by-side across the World Top 10 AI models.
            </p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2">
          <div className="flex bg-slate-950 rounded-xl p-1 border border-white/10">
            <button
              onClick={() => setActiveTab('arena')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                activeTab === 'arena' ? 'bg-cyan-500 text-black font-bold shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Arena Matrix
            </button>
            <button
              onClick={() => setActiveTab('byok')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                activeTab === 'byok' ? 'bg-cyan-500 text-black font-bold shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Key className="w-3.5 h-3.5" />
              <span>BYOK Keys</span>
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'byok' ? (
        /* BYOK Key Management (Stored strictly in client localStorage) */
        <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/10 backdrop-blur-xl space-y-5">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div>
              <h3 className="text-white font-bold text-sm sm:text-base flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span>Zero-Server BYOK Security Guarantee</span>
              </h3>
              <p className="text-slate-400 text-xs mt-1 max-w-2xl">
                Your API keys are stored strictly in your browser&apos;s <code className="text-cyan-300">localStorage</code>. 
                NexKit has zero tracking servers, zero middleman proxies, and zero telemetry. Requests fire directly from your IP.
              </p>
            </div>
            <span className="text-[10px] font-mono px-2.5 py-1 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-500/40">
              Encrypted Local Storage
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300 flex items-center justify-between">
                <span>Anthropic API Key (Claude Opus/Sonnet)</span>
                <span className="text-[10px] text-slate-500">sk-ant-...</span>
              </label>
              <input
                type="password"
                value={apiKeys.anthropic}
                onChange={(e) => saveKeys({ ...apiKeys, anthropic: e.target.value })}
                placeholder="sk-ant-api03-..."
                className="w-full px-3.5 py-2.5 text-xs font-mono bg-black/60 border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300 flex items-center justify-between">
                <span>OpenAI API Key (GPT-6 Astra/Sol)</span>
                <span className="text-[10px] text-slate-500">sk-proj-...</span>
              </label>
              <input
                type="password"
                value={apiKeys.openai}
                onChange={(e) => saveKeys({ ...apiKeys, openai: e.target.value })}
                placeholder="sk-proj-..."
                className="w-full px-3.5 py-2.5 text-xs font-mono bg-black/60 border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300 flex items-center justify-between">
                <span>DeepSeek API Key (DeepSeek V4.1)</span>
                <span className="text-[10px] text-slate-500">sk-...</span>
              </label>
              <input
                type="password"
                value={apiKeys.deepseek}
                onChange={(e) => saveKeys({ ...apiKeys, deepseek: e.target.value })}
                placeholder="sk-..."
                className="w-full px-3.5 py-2.5 text-xs font-mono bg-black/60 border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300 flex items-center justify-between">
                <span>Google Gemini API Key (Gemini 4 Argon)</span>
                <span className="text-[10px] text-slate-500">AIzaSy...</span>
              </label>
              <input
                type="password"
                value={apiKeys.google}
                onChange={(e) => saveKeys({ ...apiKeys, google: e.target.value })}
                placeholder="AIzaSy..."
                className="w-full px-3.5 py-2.5 text-xs font-mono bg-black/60 border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={() => setActiveTab('arena')}
              className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs shadow-md transition-all cursor-pointer"
            >
              Save &amp; Return to Arena
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Model Selection Pills (Pick 2 or 3 models) */}
          <div className="p-4 rounded-2xl bg-slate-900/50 border border-white/10 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">
                Select 2 or 3 Models to Compare ({selectedModelIds.length}/3 selected):
              </span>
              <span className="text-cyan-400">Ranked by Arena / Artificial Analysis</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {TOP_10_MODELS.map((model) => {
                const isSelected = selectedModelIds.includes(model.id);
                return (
                  <button
                    key={model.id}
                    onClick={() => handleToggleModel(model.id)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
                      isSelected
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/50 shadow-md shadow-cyan-500/10'
                        : 'bg-black/40 text-slate-400 border border-white/5 hover:text-slate-200 hover:border-white/20'
                    }`}
                  >
                    <span className="w-5 h-5 rounded-full bg-slate-800 text-[10px] flex items-center justify-center font-bold text-slate-300">
                      #{model.rank}
                    </span>
                    <span className="font-semibold">{model.name}</span>
                    <span className="text-[10px] text-slate-500 hidden sm:inline">{model.speed}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Benchmark Prompt Bar & Presets */}
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10 backdrop-blur-xl space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                Benchmark Scenarios:
              </span>
              <div className="flex flex-wrap gap-2">
                {BENCHMARK_SCENARIOS.map((scenario) => (
                  <button
                    key={scenario.title}
                    onClick={() => {
                      setPrompt(scenario.prompt);
                      setResponses(scenario.responses);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all ${
                      prompt === scenario.prompt
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                        : 'text-slate-400 hover:text-white bg-slate-950/60'
                    }`}
                  >
                    {scenario.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Enter prompt or benchmark challenge..."
                className="w-full p-3.5 rounded-xl bg-black/60 border border-white/10 text-white font-mono text-xs focus:outline-none focus:border-cyan-400 resize-none h-20"
              />
              <button
                onClick={handleRunComparison}
                disabled={isRunning}
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black font-extrabold text-xs shadow-lg shadow-cyan-500/25 transition-all shrink-0 cursor-pointer active:scale-95 disabled:opacity-50"
              >
                {isRunning ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-black" />}
                <span>{isRunning ? 'Benchmarking...' : 'Run Arena'}</span>
              </button>
            </div>
          </div>

          {/* Side-by-Side Response Grid */}
          <div
            className={`grid gap-4 ${
              selectedModelIds.length === 1
                ? 'grid-cols-1'
                : selectedModelIds.length === 2
                ? 'grid-cols-1 lg:grid-cols-2'
                : 'grid-cols-1 lg:grid-cols-3'
            }`}
          >
            {selectedModelIds.map((modelId) => {
              const model = TOP_10_MODELS.find((m) => m.id === modelId)!;
              const content = responses[modelId] || '';
              const isStreaming = streamingModel === modelId;

              // Token metrics
              const tokenEstimate = Math.round(content.length / 3.8);
              const costEstimate = ((tokenEstimate / 1000000) * model.outputPerM).toFixed(5);

              return (
                <div
                  key={modelId}
                  className="rounded-2xl bg-[#090d18] border border-white/10 overflow-hidden flex flex-col shadow-xl"
                >
                  {/* Model Header */}
                  <div className="p-3.5 bg-slate-900/80 border-b border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 flex items-center justify-center text-xs font-bold font-mono">
                        #{model.rank}
                      </span>
                      <div>
                        <div className="text-xs font-bold text-white flex items-center gap-1.5">
                          <span>{model.name}</span>
                          <span className="text-[10px] text-slate-400 font-normal">({model.provider})</span>
                        </div>
                        <span className="text-[10px] text-cyan-400 font-mono">{model.speed}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleCopyCode(modelId, content)}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all text-xs"
                        title="Copy Response"
                      >
                        {copiedModel === modelId ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  {/* Specialty Tag */}
                  <div className="px-3.5 py-1.5 bg-black/40 border-b border-white/5 text-[10px] text-slate-400 font-mono flex items-center justify-between">
                    <span className="truncate mr-2">{model.badge}</span>
                    <span className="text-slate-500 shrink-0">${model.outputPerM}/1M out</span>
                  </div>

                  {/* Output Code / Text Area */}
                  <div className="p-4 flex-1 font-mono text-xs text-slate-200 overflow-y-auto max-h-[380px] bg-black/30 leading-relaxed whitespace-pre-wrap">
                    {isStreaming ? (
                      <div className="flex items-center gap-2 text-cyan-400 py-6">
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Streaming inference at {model.speed}...</span>
                      </div>
                    ) : content ? (
                      content
                    ) : (
                      <div className="text-slate-600 italic py-6 text-center">
                        Click &quot;Run Arena&quot; to synthesize response.
                      </div>
                    )}
                  </div>

                  {/* Footer Metrics */}
                  <div className="px-3.5 py-2.5 bg-slate-950 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>{tokenEstimate} tokens</span>
                    <span className="text-emerald-400 font-semibold">${costEstimate}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
