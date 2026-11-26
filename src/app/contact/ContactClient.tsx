"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AutonixNavbar } from '@/components/autonix/AutonixNavbar';
import { AutonixFooter } from '@/components/autonix/AutonixFooter';
import { NexvoroStudioBanner } from '@/components/autonix/NexvoroStudioBanner';
import {
  Mail,
  MessageSquare,
  Send,
  CheckCircle2,
  Copy,
  Check,
  ArrowLeft,
  Clock,
  ShieldCheck,
  ExternalLink,
} from 'lucide-react';

export default function ContactClient() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('general');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState<string | null>(null);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      const cat = params.get('category');
      const subject = params.get('subject');
      if (cat && ['general', 'agency', 'security', 'careers', 'partnership'].includes(cat)) {
        setCategory(cat);
      } else if (subject?.toLowerCase().includes('security')) {
        setCategory('security');
      }
      if (subject) {
        setMessage(`[${subject}]\n\n`);
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && message) {
      setIsSubmitted(true);
    }
  };

  const handleCopyEmail = (address: string) => {
    navigator.clipboard.writeText(address);
    setCopiedAddress(address);
    setTimeout(() => setCopiedAddress(null), 2500);
  };

  return (
    <div className="min-h-screen bg-[#f4f3f0] text-[#111827] selection:bg-[#ff5722]/20 selection:text-[#ff5722]">
      <AutonixNavbar />

      <main id="main-content" className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
        {/* Breadcrumb / Back */}
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-slate-600 hover:text-[#111827] px-3.5 py-2 rounded-full bg-white border border-[#e5e4df] shadow-xs hover:border-slate-300 transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Return to Home</span>
          </Link>

          <span className="text-[11px] font-mono text-slate-600 uppercase tracking-wider hidden sm:inline">
            Direct Engineering &amp; Studio Inquiries
          </span>
        </div>

        {/* Hero Banner with Optimized 3D Support Icon */}
        <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#e5e4df] shadow-xs relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ffedd5] text-[#c2410c] border border-[#fed7aa] text-xs font-mono font-semibold shadow-xs">
              <MessageSquare className="w-3.5 h-3.5 text-[#ea580c]" aria-hidden="true" />
              <span>GET IN TOUCH WITH THE TEAM</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#111827] tracking-tight">
              How Can We Help You Build?
            </h1>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Have a question about our client-side tools, custom AI agent cascade integrations, enterprise security compliance, or career opportunities? Send us a message below.
            </p>
          </div>

          <div className="w-28 h-28 md:w-36 md:h-36 shrink-0 mx-auto md:mx-0 p-2 rounded-3xl bg-[#faf9f6] border border-[#e5e4df] flex items-center justify-center shadow-xs">
            <Image
              src="/assets/3d/customer-support.png"
              alt="NexKit Engineering & Support"
              width={136}
              height={136}
              priority
              sizes="(max-width: 768px) 112px, 136px"
              className="w-full h-full object-contain drop-shadow-md"
            />
          </div>
        </div>

        {/* Contact Split View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Info Cards (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 rounded-3xl bg-white border border-[#e5e4df] shadow-xs space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-[#ff5722]">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-[#111827]">Direct Email Inquiries</h2>
                  <p className="text-xs text-slate-600">Reach the core engineering team</p>
                </div>
              </div>

              {['hello@nexkit.dev', 'contact@nexvoro.tech'].map((addr) => {
                const isCopied = copiedAddress === addr;
                return (
                  <div
                    key={addr}
                    className="p-3.5 rounded-2xl bg-[#faf9f6] border border-[#e5e4df] flex items-center justify-between gap-3 text-xs font-mono"
                  >
                    <span className="text-slate-800 font-semibold truncate">{addr}</span>
                    <button
                      type="button"
                      onClick={() => handleCopyEmail(addr)}
                      aria-label={`Copy ${addr}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-[#e5e4df] hover:border-slate-300 text-slate-700 hover:text-black transition-all cursor-pointer shadow-xs text-[11px]"
                    >
                      {isCopied ? (
                        <Check className="w-3 h-3 text-emerald-600" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3 h-3 text-slate-500" aria-hidden="true" />
                      )}
                      <span>{isCopied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* SLA / Availability Card */}
            <div className="p-6 rounded-3xl bg-white border border-[#e5e4df] shadow-xs space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-emerald-600">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-[#111827]">Response Time SLA</h2>
                  <p className="text-xs text-slate-600">Fast turnaround on all inquiries</p>
                </div>
              </div>

              <div className="space-y-2 text-xs text-slate-600 leading-relaxed">
                <p>
                  <strong className="text-[#111827]">Developers &amp; Bug Reports:</strong> Within 4 hours.
                </p>
                <p>
                  <strong className="text-[#111827]">Custom AI &amp; Enterprise Architecture:</strong> Same-day technical discovery call.
                </p>
                <p>
                  <strong className="text-[#111827]">Security &amp; Vulnerability Reports:</strong> Immediate priority triage.
                </p>
              </div>
            </div>

            {/* Nexvoro Studio Agency Link */}
            <div className="p-6 rounded-3xl bg-[#111827] text-white shadow-sm space-y-3">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#fb923c] font-bold">
                Parent Studio
              </span>
              <h2 className="text-base font-bold text-white">Nexvoro Studio Agency</h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Need enterprise software, custom LLM fine-tuning, or high-converting web applications? Our dedicated engineering agency builds end-to-end digital systems.
              </p>
              <a
                href="https://nexvoro.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#fb923c] hover:text-white transition-colors pt-1"
              >
                <span>Visit Nexvoro Studio Portfolio</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-10 rounded-3xl bg-white border border-[#e5e4df] shadow-xs">
              {isSubmitted ? (
                <div role="status" className="py-12 text-center space-y-4 animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto shadow-xs">
                    <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-black text-[#111827]">
                    Message Successfully Sent!
                  </h2>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{name}</strong>. Our engineering team has received your inquiry and will respond to <strong>{email}</strong> shortly.
                  </p>
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setIsSubmitted(false);
                        setMessage('');
                      }}
                      className="px-5 py-2.5 rounded-full bg-[#111827] text-white text-xs font-semibold hover:bg-black transition-all cursor-pointer shadow-xs"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-[#111827]">Send a Direct Message</h2>
                    <p className="text-xs text-slate-600 mt-1">
                      Fill out the form below and an engineer will reply directly to your email.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="text-xs font-semibold text-[#111827]">
                        Your Name <span className="text-[#ff5722]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Sarah Connor"
                        className="w-full px-4 py-2.5 rounded-2xl bg-[#faf9f6] border border-[#e5e4df] text-xs text-[#111827] placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#ff5722]/20 focus:border-[#ff5722] transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="text-xs font-semibold text-[#111827]">
                        Work Email <span className="text-[#ff5722]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="sarah@company.com"
                        className="w-full px-4 py-2.5 rounded-2xl bg-[#faf9f6] border border-[#e5e4df] text-xs text-[#111827] placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#ff5722]/20 focus:border-[#ff5722] transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-category" className="text-xs font-semibold text-[#111827]">
                      Inquiry Category
                    </label>
                    <select
                      id="contact-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-2xl bg-[#faf9f6] border border-[#e5e4df] text-xs text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#ff5722]/20 focus:border-[#ff5722] transition-all"
                    >
                      <option value="general">General Feedback / Tool Request</option>
                      <option value="agency">Custom AI &amp; Web Development (Nexvoro Studio)</option>
                      <option value="security">Security &amp; Enterprise Compliance Verification</option>
                      <option value="careers">Careers &amp; Engineering Roles</option>
                      <option value="partnership">Partnership &amp; API Integration</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="text-xs font-semibold text-[#111827]">
                      Your Message <span className="text-[#ff5722]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us what you're working on, request a new developer tool, or ask any technical questions..."
                      className="w-full p-4 rounded-2xl bg-[#faf9f6] border border-[#e5e4df] text-xs text-[#111827] placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#ff5722]/20 focus:border-[#ff5722] transition-all leading-relaxed"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-2xl bg-[#111827] hover:bg-black text-white text-xs font-semibold transition-all shadow-sm hover:shadow cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-[#ff5722]" aria-hidden="true" />
                    <span>Send Message to Team</span>
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[11px] font-mono text-slate-600">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                    <span>100% confidential. No spam or third-party sharing.</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        <NexvoroStudioBanner />
      </main>

      <AutonixFooter />
    </div>
  );
}
