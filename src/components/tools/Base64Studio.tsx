"use client";

import React, { useState } from 'react';
import { Copy, Check, RotateCcw, ArrowRightLeft, ShieldCheck } from 'lucide-react';

export function Base64Studio() {
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [input, setInput] = useState('Hello NexKit! Secure developer workstation.');
  const [output, setOutput] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  React.useEffect(() => {
    try {
      setError(null);
      if (!input) {
        setOutput('');
        return;
      }
      if (mode === 'encode') {
        setOutput(btoa(unescape(encodeURIComponent(input))));
      } else {
        setOutput(decodeURIComponent(escape(atob(input))));
      }
    } catch (err: any) {
      setError(mode === 'decode' ? 'Invalid Base64 string for decoding.' : 'Encoding error.');
      setOutput('');
    }
  }, [input, mode]);

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Privacy Banner */}
      <div className="flex items-center justify-between p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/30 text-xs font-mono text-cyan-300">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-cyan-400" />
          <span>100% Processed locally in your browser. Zero server transmission.</span>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-900/50 text-cyan-200">Private</span>
      </div>

      {/* Mode Controls */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-black/40 border border-white/10">
          <button
            onClick={() => setMode('encode')}
            className={`px-4 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
              mode === 'encode' ? 'bg-cyan-500 text-black shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Encode to Base64
          </button>
          <button
            onClick={() => setMode('decode')}
            className={`px-4 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
              mode === 'decode' ? 'bg-cyan-500 text-black shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Decode from Base64
          </button>
        </div>

        <button
          onClick={() => {
            setInput(output);
            setMode(mode === 'encode' ? 'decode' : 'encode');
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 text-xs font-mono text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
        >
          <ArrowRightLeft className="w-3.5 h-3.5" />
          <span>Swap</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Input */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Input ({mode === 'encode' ? 'Plain Text' : 'Base64'})</span>
            <button
              onClick={() => setInput('')}
              className="hover:text-white transition-colors"
            >
              Clear
            </button>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={10}
            className="w-full p-3 rounded-xl bg-black/50 border border-white/10 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-400/80 resize-none"
            placeholder={mode === 'encode' ? 'Enter text to encode...' : 'Paste Base64 to decode...'}
          />
        </div>

        {/* Output */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Result ({mode === 'encode' ? 'Base64 Output' : 'Decoded Text'})</span>
            <button
              onClick={handleCopy}
              disabled={!output}
              className="flex items-center gap-1 px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-white disabled:opacity-40 transition-colors"
            >
              {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{isCopied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <div className="relative">
            <textarea
              readOnly
              value={output}
              rows={10}
              className="w-full p-3 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-cyan-300 focus:outline-none resize-none"
              placeholder="Output will appear here..."
            />
            {error && (
              <div className="absolute inset-0 bg-black/80 backdrop-blur-sm rounded-xl flex items-center justify-center p-4 text-center">
                <span className="text-xs font-mono text-rose-400">{error}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
