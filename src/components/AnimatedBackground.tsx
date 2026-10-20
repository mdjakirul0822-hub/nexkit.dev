"use client";

import React, { useEffect, useState } from 'react';
import { useTheme } from '@/context/ThemeContext';

const CODE_BLOCKS = [
  `// Autonomous Developer Workstation
import { NexEngine, z } from "@nexkit/core";

export const Pipeline = new NexEngine({
  runtime: "client_edge_wasm",
  privacy: "100%_browser_local",
  latency: "0.2ms"
});

export async function processPayload(data: unknown) {
  const schema = await Pipeline.inferSchema(data);
  return Pipeline.compileTypeScript(schema);
}`,
  `// TypeSafe Runtime Zod Validator
export const UserProfileSchema = z.object({
  id: z.string().uuid(),
  username: z.string().min(3),
  credits: z.number().positive(),
  verified: z.boolean().default(true),
  tier: z.enum(["starter", "pro", "enterprise"])
});

export type UserProfile = z.infer<typeof UserProfileSchema>;`,
  `// High-Performance HTTP Request Dispatcher
export async function dispatchNetworkCall(url: string, headers: Record<string, string>) {
  const token = await verifyJwtClientSide();
  const response = await fetch(url, {
    method: "POST",
    headers: { ...headers, Authorization: \`Bearer \${token}\` }
  });
  return response.json();
}`,
  `➜ git commit -m "feat(core): ship crystal glass live coding"
▲ Next.js 16.4.2 (Turbopack ready in 420ms)
✓ Prerendered 27 micro-tool routes
✓ Zero server telemetry detected — 100% Client-Side
▲ Listening on http://localhost:3000`
];

const STREAMING_LOGS = [
  ['const [stream, setStream] = useState<ReadableStream>()', 'import { Suspense, useMemo } from "react"', 'export const dynamic = "force-static"', 'z.infer<typeof ActionSchema>'],
  ['docker run -d -p 3000:3000 nexkit:latest', 'HEALTHCHECK --interval=3s CMD curl -f', 'EXPOSE 3000', 'nginx/1.25 alpine ready'],
  ['const token = jwt.verify(payload, SECRET_KEY)', 'SHA-256 integrity hash verified', '100% In-Browser WebWorker initialized', 'Memory: 18.4MB / 1024MB'],
  ['SELECT * FROM users WHERE active = true', 'prisma.$transaction(async (tx) => { ... })', 'Supabase Realtime channel connected', 'Resend API: 200 message_sent'],
  ['curl -X POST https://api.nexkit.dev/v1/typesafe', 'Content-Type: application/json', 'X-Runtime: edge-wasm-isolated', 'Status: 200 OK (0.4ms)'],
];

const TECH_BADGES = [
  'Next.js 16',
  'React 19',
  'TypeScript 5.6',
  'Tailwind CSS v4',
  'Turbopack',
  'Rust Wasm',
  'Python 3.12',
  'Zod',
  'PostgreSQL',
  'Docker',
];

