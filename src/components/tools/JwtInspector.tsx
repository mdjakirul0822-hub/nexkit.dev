"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { ShieldCheck, Copy, Check, Clock, AlertTriangle } from 'lucide-react';

const SAMPLE_JWT = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c3JfMTI4OTI4MSIsIm5hbWUiOiJBbGV4IFZlcmNlbCIsImVtYWlsIjoiYWxleEBuZXhraXQuZGV2Iiwicm9sZSI6ImFkbWluIiwicGxhbiI6InBybyIsImlhdCI6MTc2MDk1MjAwMCwiZXhwIjoxNzYxNTU2ODAwfQ.sJ_6G7Q179mZ7xY8w82XlQn007_demo_signature`;

export function JwtInspector() {
  const [tokenInput, setTokenInput] = useState(SAMPLE_JWT);
  const [copied, setCopied] = useState(false);
  const [referenceNowMs, setReferenceNowMs] = useState(1795651200000);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setReferenceNowMs(Date.now());
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const { header, payload, error, expirationStatus } = useMemo(() => {
    try {
      const clean = tokenInput.trim();
      const parts = clean.split('.');
      if (parts.length !== 3) {
        throw new Error('Invalid JWT format. Must contain exactly 3 dot-separated segments.');
      }

      const decodeBase64Url = (str: string): Record<string, unknown> => {
        let base64 = str.replace(/-/g, '+').replace(/_/g, '/');
        while (base64.length % 4) {
          base64 += '=';
        }
        return JSON.parse(decodeURIComponent(escape(atob(base64)))) as Record<string, unknown>;
      };

      const parsedHeader = decodeBase64Url(parts[0]);
      const parsedPayload = decodeBase64Url(parts[1]);

      let expStatus: {
        isExpired: boolean;
        timeLeft: string;
        expDate: string;
        iatDate: string;
      } | null = null;

      if (typeof parsedPayload.exp === 'number') {
        const expMs = parsedPayload.exp * 1000;
        const diffMs = expMs - referenceNowMs;
        const isExpired = diffMs <= 0;

        let timeLeft = '';
        if (isExpired) {
          const absDiff = Math.abs(diffMs);
          const hours = Math.floor(absDiff / (1000 * 60 * 60));
          const days = Math.floor(hours / 24);
          timeLeft = days > 0 ? `Expired ${days} days ago` : `Expired ${hours} hours ago`;
        } else {
          const hours = Math.floor(diffMs / (1000 * 60 * 60));
          const days = Math.floor(hours / 24);
          const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
          timeLeft = days > 0 ? `${days}d ${hours % 24}h remaining` : `${hours}h ${minutes}m remaining`;
        }

        expStatus = {
          isExpired,
          timeLeft,
          expDate: new Date(expMs).toLocaleString(),
          iatDate:
            typeof parsedPayload.iat === 'number'
              ? new Date(parsedPayload.iat * 1000).toLocaleString()
              : 'N/A',
        };
      }

      return {
        header: parsedHeader,
        payload: parsedPayload,
        error: null as string | null,
        expirationStatus: expStatus,
      };
    } catch (err: unknown) {
      return {
        header: null,
        payload: null,
        error: err instanceof Error ? err.message : 'Malformed token',
        expirationStatus: null,
      };
    }
  }, [tokenInput, referenceNowMs]);

  const handleCopyPayload = () => {
    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Privacy guarantee banner */}
      <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-white/5 text-xs">
        <div className="flex items-center gap-2 text-emerald-400">
          <ShieldCheck className="w-4 h-4" />
          <span className="font-medium">100% Client-Side Decoded — Never leaves your browser tab</span>
        </div>
        <button
          onClick={() => setTokenInput(SAMPLE_JWT)}
          className="text-slate-400 hover:text-cyan-300 font-mono text-[11px]"
        >
          Load Demo Token
        </button>
      </div>

      {/* Input */}
      <div className="rounded-xl overflow-hidden border border-white/10 bg-[#090b12]">
        <div className="px-4 py-2 bg-slate-900/80 border-b border-white/5 flex items-center justify-between text-xs text-slate-400 font-mono">
          <span>Encoded Token</span>
          {error && <span className="text-rose-400 font-sans">{error}</span>}
        </div>
        <textarea
          value={tokenInput}
          onChange={(e) => setTokenInput(e.target.value)}
          className="w-full h-24 p-3 font-mono text-xs bg-transparent text-slate-300 resize-none focus:outline-none focus:ring-0 leading-relaxed"
          placeholder="Paste your JWT token here (Bearer eyJhbGci...)"
          spellCheck={false}
        />
      </div>

      {/* Expiration Status Pill */}
      {expirationStatus && (
        <div
          className={`p-3 rounded-xl border flex items-center justify-between text-xs font-mono ${
            expirationStatus.isExpired
              ? 'bg-rose-950/20 border-rose-800/40 text-rose-300'
              : 'bg-emerald-950/20 border-emerald-800/40 text-emerald-300'
          }`}
        >
          <div className="flex items-center gap-2">
            {expirationStatus.isExpired ? (
              <AlertTriangle className="w-4 h-4 text-rose-400" />
            ) : (
              <Clock className="w-4 h-4 text-emerald-400" />
            )}
            <span className="font-semibold">{expirationStatus.timeLeft}</span>
          </div>
          <div className="flex items-center gap-4 text-[11px] text-slate-400">
            <span>Issued: {expirationStatus.iatDate}</span>
            <span>Expires: {expirationStatus.expDate}</span>
          </div>
        </div>
      )}

      {/* Split decoded view */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Header */}
        <div className="rounded-xl overflow-hidden border border-white/10 bg-[#090b12]">
          <div className="px-4 py-2 bg-slate-900/80 border-b border-white/5 text-xs font-mono text-rose-400 flex items-center justify-between">
            <span>Header (Algorithm & Type)</span>
            <span className="text-slate-500 text-[10px]">JOSE</span>
          </div>
          <div className="p-4 font-mono text-xs text-rose-300 h-64 overflow-auto">
            <pre>{header ? JSON.stringify(header, null, 2) : '// No valid header decoded'}</pre>
          </div>
        </div>

        {/* Payload */}
        <div className="rounded-xl overflow-hidden border border-white/10 bg-[#090b12]">
          <div className="px-4 py-2 bg-slate-900/80 border-b border-white/5 text-xs font-mono text-indigo-400 flex items-center justify-between">
            <span>Payload (Claims & Data)</span>
            {payload && (
              <button
                onClick={handleCopyPayload}
                className="flex items-center gap-1 text-[11px] text-indigo-300 hover:text-white"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied' : 'Copy Claims'}</span>
              </button>
            )}
          </div>
          <div className="p-4 font-mono text-xs text-indigo-300 h-64 overflow-auto">
            <pre>{payload ? JSON.stringify(payload, null, 2) : '// No valid payload decoded'}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
