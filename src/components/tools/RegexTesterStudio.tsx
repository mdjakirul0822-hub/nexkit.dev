"use client";

import React, { useState, useMemo } from 'react';
import { Copy, Check, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';

export function RegexTesterStudio() {
  const [pattern, setPattern] = useState('[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}');
  const [flags, setFlags] = useState('g');
  const [testString, setTestString] = useState(`Contact us at support@nexkit.dev or sales@nexkit.dev for inquiries!
Also reached out to founder@indie.tech and team@domain.io.`);
  const [isCopied, setIsCopied] = useState(false);

  const { matches, error } = useMemo(() => {
    try {
      if (!pattern) return { matches: [], error: null };
      const regex = new RegExp(pattern, flags);
      const allMatches: { text: string; index: number }[] = [];
      let match;

      if (flags.includes('g')) {
        while ((match = regex.exec(testString)) !== null) {
          allMatches.push({ text: match[0], index: match.index });
          if (match.index === regex.lastIndex) regex.lastIndex++;
        }
      } else {
        match = regex.exec(testString);
        if (match) allMatches.push({ text: match[0], index: match.index });
      }

      return { matches: allMatches, error: null };
    } catch (err: unknown) {
      return { matches: [], error: err instanceof Error ? err.message : 'Invalid regular expression' };
    }
  }, [pattern, flags, testString]);

  const toggleFlag = (flagChar: string) => {
    if (flags.includes(flagChar)) {
      setFlags(flags.replace(flagChar, ''));
    } else {
      setFlags(flags + flagChar);
    }
  };

  return (
    <div className="space-y-6">
      {/* Pattern and flags */}
      <div className="space-y-2">
        <label className="text-xs font-mono text-slate-300">Regular Expression Pattern</label>
        <div className="flex items-center gap-2 p-2 rounded-xl bg-black/60 border border-white/10 focus-within:border-purple-400">
          <span className="text-slate-500 font-mono text-base pl-2">/</span>
          <input
            type="text"
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            className="w-full bg-transparent text-sm font-mono text-purple-300 focus:outline-none"
            placeholder="Type regex pattern..."
          />
          <span className="text-slate-500 font-mono text-base pr-2">/</span>
          <div className="flex items-center gap-1 border-l border-white/10 pl-2">
            {['g', 'i', 'm', 's'].map((f) => {
              const active = flags.includes(f);
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => toggleFlag(f)}
                  className={`w-6 h-6 rounded text-xs font-mono font-bold transition-all ${
                    active ? 'bg-purple-600 text-white' : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>
        {error && (
          <div className="flex items-center gap-1.5 text-xs font-mono text-rose-400">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Test string and matches */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Test String */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Test String</span>
            <span className="text-slate-500">{testString.length} chars</span>
          </div>
          <textarea
            value={testString}
            onChange={(e) => setTestString(e.target.value)}
            rows={10}
            className="w-full p-3 rounded-xl bg-black/50 border border-white/10 text-xs font-mono text-slate-200 focus:outline-none focus:border-purple-400 resize-none"
            placeholder="Insert test text here..."
          />
        </div>

        {/* Matches output */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Matches Found: <strong className="text-white">{matches.length}</strong></span>
            </div>
            <button
              onClick={() => {
                navigator.clipboard.writeText(matches.map((m) => m.text).join('\n'));
                setIsCopied(true);
                setTimeout(() => setIsCopied(false), 2000);
              }}
              disabled={matches.length === 0}
              className="flex items-center gap-1 text-[11px] text-slate-300 hover:text-white px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 disabled:opacity-40 transition-colors"
            >
              {isCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{isCopied ? 'Copied' : 'Copy All'}</span>
            </button>
          </div>

          <div className="h-[218px] p-3 rounded-xl bg-black/60 border border-white/10 overflow-y-auto space-y-2">
            {matches.length === 0 ? (
              <div className="h-full flex items-center justify-center text-xs font-mono text-slate-500">
                No matches found.
              </div>
            ) : (
              matches.map((m, idx) => (
                <div
                  key={idx}
                  className="p-2 rounded-lg bg-purple-950/40 border border-purple-500/20 flex items-center justify-between text-xs font-mono"
                >
                  <span className="text-purple-300 font-medium truncate max-w-[220px]">{m.text}</span>
                  <span className="text-[10px] text-slate-500">Index {m.index}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
