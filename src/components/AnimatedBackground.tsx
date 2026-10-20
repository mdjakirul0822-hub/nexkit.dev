"use client";

import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { Code2 } from 'lucide-react';

const CODE_SNIPPETS = [
  `const agent = new NexKitEngine({
  model: "gemini-1.5-flash",
  privacy: "100%_client_side",
  latency: "0.4ms"
});`,
  `// Real-time TypeSafe Zod Validator
export const UserSchema = z.object({
  id: z.string().uuid(),
  credits: z.number().min(0),
  role: z.enum(["founder", "builder"])
});`,
  `➜ git commit -m "feat(core): ship autonomous workstation"
✓ 24 static routes prerendered
✓ Compiled with Turbopack in 1.4s
▲ Ready on http://localhost:3000`,
  `async function executePipeline(payload: unknown) {
  const types = await inferTypeScript(payload);
  const schema = generateZodSchema(types);
  return { types, schema, ready: true };
}`,
  `import { createServer } from "nexkit";
export default async function handler(req: NextRequest) {
  const token = await verifyJwtClientSide(req);
  return Response.json({ status: "secured", sub: token.sub });
}`,
];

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
  'OpenAI API',
  'Claude 3.5',
];

export function AnimatedBackground() {
  const { theme } = useTheme();
  const [activeSnippetIdx, setActiveSnippetIdx] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Live Developer Typing Simulation in background terminal
  useEffect(() => {
    const currentFullText = CODE_SNIPPETS[activeSnippetIdx];
    let timer: NodeJS.Timeout;

    if (!isDeleting) {
      if (typedText.length < currentFullText.length) {
        timer = setTimeout(() => {
          setTypedText(currentFullText.slice(0, typedText.length + 1));
        }, Math.random() * 25 + 15);
      } else {
        timer = setTimeout(() => setIsDeleting(true), 3500);
      }
    } else {
      if (typedText.length > 0) {
        timer = setTimeout(() => {
          setTypedText(currentFullText.slice(0, typedText.length - 2));
        }, 12);
      } else {
        setIsDeleting(false);
        setActiveSnippetIdx((prev) => (prev + 1) % CODE_SNIPPETS.length);
      }
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, activeSnippetIdx]);

  // Color theme palettes for glowing orbs and particles
  const themeColors = {
    teal: {
      primary: '#06b6d4',
      secondary: '#10b981',
      orb1: 'from-cyan-600/22 via-teal-700/12',
      orb2: 'from-teal-600/18 via-blue-700/10',
      orb3: 'from-emerald-600/15 via-cyan-700/10',
      particles: ['#06b6d4', '#14b8a6', '#10b981', '#38bdf8'],
    },
    purple: {
      primary: '#a855f7',
      secondary: '#6366f1',
      orb1: 'from-purple-600/22 via-violet-700/12',
      orb2: 'from-indigo-600/18 via-fuchsia-700/10',
      orb3: 'from-violet-600/15 via-purple-700/10',
      particles: ['#a855f7', '#8b5cf6', '#6366f1', '#c084fc'],
    },
    amber: {
      primary: '#f59e0b',
      secondary: '#ea580c',
      orb1: 'from-amber-600/22 via-orange-700/12',
      orb2: 'from-yellow-600/18 via-red-700/10',
      orb3: 'from-orange-600/15 via-amber-700/10',
      particles: ['#f59e0b', '#fbbf24', '#ea580c', '#d97706'],
    },
    rose: {
      primary: '#f43f5e',
      secondary: '#fb7185',
      orb1: 'from-rose-600/22 via-pink-700/12',
      orb2: 'from-pink-600/18 via-red-700/10',
      orb3: 'from-fuchsia-600/15 via-rose-700/10',
      particles: ['#f43f5e', '#fb7185', '#fda4af', '#e11d48'],
    },
    emerald: {
      primary: '#10b981',
      secondary: '#059669',
      orb1: 'from-emerald-600/22 via-teal-700/12',
      orb2: 'from-green-600/18 via-emerald-800/10',
      orb3: 'from-teal-600/15 via-emerald-700/10',
      particles: ['#10b981', '#34d399', '#059669', '#6ee7b7'],
    },
    blue: {
      primary: '#3b82f6',
      secondary: '#2563eb',
      orb1: 'from-blue-600/22 via-indigo-700/12',
      orb2: 'from-sky-600/18 via-blue-800/10',
      orb3: 'from-indigo-600/15 via-cyan-700/10',
      particles: ['#3b82f6', '#60a5fa', '#2563eb', '#93c5fd'],
    },
  }[theme || 'teal'];

  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden bg-[#04060a]">
      {/* 1. Theme-Dynamic Fluid Ambient Glowing Orbs */}
      <div
        className={`absolute -top-[10%] -left-[10%] w-[55vw] h-[55vw] rounded-full bg-gradient-to-br ${themeColors.orb1} to-transparent blur-[140px] animate-pulse duration-[8000ms] transition-all duration-700`}
      />
      <div
        className={`absolute top-[35%] -right-[15%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-bl ${themeColors.orb2} to-transparent blur-[150px] animate-pulse duration-[10000ms] transition-all duration-700`}
      />
      <div
        className={`absolute -bottom-[15%] left-[25%] w-[55vw] h-[55vw] rounded-full bg-gradient-to-tr ${themeColors.orb3} to-transparent blur-[160px] animate-pulse duration-[12000ms] transition-all duration-700`}
      />

      {/* 2. Cyber Grid Pattern with Smooth Radial Vignette */}
      <div
        className="absolute inset-0 cyber-grid opacity-25"
        style={{
          maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 20%, rgba(0,0,0,0.05) 85%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 20%, rgba(0,0,0,0.05) 85%)',
        }}
      />

      {/* 3. Floating Translucent Developer Terminal (Live Typing) */}
      <div className="absolute top-24 left-[3%] w-[380px] max-w-[85vw] rounded-xl border border-white/[0.08] bg-[#070a12]/40 backdrop-blur-md p-4 shadow-2xl opacity-60 hidden lg:block transform -rotate-1 hover:opacity-90 transition-all duration-500">
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/[0.06] text-[10px] font-mono text-slate-500">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/60 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/60 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/60 inline-block" />
            <span className="ml-1 text-slate-400">developer@nexkit: ~/workstation</span>
          </div>
          <span style={{ color: themeColors.primary }}>bash</span>
        </div>
        <pre
          className="font-mono text-[11px] leading-relaxed min-h-[90px] whitespace-pre-wrap transition-colors duration-500"
          style={{ color: `${themeColors.primary}cc` }}
        >
          {typedText}
          <span
            className="inline-block w-2 h-4 align-middle ml-0.5 animate-pulse"
            style={{ backgroundColor: themeColors.primary }}
          />
        </pre>
      </div>

      {/* Floating Secondary IDE Window (Right Side) */}
      <div className="absolute top-[38%] right-[2%] w-[420px] max-w-[85vw] rounded-xl border border-white/[0.07] bg-[#080c16]/35 backdrop-blur-md p-4 shadow-2xl opacity-45 hidden xl:block transform rotate-1">
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/[0.06] text-[10px] font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <Code2 className="w-3.5 h-3.5" style={{ color: themeColors.primary }} />
            <span>src/ai/agent-pipeline.ts</span>
          </div>
          <span style={{ color: themeColors.primary }} className="font-semibold">TypeScript 5.6</span>
        </div>
        <div className="space-y-1 font-mono text-[11px] text-slate-300/70 leading-relaxed">
          <p><span style={{ color: themeColors.primary }}>export async function</span> <span className="text-amber-300">dispatchAgentWorkflow</span>() &#123;</p>
          <p className="pl-4 text-slate-400">// Zero server telemetry — 100% client execution</p>
          <p className="pl-4"><span style={{ color: themeColors.primary }}>const</span> session = <span className="text-indigo-300">await</span> initClientSandbox();</p>
          <p className="pl-4 text-emerald-300">return session.streamResults();</p>
          <p>&#125;</p>
        </div>
      </div>

      {/* 4. Drifting Matrix & Code Stream Lines */}
      <div className="absolute inset-0 flex justify-between px-6 lg:px-20 opacity-20 pointer-events-none select-none overflow-hidden">
        {[
          ['git push origin main', 'npm run build', '✓ Turbopack ready', 'POST /api/v1/chat', '200 OK (14ms)', 'z.infer<typeof Schema>'],
          ['const [state, setState] = useState()', 'import { Suspense } from "react"', 'NEXT_PUBLIC_API_URL', 'export default function App()', '<Canvas camera={{ position: [0, 0, 5] }} />'],
          ['type Result<T> = Success<T> | Failure', 'docker-compose up -d', 'HEALTHCHECK --interval=5s', 'EXPOSE 3000', 'nginx:alpine'],
          ['const token = jwt.verify(payload, key)', 'SHA-256 hash verified', '100% Client-Side Wasm', 'Web Worker initialized', 'Memory usage: 14.8MB'],
          ['SELECT * FROM users WHERE active = true', 'prisma.$transaction([...])', 'Supabase Realtime connected', 'Stripe Webhook: invoice.paid', 'Resend API: 202 Accepted'],
        ].map((column, colIdx) => (
          <div
            key={colIdx}
            className="flex flex-col space-y-12 font-mono text-[10px] text-slate-500 animate-pulse"
            style={{
              animationDuration: `${7 + colIdx * 2}s`,
              animationDelay: `${colIdx * 1.2}s`,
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

      {/* 5. Drifting Technology Pills */}
      <div className="absolute bottom-12 left-0 right-0 flex items-center justify-around opacity-30 select-none overflow-hidden text-[10px] font-mono text-slate-400">
        {TECH_STACK_TAGS.slice(0, 8).map((tech, idx) => (
          <div
            key={tech}
            className="px-2.5 py-1 rounded-full border border-white/[0.05] bg-slate-900/40 backdrop-blur-sm flex items-center gap-1.5"
            style={{
              transform: `translateY(${Math.sin(idx) * 12}px)`,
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