export function AnimatedBackground() {
  const { theme } = useTheme();
  const [activeSnippetIdx, setActiveSnippetIdx] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Background Live Typing Simulation
  useEffect(() => {
    const fullText = CODE_BLOCKS[activeSnippetIdx];
    let timer: NodeJS.Timeout;

    if (!isDeleting) {
      if (typedText.length < fullText.length) {
        timer = setTimeout(() => {
          setTypedText(fullText.slice(0, typedText.length + 1));
        }, Math.random() * 25 + 15);
      } else {
        timer = setTimeout(() => setIsDeleting(true), 4500);
      }
    } else {
      if (typedText.length > 0) {
        timer = setTimeout(() => {
          setTypedText(fullText.slice(0, typedText.length - 2));
        }, 10);
      } else {
        setIsDeleting(false);
        setActiveSnippetIdx((prev) => (prev + 1) % CODE_BLOCKS.length);
      }
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, activeSnippetIdx]);

  const themeColors = {
    dark: {
      primary: '#38bdf8',
      secondary: '#818cf8',
      orb1: 'from-sky-600/22 via-indigo-700/12',
      orb2: 'from-blue-600/16 via-slate-800/8',
      orb3: 'from-indigo-600/14 via-sky-700/8',
    },
    neon: {
      primary: '#00f0ff',
      secondary: '#ff007f',
      orb1: 'from-cyan-500/32 via-pink-600/20',
      orb2: 'from-fuchsia-600/26 via-cyan-600/18',
      orb3: 'from-emerald-500/22 via-cyan-500/14',
    },
  }[theme === 'neon' ? 'neon' : 'dark'];

  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden bg-[#03060d]">
      {/* 1. Fluid Ambient Glowing Orbs refracting through Crystal Glass */}
      <div
        className={`absolute -top-[15%] -left-[10%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-br ${themeColors.orb1} to-transparent blur-[140px] animate-pulse duration-[8000ms] transition-all duration-700`}
      />
      <div
        className={`absolute top-[28%] -right-[15%] w-[55vw] h-[55vw] rounded-full bg-gradient-to-bl ${themeColors.orb2} to-transparent blur-[150px] animate-pulse duration-[10000ms] transition-all duration-700`}
      />
      <div
        className={`absolute -bottom-[15%] left-[20%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-tr ${themeColors.orb3} to-transparent blur-[160px] animate-pulse duration-[12000ms] transition-all duration-700`}
      />

      {/* 2. Cyber Mesh Grid */}
      <div
        className="absolute inset-0 cyber-grid opacity-25"
        style={{
          maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 20%, rgba(0,0,0,0.04) 85%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 20%, rgba(0,0,0,0.04) 85%)',
        }}
      />

      {/* 3. LIVE CODING ENGINE IN BACKGROUND (Visible behind transparent Crystal Glass) */}
      <div className="absolute inset-0 flex justify-between px-6 lg:px-16 opacity-20 select-none overflow-hidden font-mono text-[11px] leading-relaxed pointer-events-none">
        {/* Left Background Live Typing Stream */}
        <div className="w-[480px] max-w-[45vw] pt-28 hidden md:block">
          <div className="flex items-center gap-2 pb-2 mb-3 border-b border-white/10 text-[10px] text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
            <span className="text-emerald-300 font-bold uppercase tracking-wider">Live Background Engine</span>
            <span className="text-slate-600">•</span>
            <span style={{ color: themeColors.primary }}>src/core/pipeline.ts</span>
          </div>
          <pre
            className="whitespace-pre-wrap leading-relaxed transition-colors duration-500"
            style={{ color: `${themeColors.primary}ee` }}
          >
            {typedText}
            <span
              className="inline-block w-2 h-4 align-middle ml-0.5 animate-pulse"
              style={{ backgroundColor: themeColors.primary }}
            />
          </pre>
        </div>

        {/* Right Background Streaming Logs & Compiler Output */}
        <div className="w-[420px] max-w-[36vw] pt-48 hidden xl:flex flex-col space-y-6 text-[10px] text-slate-400">
          <div className="flex items-center gap-2 pb-2 border-b border-white/10 text-[10px]">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse inline-block" />
            <span className="text-cyan-300 font-bold uppercase tracking-wider">Terminal Compiler Log</span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-400">bash :3000</span>
          </div>

          {STREAMING_LOGS.map((col, idx) => (
            <div
              key={idx}
              className="space-y-2 opacity-80 animate-pulse"
              style={{ animationDuration: `${6 + idx * 2}s` }}
            >
              {col.map((line, lineIdx) => (
                <p
                  key={lineIdx}
                  style={{
                    color: lineIdx % 2 === 0 ? `${themeColors.primary}bb` : `${themeColors.secondary}aa`,
                  }}
                >
                  <span className="text-slate-600 select-none mr-2">➜</span>
                  {line}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 4. Subtle Drifting Technology Badges at Bottom */}
      <div className="absolute bottom-6 left-0 right-0 flex items-center justify-around opacity-25 select-none overflow-hidden text-[10px] font-mono text-slate-400">
        {TECH_BADGES.map((tech, idx) => (
          <div
            key={tech}
            className="px-3 py-1 rounded-full border border-white/10 bg-slate-900/40 backdrop-blur-sm flex items-center gap-1.5 shadow-sm"
            style={{
              transform: `translateY(${Math.sin(idx) * 8}px)`,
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
