import React from 'react';
import { ShieldCheck, Zap, Heart, Terminal, Cpu } from 'lucide-react';

export function Footer() {
  return (
    <footer id="privacy" className="border-t border-white/10 bg-[#06080e]/45 backdrop-blur-3xl text-slate-400 text-xs mt-24">
      {/* Privacy Manifesto Banner */}
      <div className="border-b border-white/10 bg-cyan-950/20 backdrop-blur-md py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 backdrop-blur-md">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-slate-100 font-semibold text-sm">100% Client-Side Privacy Guarantee</h4>
              <p className="text-slate-300 text-xs">
                Zero telemetry, zero server storage. Your JSON, JWT tokens, environment variables, and code remain strictly inside your browser.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-slate-300 font-mono text-[11px] bg-black/40 px-3.5 py-2 rounded-xl border border-white/10 backdrop-blur-md">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span>Wasm & Web Workers Engine</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Col 1 */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xs shadow-md shadow-cyan-500/20">
              <Zap className="w-3.5 h-3.5" />
            </div>
            <span className="font-bold text-white text-base">NexKit.dev</span>
          </div>
          <p className="text-slate-400 leading-relaxed text-xs">
            The next-generation autonomous workstation for developers, AI prompt architects, and high-velocity SaaS founders.
          </p>
          <div className="pt-2 flex items-center gap-2 text-[11px] text-slate-500 font-mono">
            <span>Built for the 2026 Developer Era</span>
          </div>
        </div>

        {/* Col 2 */}
        <div>
          <h5 className="font-semibold text-slate-200 mb-3 text-xs tracking-wider uppercase">Micro-Tools</h5>
          <ul className="space-y-2 text-xs">
            <li><a href="/tools/json-to-typescript-zod" className="hover:text-cyan-400 transition-colors">JSON ➔ TypeScript & Zod</a></li>
            <li><a href="/tools/curl-to-typesafe" className="hover:text-cyan-400 transition-colors">cURL ➔ TypeSafe Fetch</a></li>
            <li><a href="/tools/ai-agent-cost-planner" className="hover:text-cyan-400 transition-colors">AI Agent Cost Planner</a></li>
            <li><a href="/tools/api-breaking-checker" className="hover:text-cyan-400 transition-colors">API Breaking Checker</a></li>
            <li><a href="/tools/pii-redactor" className="hover:text-cyan-400 transition-colors">Client-Side PII Redactor</a></li>
          </ul>
        </div>

        {/* Col 3 */}
        <div>
          <h5 className="font-semibold text-slate-200 mb-3 text-xs tracking-wider uppercase">NexKit Flagship</h5>
          <ul className="space-y-2 text-xs">
            <li><a href="#pro-starter" className="hover:text-violet-400 transition-colors flex items-center gap-1.5"><Terminal className="w-3 h-3 text-violet-400" /> Next.js 15 SaaS Starter Kit</a></li>
            <li><a href="#pro-starter" className="hover:text-slate-300 transition-colors">Pre-built Auth & Stripe</a></li>
            <li><a href="#pro-starter" className="hover:text-slate-300 transition-colors">Obsidian UI Component Library</a></li>
            <li><a href="#pipeline" className="hover:text-cyan-400 transition-colors">NexPipeline Visual Node</a></li>
          </ul>
        </div>

        {/* Col 4 */}
        <div>
          <h5 className="font-semibold text-slate-200 mb-3 text-xs tracking-wider uppercase">Power Shortcuts</h5>
          <div className="space-y-2 font-mono text-[11px] text-slate-400">
            <div className="flex items-center justify-between py-1 border-b border-white/5">
              <span>Quick Search</span>
              <kbd className="px-1.5 py-0.5 rounded bg-black/40 text-slate-300 border border-white/10">⌘K / Ctrl+K</kbd>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-white/5">
              <span>Switch Tools</span>
              <kbd className="px-1.5 py-0.5 rounded bg-black/40 text-slate-300 border border-white/10">Tab</kbd>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-white/5">
              <span>Copy Output</span>
              <kbd className="px-1.5 py-0.5 rounded bg-black/40 text-slate-300 border border-white/10">Click to Copy</kbd>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 px-4 text-center text-slate-400 flex flex-col sm:flex-row items-center justify-between max-w-7xl mx-auto gap-3 text-[11px]">
        <div>
          © 2026 NexKit.dev — All rights reserved.
        </div>
        <div className="flex items-center gap-1 text-slate-400">
          Crafted with <Heart className="w-3 h-3 text-rose-500 fill-rose-500 inline mx-0.5" /> for indie hackers & builders worldwide
        </div>
      </div>
    </footer>
  );
}
