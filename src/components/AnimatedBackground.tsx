"use client";

import React from 'react';

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden bg-[#f4f3f0]">
      {/* 1. Subtle warm ambient porcelain light flares */}
      <div
        className="absolute -top-[10%] left-[8%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-br from-orange-200/25 via-amber-100/15 to-transparent blur-[140px] pointer-events-none"
      />
      <div
        className="absolute top-[35%] -right-[10%] w-[45vw] h-[45vw] rounded-full bg-gradient-to-bl from-slate-200/40 via-stone-200/25 to-transparent blur-[150px] pointer-events-none"
      />
      <div
        className="absolute -bottom-[15%] left-[25%] w-[55vw] h-[55vw] rounded-full bg-gradient-to-tr from-orange-100/20 via-transparent to-transparent blur-[160px] pointer-events-none"
      />

      {/* 2. Soft Architectural Dot Pattern matching video */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: 'radial-gradient(#111827 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
    </div>
  );
}
