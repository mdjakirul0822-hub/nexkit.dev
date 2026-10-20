"use client";

import React, { useState, useEffect } from 'react';
import { AlertTriangle, CheckCircle2, AlertOctagon, Info, Copy, Check, RefreshCw, GitCompare } from 'lucide-react';

const SAMPLE_OLD_SCHEMA = `{
  "id": 10482,
  "username": "alex_vercel",
  "email": "alex@example.com",
  "status": "active",
  "credits": 450,
  "settings": {
    "darkMode": true,
    "emailNotifications": true
  },
  "tags": ["beta", "pro"]
}`;

const SAMPLE_NEW_SCHEMA = `{
  "user_id": "usr_10482",
  "email": "alex@example.com",
  "status": {
    "code": 200,
    "label": "active"
  },
  "credits": 450,
  "settings": {
    "darkMode": true,
    "emailNotifications": true,
    "twoFactor": false
  },
  "tags": ["beta", "pro"],
  "api_version_required": 2
}`;

interface DiffIssue {
  type: 'breaking' | 'warning' | 'safe';
  path: string;
  message: string;
  detail: string;
}

export function ApiBreakingChecker() {
  const [oldInput, setOldInput] = useState(SAMPLE_OLD_SCHEMA);
  const [newInput, setNewInput] = useState(SAMPLE_NEW_SCHEMA);
  const [issues, setIssues] = useState<DiffIssue[]>([]);
  const [filter, setFilter] = useState<'all' | 'breaking' | 'safe'>('all');
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const compareSchemas = (oldStr: string, newStr: string) => {
    try {
      setError(null);
      const oldObj = JSON.parse(oldStr);
      const newObj = JSON.parse(newStr);
      const diffList: DiffIssue[] = [];

      const walk = (oldVal: any, newVal: any, path: string) => {
        // 1. If old is an object and new is not
        if (typeof oldVal !== typeof newVal) {
          diffList.push({
            type: 'breaking',
            path: path || 'root',
            message: 'Type Changed',
            detail: `Changed from "${typeof oldVal}" to "${typeof newVal}". Existing clients will crash when parsing.`,
          });
          return;
        }

        // 2. Arrays
        if (Array.isArray(oldVal) && Array.isArray(newVal)) {
          if (oldVal.length > 0 && newVal.length > 0) {
            walk(oldVal[0], newVal[0], `${path}[]`);
          }
          return;
        }

        // 3. Objects
        if (typeof oldVal === 'object' && oldVal !== null && typeof newVal === 'object' && newVal !== null) {
          const oldKeys = Object.keys(oldVal);
          const newKeys = Object.keys(newVal);

          // Check for removed fields in new (BREAKING)
          oldKeys.forEach((key) => {
            const currentPath = path ? `${path}.${key}` : key;
            if (!(key in newVal)) {
              diffList.push({
                type: 'breaking',
                path: currentPath,
                message: 'Field Removed',
                detail: `Field "${key}" was removed. Client apps expecting this key will throw undefined errors.`,
              });
            } else {
              // Both have the key -> compare recursively
              walk(oldVal[key], newVal[key], currentPath);
            }
          });

          // Check for added fields in new (SAFE or WARNING)
          newKeys.forEach((key) => {
            const currentPath = path ? `${path}.${key}` : key;
            if (!(key in oldVal)) {
              diffList.push({
                type: 'safe',
                path: currentPath,
                message: 'Additive Field Added',
                detail: `New field "${key}" added. Backwards-compatible for modern JSON clients.`,
              });
            }
          });
        }
      };

      walk(oldObj, newObj, '');
      setIssues(diffList);
    } catch (err: any) {
      setError(err.message || 'Invalid JSON syntax in one of the inputs');
      setIssues([]);
    }
  };

  useEffect(() => {
    compareSchemas(oldInput, newInput);
  }, [oldInput, newInput]);

  const breakingCount = issues.filter((i) => i.type === 'breaking').length;
  const safeCount = issues.filter((i) => i.type === 'safe').length;

  const filteredIssues = issues.filter((i) => {
    if (filter === 'breaking') return i.type === 'breaking';
    if (filter === 'safe') return i.type === 'safe';
    return true;
  });

  const handleCopyReport = () => {
    const report = `⚡ API Compatibility & Breaking Change Report (via NexKit.dev)
Status: ${breakingCount > 0 ? `🚨 CRITICAL BREAKING CHANGES (${breakingCount})` : '✅ 100% BACKWARDS COMPATIBLE'}
Total Changes: ${issues.length} (Breaking: ${breakingCount}, Safe Additions: ${safeCount})

Findings List:
${issues
  .map(
    (i) =>
      `[${i.type.toUpperCase()}] ${i.path}: ${i.message} - ${i.detail}`
  )
  .join('\n')}`;

    navigator.clipboard.writeText(report);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2">
          <GitCompare className="w-4 h-4 text-cyan-400" />
          <span className="font-semibold text-slate-200">API Contract & Breaking-Change Auditor</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setOldInput(SAMPLE_OLD_SCHEMA);
              setNewInput(SAMPLE_NEW_SCHEMA);
            }}
            className="flex items-center gap-1 px-2.5 py-1 text-slate-400 hover:text-cyan-300 bg-slate-800/80 rounded transition-colors"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Load Breaking Preset</span>
          </button>
          <button
            onClick={handleCopyReport}
            className="flex items-center gap-1 px-3 py-1 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 transition-all font-sans font-medium"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Export Compatibility Audit'}</span>
          </button>
        </div>
      </div>

      {/* Compatibility Verdict Pill Banner */}
      <div
        className={`p-4 rounded-xl border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono ${
          breakingCount > 0
            ? 'bg-rose-950/20 border-rose-800/40 text-rose-300'
            : 'bg-emerald-950/20 border-emerald-800/40 text-emerald-300'
        }`}
      >
        <div className="flex items-center gap-3">
          {breakingCount > 0 ? (
            <AlertOctagon className="w-5 h-5 text-rose-400 shrink-0" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          )}
          <div>
            <div className="font-bold text-sm">
              {breakingCount > 0
                ? `CRITICAL BREAKING CHANGES DETECTED (${breakingCount})`
                : '100% BACKWARDS COMPATIBLE'}
            </div>
            <p className="text-[11px] opacity-80 font-sans mt-0.5">
              {breakingCount > 0
                ? 'These changes will crash existing iOS, Android, or frontend client apps expecting the old contract.'
                : 'Safe to deploy without breaking legacy client integrations.'}
            </p>
          </div>
        </div>

        {/* Filter buttons */}
        <div className="flex items-center gap-1 bg-black/40 p-1 rounded-lg border border-white/10 shrink-0">
          <button
            onClick={() => setFilter('all')}
            className={`px-2.5 py-0.5 rounded text-[11px] ${filter === 'all' ? 'bg-slate-800 text-white' : 'text-slate-400'}`}
          >
            All ({issues.length})
          </button>
          <button
            onClick={() => setFilter('breaking')}
            className={`px-2.5 py-0.5 rounded text-[11px] ${filter === 'breaking' ? 'bg-rose-900 text-rose-200' : 'text-rose-400'}`}
          >
            Breaking ({breakingCount})
          </button>
          <button
            onClick={() => setFilter('safe')}
            className={`px-2.5 py-0.5 rounded text-[11px] ${filter === 'safe' ? 'bg-emerald-900 text-emerald-200' : 'text-emerald-400'}`}
          >
            Safe ({safeCount})
          </button>
        </div>
      </div>

      {/* Editor Comparison Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Old Version */}
        <div className="flex flex-col rounded-xl overflow-hidden border border-white/10 bg-[#090b12]">
          <div className="px-4 py-2 bg-slate-900/80 border-b border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Previous Version (Old API / Production)</span>
            <span className="text-slate-500 text-[10px]">Baseline</span>
          </div>
          <textarea
            value={oldInput}
            onChange={(e) => setOldInput(e.target.value)}
            className="w-full h-64 p-4 font-mono text-xs bg-transparent text-slate-200 resize-none focus:outline-none focus:ring-0 leading-relaxed"
            spellCheck={false}
          />
        </div>

        {/* New Version */}
        <div className="flex flex-col rounded-xl overflow-hidden border border-white/10 bg-[#090b12]">
          <div className="px-4 py-2 bg-slate-900/80 border-b border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Proposed Version (New API / Staging)</span>
            {error && <span className="text-rose-400 text-[11px]">{error}</span>}
          </div>
          <textarea
            value={newInput}
            onChange={(e) => setNewInput(e.target.value)}
            className="w-full h-64 p-4 font-mono text-xs bg-transparent text-slate-200 resize-none focus:outline-none focus:ring-0 leading-relaxed"
            spellCheck={false}
          />
        </div>
      </div>

      {/* Detailed Diff Findings List */}
      <div className="rounded-xl border border-white/10 bg-[#090b12] overflow-hidden">
        <div className="px-4 py-2.5 bg-slate-900/80 border-b border-white/5 text-xs font-mono text-slate-400">
          <span>Impact Breakdown ({filteredIssues.length} items)</span>
        </div>

        <div className="p-4 space-y-2.5 max-h-64 overflow-y-auto">
          {filteredIssues.length === 0 ? (
            <div className="py-6 text-center text-xs text-slate-500 font-mono">
              No changes matching current filter.
            </div>
          ) : (
            filteredIssues.map((issue, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-lg border text-xs font-mono flex items-start gap-3 ${
                  issue.type === 'breaking'
                    ? 'bg-rose-950/20 border-rose-800/40 text-rose-300'
                    : 'bg-emerald-950/20 border-emerald-800/40 text-emerald-300'
                }`}
              >
                {issue.type === 'breaking' ? (
                  <AlertOctagon className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                ) : (
                  <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold underline">{issue.path}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded uppercase font-semibold ${
                        issue.type === 'breaking'
                          ? 'bg-rose-900/60 text-rose-200'
                          : 'bg-emerald-900/60 text-emerald-200'
                      }`}
                    >
                      {issue.message}
                    </span>
                  </div>
                  <p className="text-[11px] font-sans opacity-90 leading-normal">{issue.detail}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
