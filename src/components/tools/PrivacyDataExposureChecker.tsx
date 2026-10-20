"use client";

import React, { useState, useEffect } from 'react';
import { ShieldAlert, ShieldCheck, AlertOctagon, AlertTriangle, Info, Copy, Check, RefreshCw, Lock, Sparkles, Wrench } from 'lucide-react';

interface ExposureFinding {
  id: string;
  name: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  snippet: string;
  reason: string;
  remediation: string;
}

const SAMPLE_EXPOSURE_INPUT = `POST /api/v1/checkout HTTP/1.1
Host: api.internal.corp
X-Powered-By: Express/4.19.2
Server: Apache/2.4.52 (Ubuntu)
Authorization: Bearer sk-proj-982173abcdef1234567890abcdef1234567890

{
  "client_ip": "10.14.8.102",
  "database_sync": "postgres://pg_admin:SuperSecretPass2026@db-cluster.internal:5432/production_vault",
  "stripe_secret": "${'sk'}_${'live'}_51MzDemoProductionExposedKey987654321",
  "customer": {
    "name": "Evelyn Vance",
    "email": "evelyn@acme-enterprises.com",
    "ssn": "481-22-9841",
    "card_number": "4111 2222 3333 4444"
  },
  "stack_trace": "Error at /var/www/internal-app/src/handlers/checkout.ts:48:12"
}`;

