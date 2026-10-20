"use client";

import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export function HowNexKitWorks() {
  const [copied, setCopied] = useState(false);

  const codeSnippet = `const nexkit = {
  tools: "12+",
  users: "global",
  mission: "make dev life easier"
}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const steps = [
    {
      num: 1,
      title: "1. Choose a Tool",
      description: "Browse from 12+ powerful utilities and pick what you need.",
      ringColor: "border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.5)] bg-[#09152e] text-blue-400",
    },
    {
      num: 2,
      title: "2. Enter Your Data",
      description: "Paste your input, adjust settings and hit the button.",
      ringColor: "border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.5)] bg-[#041d28] text-cyan-300",
    },
    {
      num: 3,
      title: "3. Get Results",
      description: "Download, copy or share your output instantly.",
      ringColor: "border-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.5)] bg-[#101432] text-indigo-300",
    },
  ];

  return (
    <section id="how-it-works" className="relative py-12 mb-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header matching exact image */}
        <div className="mb-10 text-left">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            How NexKit Works
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Get started in 3 simple steps
          </p>
        </div>

        {/* 2-Column Layout: Left Steps, Right Code Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          
          {/* Left Column: 3 Clean Connected Steps (matching photo) */}
          <div className="lg:col-span-6 relative pl-2 space-y-8">
            {/* Connecting line behind circles */}
            <div className="absolute left-[27px] top-6 bottom-8 w-[1.5px] bg-gradient-to-b from-blue-500 via-cyan-400 to-indigo-500/40 opacity-70" />

            {steps.map((step) => (
              <div
                key={step.num}
                className="relative z-10 flex items-start gap-5 group"
              >
                {/* Numbered Circle Badge */}
                <div
                  className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm font-mono shrink-0 border-2 ${step.ringColor} transition-transform duration-300 group-hover:scale-110`}
                >
                  {step.num}
                </div>

                {/* Step Info */}
                <div className="pt-0.5">
                  <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Code Window Card matching exact image */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl crystal-card p-6 shadow-[0_25px_60px_rgba(0,0,0,0.7)] border border-cyan-500/20 relative overflow-hidden bg-[#060a14]/90 group">
              {/* Top Bar with Mac dots + Fast ⚡ Secure 🔒 Private 🛡️ pill + Copy button */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
                {/* Mac style mini dots */}
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f43f5e]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]" />
                </div>

                {/* Pill in center: Fast ⚡ Secure 🔒 Private 🛡️ */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-[11px] font-mono text-cyan-300 shadow-sm">
                  <span>Fast <span className="text-amber-400">⚡</span></span>
                  <span className="text-slate-600">•</span>
                  <span>Secure <span className="text-blue-400">🔒</span></span>
                  <span className="text-slate-600">•</span>
                  <span>Private <span className="text-emerald-400">🛡️</span></span>
                </div>

                {/* Copy button */}
                <button
                  type="button"
                  onClick={handleCopy}
                  className="p-1.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-all flex items-center gap-1 text-xs cursor-pointer"
                  title="Copy snippet"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-slate-400 hover:text-white" />
                  )}
                </button>
              </div>

              {/* Code Editor Body */}
              <div className="font-mono text-xs sm:text-sm leading-relaxed p-2 text-left space-y-1">
                <p>
                  <span className="text-cyan-400">const</span>{' '}
                  <span className="text-blue-300 font-semibold">nexkit</span>{' '}
                  <span className="text-slate-400">=</span>{' '}
                  <span className="text-slate-300">&#123;</span>
                </p>
                <p className="pl-6">
                  <span className="text-slate-300">tools:</span>{' '}
                  <span className="text-emerald-400">&quot;12+&quot;</span>
                  <span className="text-slate-400">,</span>
                </p>
                <p className="pl-6">
                  <span className="text-slate-300">users:</span>{' '}
                  <span className="text-emerald-400">&quot;global&quot;</span>
                  <span className="text-slate-400">,</span>
                </p>
                <p className="pl-6">
                  <span className="text-slate-300">mission:</span>{' '}
                  <span className="text-emerald-400">&quot;make dev life easier&quot;</span>
                </p>
                <p className="text-slate-300">&#125;</p>
              </div>

              {/* Faint ambient glow */}
              <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
