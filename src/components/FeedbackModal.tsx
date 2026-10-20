"use client";

import React, { useState } from 'react';
import { MessageSquarePlus, X, Send, Check, Sparkles, Heart } from 'lucide-react';

export function FeedbackModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [persona, setPersona] = useState('developer');
  const [requestedTool, setRequestedTool] = useState('');
  const [email, setEmail] = useState('');
  const [rating, setRating] = useState<'great' | 'okay' | 'bad' | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requestedTool.trim() && !rating) return;

    // Save to localStorage so user doesn't lose feedback and can see history
    const feedbackItem = {
      timestamp: new Date().toISOString(),
      persona,
      requestedTool,
      email,
      rating,
    };

    try {
      const existing = JSON.parse(localStorage.getItem('nexkit_user_feedback') || '[]');
      existing.push(feedbackItem);
      localStorage.setItem('nexkit_user_feedback', JSON.stringify(existing));
    } catch (_) {}

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsOpen(false);
      setRequestedTool('');
      setEmail('');
      setRating(null);
    }, 2200);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-slate-900/90 hover:bg-slate-800 text-white border border-cyan-500/40 hover:border-cyan-400 shadow-xl shadow-cyan-500/10 backdrop-blur-md text-xs font-mono transition-all hover:scale-105 active:scale-95 group"
        >
          <Sparkles className="w-3.5 h-3.5 text-cyan-400 group-hover:rotate-12 transition-transform" />
          <span>Request a Tool</span>
        </button>
      </div>

      {/* Feedback Modal */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl border border-white/10 bg-[#090b12] p-6 shadow-2xl overflow-hidden"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-500 hover:text-white bg-slate-800/60 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {submitted ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-white">Thank You for Your Feedback!</h4>
                <p className="text-xs text-slate-400 max-w-xs mx-auto">
                  Your request has been logged. We prioritize building the micro-tools that our audience asks for most.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-cyan-400 text-[11px]">
                    <Sparkles className="w-3 h-3" />
                    <span>Shape the Future of NexKit</span>
                  </div>
                  <h3 className="text-base font-bold text-white font-sans">What should we build next?</h3>
                  <p className="text-slate-400 text-[11px] font-sans">
                    Tell us what micro-tool, converter, or calculator would save you the most time.
                  </p>
                </div>

                {/* Persona Selector */}
                <div className="space-y-1.5 pt-1">
                  <label className="text-slate-400 text-[11px]">I primarily identify as:</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'ai-builder', label: 'AI Builder' },
                      { id: 'developer', label: 'Developer' },
                      { id: 'creator', label: 'Creator' },
                    ].map((p) => (
                      <button
                        type="button"
                        key={p.id}
                        onClick={() => setPersona(p.id)}
                        className={`py-1.5 px-2 rounded-lg text-center text-[11px] transition-all ${
                          persona === p.id
                            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-semibold'
                            : 'bg-slate-950 text-slate-400 border border-white/5 hover:text-white'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tool Request Textarea */}
                <div className="space-y-1.5">
                  <label className="text-slate-400 text-[11px]">Tool request / idea:</label>
                  <textarea
                    value={requestedTool}
                    onChange={(e) => setRequestedTool(e.target.value)}
                    placeholder="e.g. Multi-model AI Cost Planner, API Rate Limit Tester, PDF OCR Redactor..."
                    className="w-full h-20 p-3 bg-slate-950 border border-white/10 rounded-xl text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 resize-none text-xs"
                    required
                  />
                </div>

                {/* Optional Email */}
                <div className="space-y-1.5">
                  <label className="text-slate-400 text-[11px]">Email (optional, to notify when live):</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full px-3 py-2 bg-slate-950 border border-white/10 rounded-xl text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 text-xs"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl font-sans font-bold text-xs text-white bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 shadow-lg shadow-cyan-500/20 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Request</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
