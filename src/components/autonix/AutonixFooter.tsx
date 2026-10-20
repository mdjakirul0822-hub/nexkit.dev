"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';

export function AutonixFooter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#f4f3f0] border-t border-black/[0.06] pt-16 pb-12 text-slate-600">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid matching video */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-black/[0.06]">
          
          {/* Brand Info (4 cols) */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-[#111827] text-white flex items-center justify-center font-bold text-base shadow-sm">
                ❖
              </div>
              <span className="text-xl font-black tracking-tight text-[#111827]">
                AUTONIX
              </span>
            </Link>
            <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
              AI agents that work for you. Autonomous enterprise workflows, client-side developer utilities, and 24/7 intelligent triage. An in-house ecosystem platform engineered by <a href="https://nexvoro.tech" target="_blank" rel="noopener noreferrer" className="font-semibold text-slate-900 underline hover:text-[#ff5722]">Nexvoro Studio</a>.
            </p>
          </div>

          {/* Product Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3 text-left">
            <h4 className="text-xs font-bold text-[#111827] uppercase tracking-wider">
              Product
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/#features" className="hover:text-black transition-colors">Features</Link></li>
              <li><Link href="/#command-center" className="hover:text-black transition-colors">Integrations</Link></li>
              <li><Link href="/compare" className="hover:text-black transition-colors">Comparison Hub</Link></li>
              <li><Link href="/#tools" className="hover:text-black transition-colors">26 Free Tools</Link></li>
            </ul>
          </div>

          {/* Company Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3 text-left">
            <h4 className="text-xs font-bold text-[#111827] uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="https://nexvoro.tech" target="_blank" rel="noopener noreferrer" className="text-[#ff5722] hover:text-[#ea580c] font-bold transition-colors flex items-center gap-1"><span>Nexvoro Studio</span><span>↗</span></a></li>
              <li><Link href="/about" className="hover:text-black transition-colors">About Us</Link></li>
              <li><Link href="/blog" className="hover:text-black transition-colors">Blog & Updates</Link></li>
              <li><Link href="/contact" className="hover:text-black transition-colors">Contact</Link></li>
              <li><Link href="/contact?category=careers" className="hover:text-black transition-colors flex items-center gap-1.5"><span>Careers</span><span className="text-[10px] font-mono font-semibold px-1.5 py-0.2 rounded-full bg-[#ffedd5] text-[#c2410c] border border-[#fed7aa]">Hiring</span></Link></li>
            </ul>
          </div>

          {/* Legal Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3 text-left">
            <h4 className="text-xs font-bold text-[#111827] uppercase tracking-wider">
              Legal
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/privacy" className="hover:text-black transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-black transition-colors">Terms of Service</Link></li>
              <li><Link href="/security" className="hover:text-black transition-colors">Security & Compliance</Link></li>
            </ul>
          </div>

          {/* Newsletter Box matching video (2 cols) */}
          <div className="lg:col-span-2 space-y-3 text-left">
            <h4 className="text-xs font-bold text-[#111827] uppercase tracking-wider">
              Subscribe
            </h4>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Get the latest agent workflows and tool updates.
            </p>
            <form onSubmit={handleSubmit} className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full pl-3 pr-10 py-2 rounded-full bg-white border border-[#e5e4df] text-xs text-[#111827] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#ff5722]/20 focus:border-[#ff5722]"
              />
              <button
                type="submit"
                className="w-7 h-7 rounded-full bg-[#111827] hover:bg-black text-white flex items-center justify-center absolute right-1.5 top-1/2 -translate-y-1/2 transition-colors"
              >
                {subscribed ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <ArrowRight className="w-3.5 h-3.5" />}
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar matching video */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Autonix by NexKit. Part of the <a href="https://nexvoro.tech" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">Nexvoro Technologies</a> ecosystem.</p>
          <div className="flex items-center gap-5 text-slate-400">
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-black transition-colors">
              𝕏
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-black transition-colors">
              LinkedIn
            </a>
            <a href="https://discord.com" target="_blank" rel="noreferrer" className="hover:text-black transition-colors">
              Discord
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-black transition-colors">
              GitHub
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
