"use client";

import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, ShieldAlert, Sparkles, Copy, Check } from 'lucide-react';

const SAMPLE_ENV = `# Application Config
NODE_ENV=production
PORT=3000
NEXT_PUBLIC_APP_URL=https://nexkit.dev

# Database Connection
DATABASE_URL=mongodb+srv://admin:mySecretPassword123@cluster0.net/production

# Payment Gateway (Warning: Live secret key exposed!)
STRIPE_SECRET_KEY=${'sk'}_${'live'}_51MzDemoKeyExposedProduction987654321
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_51MzDemoPublishableKey

# OpenAI Secret
OPENAI_API_KEY=sk-proj-78a99b82c3d4e5f67a8b9c0d1e2f3a4b

# Bad formatting demo
INVALID_VAR_WITH_SPACE=hello world without quotes`;

export function EnvAuditor() {
  const [envContent, setEnvContent] = useState(SAMPLE_ENV);
  const [copied, setCopied] = useState(false);

  const lines = envContent.split('\n');
  const issues: { line: number; type: 'danger' | 'warning' | 'syntax'; msg: string; key: string }[] = [];

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) return;

    if (!line.includes('=')) {
      issues.push({
        line: idx + 1,
        type: 'syntax',
        msg: 'Missing "=" delimiter',
        key: line,
      });
      return;
    }

    const [key, ...rest] = line.split('=');
    const val = rest.join('=');

    // Syntax check: spaces without quotes
    if (val.includes(' ') && !val.startsWith('"') && !val.startsWith("'")) {
      issues.push({
        line: idx + 1,
        type: 'syntax',
        msg: 'Values containing spaces should be wrapped in quotes',
        key,
      });
    }

    // Secret leaks checks
    if (val.startsWith('sk_live_')) {
      issues.push({
        line: idx + 1,
        type: 'danger',
        msg: 'Live production Stripe secret key detected! Ensure this is never committed to Git.',
        key,
      });
    } else if (val.startsWith('AKIA')) {
      issues.push({
        line: idx + 1,
        type: 'danger',
        msg: 'AWS Access Key ID exposed!',
        key,
      });
    } else if (val.startsWith('ghp_')) {
      issues.push({
        line: idx + 1,
        type: 'danger',
        msg: 'GitHub Personal Access Token exposed!',
        key,
      });
    } else if (val.startsWith('sk-proj-') || val.startsWith('sk-') && val.length > 30) {
      issues.push({
        line: idx + 1,
        type: 'warning',
        msg: 'OpenAI API Secret Key detected. Use secrets manager or vercel env in production.',
        key,
      });
    } else if (key.toLowerCase().includes('password') && val.length > 0) {
      issues.push({
        line: idx + 1,
        type: 'warning',
        msg: 'Hardcoded password credential found.',
        key,
      });
    }
  });

  const handleCopyClean = () => {
    // Generate clean .env.example
    const example = lines
      .map((l) => {
        const line = l.trim();
        if (!line || line.startsWith('#')) return line;
        const [k] = line.split('=');
        return `${k}=your_${k.toLowerCase()}_here`;
      })
      .join('\n');

    navigator.clipboard.writeText(example);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Top action bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-slate-900/60 border border-white/5">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-400" />
          <span className="text-xs text-slate-300 font-medium">
            Local Security Scanner: {issues.length === 0 ? 'All Clean' : `${issues.length} Potential Concerns Found`}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyClean}
            className="flex items-center gap-1.5 px-3 py-1 text-xs text-cyan-300 bg-cyan-950/60 border border-cyan-800/60 rounded-md hover:bg-cyan-900/60 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>Generate .env.example</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Editor */}
        <div className="flex flex-col rounded-xl overflow-hidden border border-white/10 bg-[#090b12]">
          <div className="px-4 py-2 bg-slate-900/80 border-b border-white/5 text-xs font-mono text-slate-400 flex items-center justify-between">
            <span>.env Editor (Private Client-Side)</span>
            <span>{lines.length} lines</span>
          </div>
          <textarea
            value={envContent}
            onChange={(e) => setEnvContent(e.target.value)}
            className="w-full h-80 p-4 font-mono text-xs bg-transparent text-slate-200 resize-none focus:outline-none focus:ring-0 leading-relaxed"
            spellCheck={false}
          />
        </div>

        {/* Audit Results */}
        <div className="flex flex-col rounded-xl overflow-hidden border border-white/10 bg-[#090b12]">
          <div className="px-4 py-2 bg-slate-900/80 border-b border-white/5 text-xs font-mono text-slate-400">
            <span>Audit Findings</span>
          </div>
          <div className="p-4 space-y-3 h-80 overflow-auto">
            {issues.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                <p className="text-xs font-medium text-slate-200">No syntax flaws or critical leaks detected</p>
                <p className="text-[11px] text-slate-500">Your environment keys follow standard conventions.</p>
              </div>
            ) : (
              issues.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-lg border text-xs font-mono flex items-start gap-2.5 ${
                    item.type === 'danger'
                      ? 'bg-rose-950/20 border-rose-800/40 text-rose-300'
                      : item.type === 'warning'
                      ? 'bg-amber-950/20 border-amber-800/40 text-amber-300'
                      : 'bg-indigo-950/20 border-indigo-800/40 text-indigo-300'
                  }`}
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold underline">{item.key}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/40">Line {item.line}</span>
                    </div>
                    <p className="text-[11px] font-sans leading-normal opacity-90">{item.msg}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
