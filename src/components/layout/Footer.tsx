import React from 'react';
import { ShieldCheck, Zap, Heart, Terminal, Cpu } from 'lucide-react';

export function Footer() {
  return (
    <footer id="privacy" className="border-t border-white/[0.08] bg-[#05070a] text-slate-400 text-xs mt-24">
      {/* Privacy Manifesto Banner */}
      <div className="border-b border-white/[0.06] bg-cyan-950/20 py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-slate-200 font-semibold text-sm">100% Client-Side Privacy Guarantee</h4>
              <p className="text-slate-400 text-xs">
                Zero telemetry, zero server storage. Your JSON, JWT tokens, environment variables, and code remain strictly inside your browser.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-slate-300 font-mono text-[11px] bg-slate-900/80 px-3 py-1.5 rounded-md border border-white/5">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span>Wasm & Web Workers Engine</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Col 1 */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xs">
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
            <li><a href="#tools" className="hover:text-cyan-400 transition-colors">JSON ➔ TypeScript & Zod</a></li>
            <li><a href="#tools" className="hover:text-cyan-400 transition-colors">cURL ➔ TypeSafe Fetch</a></li>
            <li><a href="#tools" className="hover:text-cyan-400 transition-colors">AI Function Calling Studio</a></li>
            <li><a href="#tools" className="hover:text-cyan-400 transition-colors">Animated CSS Border Beam</a></li>
            <li><a href="#tools" className="hover:text-cyan-400 transition-colors">Client-Side JWT Inspector</a></li>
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
              <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">⌘K / Ctrl+K</kbd>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-white/5">
              <span>Switch Tools</span>
              <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">Tab</kbd>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-white/5">
              <span>Copy Output</span>
              <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">Click to Copy</kbd>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/[0.06] py-6 px-4 text-center text-slate-400 flex flex-col sm:flex-row items-center justify-between max-w-7xl mx-auto gap-3 text-[11px]">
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
