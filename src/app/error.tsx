"use client";

import React, { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, Home, RotateCcw } from 'lucide-react';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('NexKit runtime boundary caught:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#f4f3f0] text-[#111827] flex items-center justify-center px-4 py-16">
      <div
        role="alert"
        className="max-w-lg w-full rounded-3xl bg-white border border-[#e5e4df] p-8 sm:p-10 text-center shadow-sm space-y-5"
      >
        <div className="w-14 h-14 rounded-2xl bg-[#fff7ed] border border-[#fed7aa] text-[#ea580c] flex items-center justify-center mx-auto">
          <AlertTriangle className="w-7 h-7" />
        </div>

        <div className="space-y-2">
          <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#c2410c]">
            Client Sandbox Recovery
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-[#111827] tracking-tight">
            Something Unexpected Happened
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Your local browser data remains completely private and untouched. Try resetting the view or returning to the main workstation.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111827] hover:bg-black text-white text-xs font-semibold transition-all cursor-pointer shadow-xs"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#ff5722]" />
            <span>Try Again</span>
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-slate-50 text-[#111827] border border-[#e5e4df] text-xs font-semibold transition-all"
          >
            <Home className="w-3.5 h-3.5 text-slate-600" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
