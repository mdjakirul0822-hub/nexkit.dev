"use client";

import React from 'react';
import { useTheme } from '@/context/ThemeContext';

const TECH_STACK_TAGS = [
  'Next.js 16',
  'React 19',
  'TypeScript 5.6',
  'Tailwind CSS v4',
  'Turbopack',
  'Python 3.12',
  'Rust Wasm',
  'Docker',
  'Zod',
  'PostgreSQL',
  'Supabase',
  'GraphQL',
];

export function AnimatedBackground() {
  const { theme } = useTheme();

  // Color theme palettes for glowing orbs and matrix stream
  const themeColors = {
    dark: {
      primary: '#38bdf8',
      secondary: '#818cf8',
      orb1: 'from-sky-600/16 via-indigo-700/8',
      orb2: 'from-blue-600/12 via-slate-800/6',
      orb3: 'from-indigo-600/10 via-sky-700/6',
      gridColor: 'rgba(56, 189, 248, 0.04)',
    },
    neon: {
      primary: '#00f0ff',
      secondary: '#ff007f',
      orb1: 'from-cyan-500/28 via-pink-600/16',
      orb2: 'from-fuchsia-600/22 via-cyan-600/16',
      orb3: 'from-emerald-500/18 via-cyan-500/12',
      gridColor: 'rgba(0, 240, 255, 0.06)',
    },
  }[theme === 'neon' ? 'neon' : 'dark'];

  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden bg-[#04060a]">
      {/* 1. Theme-Dynamic Fluid Ambient Glowing Orbs */}
      <div
        className={`absolute -top-[12%] -left-[10%] w-[55vw] h-[55vw] rounded-full bg-gradient-to-br ${themeColors.orb1} to-transparent blur-[140px] animate-pulse duration-[8000ms] transition-all duration-700`}
      />
      <div
        className={`absolute top-[30%] -right-[15%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-bl ${themeColors.orb2} to-transparent blur-[150px] animate-pulse duration-[10000ms] transition-all duration-700`}
      />
      <div
        className={`absolute -bottom-[15%] left-[25%] w-[55vw] h-[55vw] rounded-full bg-gradient-to-tr ${themeColors.orb3} to-transparent blur-[160px] animate-pulse duration-[12000ms] transition-all duration-700`}
      />

      {/* 2. Cyber Grid Pattern with Smooth Radial Vignette */}
      <div
        className="absolute inset-0 cyber-grid opacity-20"
        style={{
          maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 15%, rgba(0,0,0,0.02) 85%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 15%, rgba(0,0,0,0.02) 85%)',
        }}
      />

      {/* 3. Subtle Drifting Matrix Streams (Very faint atmospheric depth) */}
      <div className="absolute inset-0 flex justify-between px-8 lg:px-24 opacity-[0.08] pointer-events-none select-none overflow-hidden">
        {[
          ['git push origin main', 'npm run build', '✓ Turbopack ready', 'POST /api/v1/chat', '200 OK (14ms)'],
          ['const [state, setState] = useState()', 'import { Suspense } from "react"', 'NEXT_PUBLIC_API_URL', 'export default function App()'],
          ['type Result<T> = Success<T> | Failure', 'docker-compose up -d', 'HEALTHCHECK --interval=5s', 'EXPOSE 3000'],
          ['const token = jwt.verify(payload, key)', 'SHA-256 hash verified', '100% Client-Side Wasm', 'Web Worker initialized'],
          ['SELECT * FROM users WHERE active = true', 'prisma.$transaction([...])', 'Supabase Realtime connected', 'Resend API: 202 Accepted'],
        ].map((column, colIdx) => (
          <div
            key={colIdx}
            className="flex flex-col space-y-16 font-mono text-[10px] text-slate-500 animate-pulse"
            style={{
              animationDuration: `${8 + colIdx * 2}s`,
              animationDelay: `${colIdx * 1.5}s`,
            }}
          >
            {column.map((line, lineIdx) => (
              <span
                key={lineIdx}
                className="block transition-all duration-1000"
                style={{
                  color: lineIdx % 2 === 0 ? `${themeColors.primary}70` : `${themeColors.secondary}60`,
                }}
              >
                {line}
              </span>
            ))}
          </div>
        ))}
      </div>

      {/* 4. Subtle Drifting Technology Badges */}
      <div className="absolute bottom-8 left-0 right-0 flex items-center justify-around opacity-20 select-none overflow-hidden text-[10px] font-mono text-slate-400">
        {TECH_STACK_TAGS.slice(0, 8).map((tech, idx) => (
          <div
            key={tech}
            className="px-2.5 py-1 rounded-full border border-white/[0.05] bg-slate-900/30 backdrop-blur-sm flex items-center gap-1.5"
            style={{
              transform: `translateY(${Math.sin(idx) * 10}px)`,
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-ping"
              style={{ backgroundColor: themeColors.primary }}
            />
            <span>{tech}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
