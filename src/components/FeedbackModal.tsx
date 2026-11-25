"use client";

import React, { useState, useEffect } from 'react';
import { X, Send, Check, Sparkles } from 'lucide-react';

export function FeedbackModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [persona, setPersona] = useState('developer');
  const [requestedTool, setRequestedTool] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requestedTool.trim()) return;

    const feedbackItem = {
      timestamp: new Date().toISOString(),
      persona,
      requestedTool,
      email,
    };

    try {
      const existing = JSON.parse(localStorage.getItem('nexkit_user_feedback') || '[]');
      existing.push(feedbackItem);
      localStorage.setItem('nexkit_user_feedback', JSON.stringify(existing));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsOpen(false);
      setRequestedTool('');
      setEmail('');
    }, 2200);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Request a new developer tool"
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#111827] hover:bg-black text-white border border-white/10 shadow-xl text-xs font-semibold transition-all hover:scale-105 active:scale-95 group cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#ff5722] group-hover:rotate-12 transition-transform" aria-hidden="true" />
          <span>Request a Tool</span>
        </button>
      </div>

      {/* Feedback Modal */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-150"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="feedback-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl border border-[#e5e4df] bg-white text-[#111827] p-6 sm:p-7 shadow-2xl overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close request modal"
              className="absolute top-4 right-4 p-1.5 rounded-xl text-slate-500 hover:text-black bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            {submitted ? (
              <div role="status" className="py-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" aria-hidden="true" />
                </div>
                <h4 className="text-base font-bold text-[#111827]">Thank You for Your Idea!</h4>
                <p className="text-xs text-slate-600 max-w-xs mx-auto leading-relaxed">
                  Your request has been saved. We prioritize building the client-side micro-tools developers ask for most.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#fff7ed] text-[#c2410c] border border-[#fed7aa] font-mono text-[10px] font-semibold">
                    <Sparkles className="w-3 h-3" aria-hidden="true" />
                    <span>SHAPE NEXKIT</span>
                  </div>
                  <h3 id="feedback-modal-title" className="text-lg font-black text-[#111827] pt-1">
                    What should we build next?
                  </h3>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    Tell us which micro-tool, schema compiler, or AI workflow would save you the most time.
                  </p>
                </div>

                {/* Persona Selector */}
                <div className="space-y-1.5 pt-1">
                  <span className="block text-slate-700 font-semibold text-xs">I primarily work as:</span>
                  <div className="grid grid-cols-3 gap-2" role="group" aria-label="Select your role">
                    {[
                      { id: 'ai-builder', label: 'AI Builder' },
                      { id: 'developer', label: 'Developer' },
                      { id: 'creator', label: 'Founder' },
                    ].map((p) => (
                      <button
                        type="button"
                        key={p.id}
                        aria-pressed={persona === p.id}
                        onClick={() => setPersona(p.id)}
                        className={`py-2 px-2 rounded-xl text-center text-xs font-semibold transition-all cursor-pointer ${
                          persona === p.id
                            ? 'bg-[#111827] text-white'
                            : 'bg-[#faf9f6] text-slate-700 border border-[#e5e4df] hover:text-black'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tool Request Textarea */}
                <div className="space-y-1.5">
                  <label htmlFor="feedback-tool-idea" className="block text-slate-700 font-semibold text-xs">
                    Tool request / idea <span className="text-[#ff5722]">*</span>
                  </label>
                  <textarea
                    id="feedback-tool-idea"
                    value={requestedTool}
                    onChange={(e) => setRequestedTool(e.target.value)}
                    placeholder="e.g. OpenAPI to tRPC Router, SQL Explain Visualizer, WebP Batch Studio..."
                    className="w-full h-24 p-3 bg-[#faf9f6] border border-[#e5e4df] rounded-2xl text-[#111827] placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#ff5722]/20 focus:border-[#ff5722] resize-none text-xs"
                    required
                  />
                </div>

                {/* Optional Email */}
                <div className="space-y-1.5">
                  <label htmlFor="feedback-email" className="block text-slate-700 font-semibold text-xs">
                    Email (optional, to notify when live)
                  </label>
                  <input
                    id="feedback-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full px-3.5 py-2.5 bg-[#faf9f6] border border-[#e5e4df] rounded-2xl text-[#111827] placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#ff5722]/20 focus:border-[#ff5722] text-xs"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-2xl font-bold text-xs text-white bg-[#111827] hover:bg-black transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  <Send className="w-3.5 h-3.5 text-[#ff5722]" aria-hidden="true" />
                  <span>Submit Tool Request</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
