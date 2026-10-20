"use client";

import React, { useState } from 'react';
import { ShieldCheck, Copy, Check, Eye, EyeOff, RefreshCw, AlertTriangle, Lock } from 'lucide-react';

const SAMPLE_PII_TEXT = `Hello Support Team,

Please investigate an issue for our client Johnathan Vance (email: j.vance@acme-corp.com, phone: +1 (555) 439-8291).
He was attempting to make an invoice payment using Visa card 4532-0159-2831-9920 from internal server IP 192.168.4.105.
His user SSN on file ends in 921-44-8192.

The transaction failed with API error using bearer token:
Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.doNotShareSecretKey123

Please do not share this raw dump externally.`;

export function PiiRedactor() {
  const [inputText, setInputText] = useState(SAMPLE_PII_TEXT);
  const [redactionStyle, setRedactionStyle] = useState<'token' | 'blackout' | 'generic'>('token');
  const [isDeRedacted, setIsDeRedacted] = useState(false);
  const [copied, setCopied] = useState(false);

  // Redaction logic and mappings
  const emailMap = new Map<string, string>();
  const phoneMap = new Map<string, string>();
  const cardMap = new Map<string, string>();
  const ipMap = new Map<string, string>();
  const ssnMap = new Map<string, string>();
  const secretMap = new Map<string, string>();

  let emailCount = 0;
  let phoneCount = 0;
  let cardCount = 0;
  let ipCount = 0;
  let ssnCount = 0;
  let secretCount = 0;

  let redactedText = inputText;

  const getReplacement = (type: string, id: number, rawVal: string) => {
    if (redactionStyle === 'blackout') return '████████';
    if (redactionStyle === 'generic') return `[REDACTED_${type.toUpperCase()}]`;
    return `[${type.toUpperCase()}_${id}]`;
  };

  // 1. Credit Card (13 to 19 digits with spaces/hyphens)
  redactedText = redactedText.replace(/\b(?:\d{4}[-\s]?){3}\d{1,4}\b/g, (match) => {
    if (!cardMap.has(match)) {
      cardCount++;
      cardMap.set(match, getReplacement('card', cardCount, match));
    }
    return cardMap.get(match)!;
  });

  // 2. Emails
  redactedText = redactedText.replace(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,7}\b/g, (match) => {
    if (!emailMap.has(match)) {
      emailCount++;
      emailMap.set(match, getReplacement('email', emailCount, match));
    }
    return emailMap.get(match)!;
  });

  // 3. Phone Numbers
  redactedText = redactedText.replace(/(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}\b/g, (match) => {
    if (!phoneMap.has(match)) {
      phoneCount++;
      phoneMap.set(match, getReplacement('phone', phoneCount, match));
    }
    return phoneMap.get(match)!;
  });

  // 4. SSN / National IDs (xxx-xx-xxxx)
  redactedText = redactedText.replace(/\b\d{3}-\d{2}-\d{4}\b/g, (match) => {
    if (!ssnMap.has(match)) {
      ssnCount++;
      ssnMap.set(match, getReplacement('ssn', ssnCount, match));
    }
    return ssnMap.get(match)!;
  });

  // 5. IP Addresses
  redactedText = redactedText.replace(/\b(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\b/g, (match) => {
    if (!ipMap.has(match)) {
      ipCount++;
      ipMap.set(match, getReplacement('ip', ipCount, match));
    }
    return ipMap.get(match)!;
  });

  // 6. Bearer / Secrets
  redactedText = redactedText.replace(/(?:Bearer\s+[A-Za-z0-9-_=]+\.[A-Za-z0-9-_=]+\.?[A-Za-z0-9-_.+/=]*|sk_live_[0-9a-zA-Z]{24,})/g, (match) => {
    if (!secretMap.has(match)) {
      secretCount++;
      secretMap.set(match, getReplacement('secret', secretCount, match));
    }
    return secretMap.get(match)!;
  });

  const totalRedactions = emailCount + phoneCount + cardCount + ipCount + ssnCount + secretCount;

  const displayText = isDeRedacted ? inputText : redactedText;

  const handleCopy = () => {
    navigator.clipboard.writeText(displayText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-emerald-400">
          <ShieldCheck className="w-4 h-4" />
          <span className="font-semibold">Local PII Redaction Engine — 100% Client-Side Sanitization</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-slate-400 font-mono">Mask Style:</span>
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-white/5">
            {(['token', 'blackout', 'generic'] as const).map((style) => (
              <button
                key={style}
                onClick={() => setRedactionStyle(style)}
                className={`px-2.5 py-0.5 rounded text-[11px] font-mono capitalize transition-all ${
                  redactionStyle === style
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {style}
              </button>
            ))}
          </div>

          <button
            onClick={() => setInputText(SAMPLE_PII_TEXT)}
            className="flex items-center gap-1 px-2.5 py-1 text-slate-400 hover:text-emerald-300 bg-slate-800/80 rounded transition-colors ml-2"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Reset Demo</span>
          </button>
        </div>
      </div>

      {/* Stats Breakdown Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 text-center text-xs font-mono">
        <div className="p-2.5 rounded-lg bg-slate-950/80 border border-white/5">
          <span className="text-slate-500 block text-[10px]">TOTAL PII</span>
          <span className="text-white font-bold text-sm">{totalRedactions}</span>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-950/80 border border-white/5">
          <span className="text-slate-500 block text-[10px]">EMAILS</span>
          <span className="text-cyan-400 font-bold text-sm">{emailCount}</span>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-950/80 border border-white/5">
          <span className="text-slate-500 block text-[10px]">PHONES</span>
          <span className="text-indigo-400 font-bold text-sm">{phoneCount}</span>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-950/80 border border-white/5">
          <span className="text-slate-500 block text-[10px]">CARDS</span>
          <span className="text-rose-400 font-bold text-sm">{cardCount}</span>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-950/80 border border-white/5">
          <span className="text-slate-500 block text-[10px]">IPS & SSN</span>
          <span className="text-amber-400 font-bold text-sm">{ipCount + ssnCount}</span>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-950/80 border border-white/5">
          <span className="text-slate-500 block text-[10px]">TOKENS</span>
          <span className="text-emerald-400 font-bold text-sm">{secretCount}</span>
        </div>
      </div>

      {/* Editor Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left: Input Text */}
        <div className="flex flex-col rounded-xl overflow-hidden border border-white/10 bg-[#090b12]">
          <div className="px-4 py-2 bg-slate-900/80 border-b border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Raw Sensitive Text (Customer Data / Logs)</span>
            <span className="text-rose-400 flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" /> Unsafe for LLMs
            </span>
          </div>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="w-full h-80 p-4 font-mono text-xs bg-transparent text-slate-200 resize-none focus:outline-none focus:ring-0 leading-relaxed"
            placeholder="Paste text containing emails, cards, phone numbers or secrets..."
            spellCheck={false}
          />
        </div>

        {/* Right: Redacted Text */}
        <div className="flex flex-col rounded-xl overflow-hidden border border-white/10 bg-[#090b12]">
          <div className="px-4 py-2 bg-slate-900/80 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                <Lock className="w-3.5 h-3.5" /> Redacted Safe Output
              </span>
              <button
                onClick={() => setIsDeRedacted(!isDeRedacted)}
                className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-white px-2 py-0.5 rounded bg-slate-800/80 ml-2"
              >
                {isDeRedacted ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                <span>{isDeRedacted ? 'Hide Original' : 'Peek Original'}</span>
              </button>
            </div>

            <button
              onClick={handleCopy}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-medium transition-all"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied Safe Text' : 'Copy Sanitized'}</span>
            </button>
          </div>

          <div className="relative w-full h-80 p-4 font-mono text-xs bg-[#090b12] text-emerald-200 overflow-auto leading-relaxed">
            <pre className="whitespace-pre-wrap">{displayText}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
