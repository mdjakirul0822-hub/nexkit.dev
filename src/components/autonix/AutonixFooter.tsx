"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';

export function AutonixFooter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
      setEmail('');
    }
  };

  return (
    <footer className="w-full border-t border-white/5 bg-[#030712] py-16 text-xs text-slate-400">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Column (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <Link href="/" className="flex items-center gap-2 group select-none">
              <span className="text-[#f97316] text-xl font-black">❖</span>
              <span className="font-black text-lg tracking-tight text-white group-hover:text-orange-300 transition-colors">
                NEXKIT
              </span>
            </Link>
            <p className="text-slate-500 text-xs font-mono">
              AI agents that work for you.
            </p>
          </div>

          {/* Product Links */}
          <div className="space-y-3">
            <span className="text-white font-bold text-xs uppercase tracking-wider font-mono">Product</span>
            <ul className="space-y-2 text-slate-400">
              <li><Link href="/tools" className="hover:text-white transition-colors">27+ Micro-Tools</Link></li>
              <li><Link href="/tools/multi-ai-playground" className="hover:text-white transition-colors">Top 10 AI Arena</Link></li>
              <li><Link href="/compare" className="hover:text-white transition-colors">Model Comparisons</Link></li>
              <li><Link href="/tools/agent-router-studio" className="hover:text-white transition-colors">Multi-Model Router</Link></li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="space-y-3">
            <span className="text-white font-bold text-xs uppercase tracking-wider font-mono">Company</span>
            <ul className="space-y-2 text-slate-400">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Engineering Blog</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Newsletter Column matching video */}
          <div className="space-y-3">
            <span className="text-white font-bold text-xs uppercase tracking-wider font-mono">Subscribe to our newsletter</span>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative flex items-center">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full py-2 pl-3 pr-10 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                />
                <button
                  type="submit"
                  className="absolute right-1 w-7 h-7 rounded-lg bg-orange-500 hover:bg-orange-400 flex items-center justify-center text-black font-bold transition-all cursor-pointer"
                >
                  {subscribed ? <Check className="w-3.5 h-3.5 text-black" /> : <ArrowRight className="w-3.5 h-3.5 text-black" />}
                </button>
              </div>
              {subscribed && (
                <span className="text-[10px] text-emerald-400 font-mono block">Subscribed successfully!</span>
              )}
            </form>
          </div>

        </div>

        {/* Bottom Strip matching video */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-slate-600">
          <div>
            © 2026 NexKit. All rights reserved. 100% Client-Side Autonomous Architecture.
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">𝕏</a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub</a>
            <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">Discord</a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">YouTube</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
