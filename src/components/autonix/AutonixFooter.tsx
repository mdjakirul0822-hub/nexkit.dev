"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { TOOLS } from '@/data/tools';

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
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-black/[0.06]">
          {/* Brand Info (4 cols) */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <Link href="/" aria-label="NexKit Home" className="inline-flex items-center gap-2 group">
              <div
                aria-hidden="true"
                className="w-8 h-8 rounded-lg bg-[#111827] text-white flex items-center justify-center font-bold text-base shadow-sm"
              >
                ❖
              </div>
              <span className="text-xl font-black tracking-tight text-[#111827]">
                NEXKIT
              </span>
            </Link>
            <p className="text-xs text-slate-600 max-w-sm leading-relaxed">
              100% client-side developer utilities, multi-AI prompt arena, and autonomous agent workflows with zero telemetry. An in-house platform engineered by{' '}
              <a
                href="https://nexvoro.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-slate-900 underline hover:text-[#c2410c]"
              >
                Nexvoro Studio
              </a>
              .
            </p>
          </div>

          {/* Product Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3 text-left">
            <h2 className="text-xs font-bold text-[#111827] uppercase tracking-wider">
              Product
            </h2>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/tools" className="hover:text-black transition-colors">
                  All {TOOLS.length} Free Tools
                </Link>
              </li>
              <li>
                <Link href="/compare" className="hover:text-black transition-colors">
                  AI Comparison Hub
                </Link>
              </li>
              <li>
                <Link href="/#features" className="hover:text-black transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/#command-center" className="hover:text-black transition-colors">
                  Command Center
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3 text-left">
            <h2 className="text-xs font-bold text-[#111827] uppercase tracking-wider">
              Company
            </h2>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="https://nexvoro.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#c2410c] hover:text-[#9a3412] font-bold transition-colors inline-flex items-center gap-1"
                >
                  <span>Nexvoro Studio</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <Link href="/about" className="hover:text-black transition-colors">
                  About NexKit
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-black transition-colors">
                  Blog &amp; Insights
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-black transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/contact?category=careers"
                  className="hover:text-black transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Careers</span>
                  <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded-full bg-[#ffedd5] text-[#c2410c] border border-[#fed7aa]">
                    Hiring
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3 text-left">
            <h2 className="text-xs font-bold text-[#111827] uppercase tracking-wider">
              Security &amp; Legal
            </h2>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/security" className="hover:text-black transition-colors">
                  Security &amp; Compliance
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-black transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-black transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Box (2 cols) */}
          <div className="lg:col-span-2 space-y-3 text-left">
            <h2 className="text-xs font-bold text-[#111827] uppercase tracking-wider">
              Tool Updates
            </h2>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Get notified when new client-side micro-tools and AI workflows launch.
            </p>
            <form onSubmit={handleSubmit} className="relative">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address for NexKit updates
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full pl-3.5 pr-10 py-2 rounded-full bg-white border border-[#e5e4df] text-xs text-[#111827] placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#ff5722]/25 focus:border-[#ff5722]"
              />
              <button
                type="submit"
                aria-label="Subscribe to NexKit tool updates"
                className="w-7 h-7 rounded-full bg-[#111827] hover:bg-black text-white flex items-center justify-center absolute right-1.5 top-1/2 -translate-y-1/2 transition-colors cursor-pointer"
              >
                {subscribed ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                ) : (
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            </form>
            {subscribed && (
              <p role="status" className="text-[11px] font-medium text-emerald-700">
                Subscribed! Thank you for joining.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <p>
            © {new Date().getFullYear()} NexKit. Engineered by{' '}
            <a
              href="https://nexvoro.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-slate-800 underline hover:text-black"
            >
              Nexvoro Studio
            </a>
            .
          </p>
          <div className="flex items-center gap-5 text-slate-600">
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="NexKit on X (Twitter)"
              className="hover:text-black transition-colors"
            >
              𝕏
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="NexKit on LinkedIn"
              className="hover:text-black transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/mdjakirul0822-hub/nexkit.dev"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="NexKit on GitHub"
              className="hover:text-black transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
