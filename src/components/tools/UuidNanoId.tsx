"use client";

import React, { useState, useEffect } from 'react';
import { Copy, Check, RefreshCw, Hash } from 'lucide-react';

type IdAlgorithm = 'uuid' | 'nanoid' | 'ulid' | 'slug';

function createBatch(type: IdAlgorithm, batchSize: number): string[] {
  const list: string[] = [];
  for (let i = 0; i < batchSize; i++) {
    if (type === 'uuid') {
      list.push(
        'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
          const r = (Math.random() * 16) | 0;
          const v = c === 'x' ? r : (r & 0x3) | 0x8;
          return v.toString(16);
        })
      );
    } else if (type === 'nanoid') {
      const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz-';
      let str = '';
      for (let j = 0; j < 21; j++) {
        str += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      list.push(str);
    } else if (type === 'ulid') {
      const time = Date.now().toString(32).toUpperCase().padStart(10, '0');
      const rand = Array.from({ length: 16 }, () =>
        '0123456789ABCDEFGHJKMNPQRSTVWXYZ'[Math.floor(Math.random() * 32)]
      ).join('');
      list.push(time + rand);
    } else {
      list.push('nx_' + Math.random().toString(36).substring(2, 10));
    }
  }
  return list;
}

export function UuidNanoId() {
  const [idType, setIdType] = useState<IdAlgorithm>('uuid');
  const [count, setCount] = useState(5);
  const [outputFormat, setOutputFormat] = useState<'lines' | 'json'>('lines');
  const [generated, setGenerated] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setGenerated(createBatch('uuid', 5));
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const generateIds = () => {
    setGenerated(createBatch(idType, count));
  };

  const getOutputText = () => {
    return outputFormat === 'json' ? JSON.stringify(generated, null, 2) : generated.join('\n');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getOutputText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-mono">Algorithm:</span>
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-white/5">
            {(['uuid', 'nanoid', 'ulid', 'slug'] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => {
                  setIdType(type);
                  setGenerated(createBatch(type, count));
                }}
                className={`px-3 py-1 rounded text-xs font-mono uppercase transition-all cursor-pointer ${
                  idType === type
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono text-slate-300">
          <label className="flex items-center gap-2">
            <span>Quantity: {count}</span>
            <input
              type="range"
              min="1"
              max="25"
              value={count}
              onChange={(e) => {
                const nextCount = Number(e.target.value);
                setCount(nextCount);
                setGenerated(createBatch(idType, nextCount));
              }}
              className="accent-cyan-400 w-20 h-1 bg-slate-800 rounded"
            />
          </label>

          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded border border-white/5">
            <button
              type="button"
              onClick={() => setOutputFormat('lines')}
              className={`px-2 py-0.5 rounded text-[11px] cursor-pointer ${outputFormat === 'lines' ? 'bg-slate-800 text-white' : 'text-slate-500'}`}
            >
              List
            </button>
            <button
              type="button"
              onClick={() => setOutputFormat('json')}
              className={`px-2 py-0.5 rounded text-[11px] cursor-pointer ${outputFormat === 'json' ? 'bg-slate-800 text-white' : 'text-slate-500'}`}
            >
              JSON
            </button>
          </div>

          <button
            type="button"
            aria-label="Regenerate identifiers"
            onClick={generateIds}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="rounded-xl overflow-hidden border border-white/10 bg-[#090b12]">
        <div className="px-4 py-2.5 bg-slate-900/80 border-b border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
          <span className="flex items-center gap-1.5">
            <Hash className="w-3.5 h-3.5 text-cyan-400" />
            Generated {generated.length} Identifiers
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-medium transition-all cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied All' : 'Copy All'}</span>
          </button>
        </div>

        <div className="p-4 font-mono text-xs text-cyan-200 h-64 overflow-auto leading-relaxed">
          <pre>{getOutputText()}</pre>
        </div>
      </div>
    </div>
  );
}