export function PrivacyDataExposureChecker() {
  const [inputText, setInputText] = useState(SAMPLE_EXPOSURE_INPUT);
  const [findings, setFindings] = useState<ExposureFinding[]>([]);
  const [filter, setFilter] = useState<'all' | 'critical' | 'high'>('all');
  const [copied, setCopied] = useState(false);

  const scanForExposures = (text: string) => {
    const list: ExposureFinding[] = [];

    // 1. Stripe Live Secret Keys (Critical)
    const stripeMatch = text.match(/sk_live_[0-9a-zA-Z]{24,}/g);
    if (stripeMatch) {
      stripeMatch.forEach((snippet) => {
        list.push({
          id: `stripe-${snippet}`,
          name: 'Stripe Live Secret Key Exposed',
          severity: 'critical',
          snippet,
          reason: 'Live production secret key gives unauthorized parties direct access to charge customer cards and refund payments.',
          remediation: 'Immediately roll and invalidate this key in the Stripe Dashboard. Store keys solely in secure environment managers like Vercel or AWS KMS.',
        });
      });
    }

    // 2. Database connection URI with password (Critical)
    const dbMatch = text.match(/(?:postgres|postgresql|mongodb|mysql):\/\/[^\s:]+:([^\s@]+)@[^\s]+/gi);
    if (dbMatch) {
      dbMatch.forEach((snippet) => {
        list.push({
          id: `db-${snippet.substring(0, 20)}`,
          name: 'Database Connection String with Plaintext Password',
          severity: 'critical',
          snippet,
          reason: 'Contains database credentials that could allow complete takeover, exfiltration, or deletion of customer records.',
          remediation: 'Change database user password immediately. Inject DATABASE_URL at runtime using secret managers without logging or printing to client payloads.',
        });
      });
    }

    // 3. OpenAI or LLM API Secret (Critical)
    const openaiMatch = text.match(/sk-proj-[0-9a-zA-Z_-]{20,}|sk-[0-9a-zA-Z]{32,}/g);
    if (openaiMatch) {
      openaiMatch.forEach((snippet) => {
        list.push({
          id: `openai-${snippet.substring(0, 15)}`,
          name: 'OpenAI / LLM API Key Exposed',
          severity: 'critical',
          snippet,
          reason: 'Compromised OpenAI tokens can be drained by bots generating thousands of dollars in unauthorized inference expenses.',
          remediation: 'Revoke the API key in OpenAI settings. Use serverless API proxy routes with rate-limiting instead of exposing keys in payloads.',
        });
      });
    }

    // 4. SSN / National Identity (High)
    const ssnMatch = text.match(/\b\d{3}-\d{2}-\d{4}\b/g);
    if (ssnMatch) {
      ssnMatch.forEach((snippet) => {
        list.push({
          id: `ssn-${snippet}`,
          name: 'Social Security Number (SSN) Exposure',
          severity: 'high',
          snippet,
          reason: 'Transmitting unencrypted SSNs violates GDPR, HIPAA, and CCPA compliance regulations.',
          remediation: 'Mask SSNs to only the last 4 digits (e.g. ***-**-1234) before persisting or displaying in logs/APIs.',
        });
      });
    }

    // 5. Credit Card PAN (High)
    const cardMatch = text.match(/\b(?:\d{4}[-\s]?){3}\d{4}\b/g);
    if (cardMatch) {
      cardMatch.forEach((snippet) => {
        list.push({
          id: `card-${snippet}`,
          name: 'Credit Card Primary Account Number (PAN)',
          severity: 'high',
          snippet,
          reason: 'Breaches PCI-DSS regulations. Raw payment cards should never touch your application servers or database tables.',
          remediation: 'Tokenize payment methods using Stripe Elements or Apple Pay SDKs so only non-sensitive tokens (tok_xxx) are stored.',
        });
      });
    }

    // 6. Internal Private IP / Domain Suffixes (Medium)
    const internalMatch = text.match(/\b(?:10\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|172\.(?:1[6-9]|2\d|3[0-1])\.\d{1,3}\.\d{1,3})\b|\b[a-zA-Z0-9-]+\.(?:internal|local|corp)\b/gi);
    if (internalMatch) {
      internalMatch.forEach((snippet) => {
        list.push({
          id: `internal-${snippet}`,
          name: 'Internal Network Topology & IP Disclosure',
          severity: 'medium',
          snippet,
          reason: 'Reveals internal VPC IP ranges, server topology, and internal hostnames, helping attackers map your infrastructure.',
          remediation: 'Sanitize server logs and API responses to omit internal routing IP addresses and internal DNS hostnames.',
        });
      });
    }

    // 7. Technology stack & server version disclosure (Low)
    const headerMatch = text.match(/(?:X-Powered-By|Server):\s*([^\r\n]+)/gi);
    if (headerMatch) {
      headerMatch.forEach((snippet) => {
        list.push({
          id: `header-${snippet}`,
          name: 'Server Technology & Framework Version Fingerprinting',
          severity: 'low',
          snippet,
          reason: 'Revealing exact versions of Express, Apache, or NGINX enables attackers to target known CVE vulnerabilities for that release.',
          remediation: 'Disable fingerprint headers (e.g. app.disable("x-powered-by") in Express or server_tokens off in Nginx).',
        });
      });
    }

    setFindings(list);
  };

  useEffect(() => {
    scanForExposures(inputText);
  }, [inputText]);

  // Scoring logic (100 - penalties)
  const criticalCount = findings.filter((f) => f.severity === 'critical').length;
  const highCount = findings.filter((f) => f.severity === 'high').length;
  const mediumCount = findings.filter((f) => f.severity === 'medium').length;

  let privacyScore = 100 - (criticalCount * 30 + highCount * 15 + mediumCount * 5);
  privacyScore = Math.max(0, Math.min(100, privacyScore));

  const filteredFindings = findings.filter((f) => {
    if (filter === 'critical') return f.severity === 'critical';
    if (filter === 'high') return f.severity === 'critical' || f.severity === 'high';
    return true;
  });

  const handleCopyReport = () => {
    const report = `🛡️ Privacy & Data Exposure Audit Report (via NexKit.dev)
• Security Score: ${privacyScore}/100 (${privacyScore < 50 ? 'CRITICAL RISK' : privacyScore < 80 ? 'MODERATE RISK' : 'HEALTHY'})
• Total Vulnerabilities: ${findings.length} (Critical: ${criticalCount}, High: ${highCount}, Medium: ${mediumCount})

Exposed Findings Breakdown:
${findings
  .map(
    (f, idx) =>
      `${idx + 1}. [${f.severity.toUpperCase()}] ${f.name}
   - Exposure Snippet: ${f.snippet}
   - Threat Reason: ${f.reason}
   - Actionable Remediation: ${f.remediation}`
  )
  .join('\n\n')}`;

    navigator.clipboard.writeText(report);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-rose-400" />
          <span className="font-semibold text-slate-200">Client-Side Privacy & Secret Exposure Scanner</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setInputText(SAMPLE_EXPOSURE_INPUT)}
            className="flex items-center gap-1 px-2.5 py-1 text-slate-400 hover:text-cyan-300 bg-slate-800/80 rounded transition-colors"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Reset Demo Dump</span>
          </button>
          <button
            onClick={handleCopyReport}
            className="flex items-center gap-1 px-3 py-1 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 transition-all font-sans font-medium"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Export Exposure Audit'}</span>
          </button>
        </div>
      </div>

      {/* Security Score Header Card */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <div
          className={`p-4 rounded-xl border flex items-center justify-between sm:col-span-2 ${
            privacyScore < 50
              ? 'bg-rose-950/20 border-rose-800/40 text-rose-300'
              : privacyScore < 80
              ? 'bg-amber-950/20 border-amber-800/40 text-amber-300'
              : 'bg-emerald-950/20 border-emerald-800/40 text-emerald-300'
          }`}
        >
          <div className="flex items-center gap-3">
            {privacyScore < 50 ? (
              <AlertOctagon className="w-8 h-8 text-rose-400 shrink-0" />
            ) : (
              <ShieldCheck className="w-8 h-8 text-emerald-400 shrink-0" />
            )}
            <div>
              <span className="text-[10px] font-mono uppercase text-slate-400 block">Security Health Rating</span>
              <span className="text-xl font-black">
                {privacyScore < 50 ? 'CRITICAL RISK' : privacyScore < 80 ? 'MODERATE WARNING' : 'CLEAN'}
              </span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-3xl font-black">{privacyScore}</span>
            <span className="text-xs opacity-60">/100</span>
          </div>
        </div>

        <div className="p-4 rounded-xl border border-white/10 bg-[#090b12] text-xs font-mono">
          <span className="text-[10px] text-slate-400 block uppercase">Critical Exposures</span>
          <span className="text-xl font-bold text-rose-400 mt-1 block">{criticalCount}</span>
          <span className="text-[10px] text-slate-500">Immediate breach vector</span>
        </div>

        <div className="p-4 rounded-xl border border-white/10 bg-[#090b12] text-xs font-mono">
          <span className="text-[10px] text-slate-400 block uppercase">PII & Internal Leaks</span>
          <span className="text-xl font-bold text-amber-400 mt-1 block">{highCount + mediumCount}</span>
          <span className="text-[10px] text-slate-500">Compliance & topology risk</span>
        </div>
      </div>

      {/* Input Editor */}
      <div className="flex flex-col rounded-xl overflow-hidden border border-white/10 bg-[#090b12]">
        <div className="px-4 py-2 bg-slate-900/80 border-b border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
          <span>Target Text / Log Dump / Config Payload (Scanned 100% in browser)</span>
          <span>{findings.length} findings detected</span>
        </div>
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          className="w-full h-48 p-4 font-mono text-xs bg-transparent text-slate-200 resize-none focus:outline-none focus:ring-0 leading-relaxed"
          placeholder="Paste configuration files, network request dumps, or API responses..."
          spellCheck={false}
        />
      </div>

      {/* Findings with Root Cause & Actionable Remediation */}
      <div className="rounded-xl border border-white/10 bg-[#090b12] overflow-hidden">
        <div className="px-4 py-3 bg-slate-900/80 border-b border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
          <span>Identified Exposure Findings ({filteredFindings.length})</span>
          <div className="flex items-center gap-1 bg-black/40 p-1 rounded-lg border border-white/10">
            <button
              onClick={() => setFilter('all')}
              className={`px-2 py-0.5 rounded text-[10px] ${filter === 'all' ? 'bg-slate-800 text-white' : 'text-slate-400'}`}
            >
              All ({findings.length})
            </button>
            <button
              onClick={() => setFilter('critical')}
              className={`px-2 py-0.5 rounded text-[10px] ${filter === 'critical' ? 'bg-rose-900 text-rose-200' : 'text-rose-400'}`}
            >
              Critical ({criticalCount})
            </button>
          </div>
        </div>

        <div className="p-4 space-y-3 max-h-96 overflow-y-auto">
          {filteredFindings.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-500 font-mono">
              No sensitive findings detected in the current input.
            </div>
          ) : (
            filteredFindings.map((finding) => (
              <div
                key={finding.id}
                className={`p-4 rounded-xl border text-xs font-mono space-y-2.5 ${
                  finding.severity === 'critical'
                    ? 'bg-rose-950/20 border-rose-800/40 text-rose-300'
                    : finding.severity === 'high'
                    ? 'bg-amber-950/20 border-amber-800/40 text-amber-300'
                    : 'bg-indigo-950/20 border-indigo-800/40 text-indigo-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <AlertOctagon className="w-4 h-4 shrink-0" />
                    <span className="font-bold text-white text-xs">{finding.name}</span>
                  </div>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded uppercase font-semibold ${
                      finding.severity === 'critical'
                        ? 'bg-rose-900 text-rose-100'
                        : finding.severity === 'high'
                        ? 'bg-amber-900 text-amber-100'
                        : 'bg-indigo-900 text-indigo-100'
                    }`}
                  >
                    {finding.severity}
                  </span>
                </div>

                <div className="p-2 rounded bg-black/40 border border-white/5 text-[11px] text-cyan-300 truncate">
                  <code>{finding.snippet}</code>
                </div>

                <div className="space-y-1 pt-1 font-sans text-[11px]">
                  <div className="flex items-start gap-1.5 opacity-90">
                    <span className="font-semibold text-white/90 shrink-0">Threat:</span>
                    <span>{finding.reason}</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-emerald-300">
                    <Wrench className="w-3.5 h-3.5 shrink-0 mt-0.5 text-emerald-400" />
                    <span><strong className="text-emerald-200">Fix:</strong> {finding.remediation}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
