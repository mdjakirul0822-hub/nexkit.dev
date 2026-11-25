import React from 'react';

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading NexKit workspace"
      className="min-h-screen bg-[#f4f3f0] text-[#111827]"
    >
      {/* Top Navbar Skeleton */}
      <div className="h-16 border-b border-black/[0.05] bg-[#f4f3f0]/90">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#111827] text-white flex items-center justify-center font-bold text-sm">
              ❖
            </div>
            <div className="h-4 w-24 rounded-md bg-slate-300/70 animate-pulse" />
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:block h-8 w-40 rounded-full bg-white border border-[#e5e4df] animate-pulse" />
            <div className="h-8 w-24 rounded-full bg-slate-300/70 animate-pulse" />
          </div>
        </div>
      </div>

      {/* Main Content Skeleton */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
        <div className="rounded-3xl bg-white border border-[#e5e4df] p-8 sm:p-10 space-y-4 shadow-xs">
          <div className="h-6 w-44 rounded-full bg-[#ffedd5] animate-pulse" />
          <div className="h-10 w-3/4 max-w-xl rounded-xl bg-slate-200 animate-pulse" />
          <div className="h-4 w-full max-w-2xl rounded-lg bg-slate-100 animate-pulse" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[0, 1, 2, 3].map((item) => (
            <div
              key={item}
              className="rounded-2xl bg-white border border-[#e5e4df] p-6 space-y-4 shadow-xs"
            >
              <div className="w-10 h-10 rounded-xl bg-slate-100 animate-pulse" />
              <div className="h-4 w-2/3 rounded bg-slate-200 animate-pulse" />
              <div className="h-3 w-full rounded bg-slate-100 animate-pulse" />
              <div className="h-3 w-4/5 rounded bg-slate-100 animate-pulse" />
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">Loading content...</span>
    </div>
  );
}
