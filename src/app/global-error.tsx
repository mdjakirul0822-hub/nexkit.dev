"use client";

import React from 'react';
import Link from 'next/link';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#f4f3f0] text-[#111827] flex items-center justify-center p-6 font-sans antialiased">
        <div
          role="alert"
          className="max-w-md w-full rounded-3xl bg-white border border-[#e5e4df] p-8 text-center space-y-5 shadow-md"
        >
          <div className="w-12 h-12 rounded-xl bg-[#111827] text-white flex items-center justify-center font-bold text-lg mx-auto">
            ❖
          </div>
          <h1 className="text-2xl font-black text-[#111827]">Workspace Interrupted</h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            An unexpected browser error occurred. Reload the workspace to continue using NexKit tools.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => reset()}
              className="px-5 py-2.5 rounded-full bg-[#111827] text-white text-xs font-semibold cursor-pointer"
            >
              Reload Workspace
            </button>
            <Link
              href="/"
              className="px-5 py-2.5 rounded-full bg-white border border-[#e5e4df] text-[#111827] text-xs font-semibold"
            >
              Go Home
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
