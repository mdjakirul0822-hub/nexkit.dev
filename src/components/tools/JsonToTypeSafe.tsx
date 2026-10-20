"use client";

import React, { useState, useEffect } from 'react';
import { Copy, Check, Play, RefreshCw, FileCode, Shield } from 'lucide-react';

const SAMPLE_JSON = `{
  "id": "usr_99a8b7c6",
  "name": "Sarah Connor",
  "email": "sarah@cyberdyne.io",
  "role": "admin",
  "is_verified": true,
  "credits": 250,
  "settings": {
    "theme": "dark",
    "notifications": true,
    "api_version": 2
  },
  "tags": ["founder", "ai-engineer", "beta-tester"],
  "last_login": "2026-10-20T08:30:00Z"
}`;

export function JsonToTypeSafe() {
  const [jsonInput, setJsonInput] = useState(SAMPLE_JSON);
  const [rootName, setRootName] = useState('UserProfile');
  const [activeTab, setActiveTab] = useState<'typescript' | 'zod'>('typescript');
  const [tsOutput, setTsOutput] = useState('');
  const [zodOutput, setZodOutput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const convertJson = (input: string, name: string) => {
    try {
      setError(null);
      const parsed = JSON.parse(input);

      // Generate TypeScript
      const interfaces: string[] = [];
      const generateTs = (obj: any, typeName: string): string => {
        if (Array.isArray(obj)) {
          if (obj.length === 0) return 'any[]';
          const itemType = typeof obj[0] === 'object' && obj[0] !== null ? `${typeName}Item` : typeof obj[0];
          if (typeof obj[0] === 'object' && obj[0] !== null) {
            generateTs(obj[0], `${typeName}Item`);
          }
          return `${itemType}[]`;
        }
        if (typeof obj === 'object' && obj !== null) {
          const lines = Object.entries(obj).map(([key, val]) => {
            const safeKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(key) ? key : `"${key}"`;
            if (val === null) return `  ${safeKey}: string | null;`;
            if (Array.isArray(val)) {
              if (val.length === 0) return `  ${safeKey}: any[];`;
              const first = val[0];
              if (typeof first === 'object' && first !== null) {
                const nestedName = `${typeName}${capitalize(key)}Item`;
                generateTs(first, nestedName);
                return `  ${safeKey}: ${nestedName}[];`;
              }
              return `  ${safeKey}: ${typeof first}[];`;
            }
            if (typeof val === 'object') {
              const nestedName = `${typeName}${capitalize(key)}`;
              generateTs(val, nestedName);
              return `  ${safeKey}: ${nestedName};`;
            }
            return `  ${safeKey}: ${typeof val};`;
          });
          interfaces.unshift(`export interface ${typeName} {\n${lines.join('\n')}\n}`);
          return typeName;
        }
        return typeof obj;
      };

      generateTs(parsed, name);
      setTsOutput(interfaces.join('\n\n'));

      // Generate Zod Schema
      const zodSchemas: string[] = [];
      const generateZod = (obj: any, schemaName: string): string => {
        if (Array.isArray(obj)) {
          if (obj.length === 0) return 'z.array(z.any())';
          const first = obj[0];
          if (typeof first === 'object' && first !== null) {
            const nestedName = `${schemaName}ItemSchema`;
            generateZod(first, nestedName);
            return `z.array(${nestedName})`;
          }
          return `z.array(z.${typeof first}())`;
        }
        if (typeof obj === 'object' && obj !== null) {
          const lines = Object.entries(obj).map(([key, val]) => {
            const safeKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(key) ? key : `"${key}"`;
            if (val === null) return `  ${safeKey}: z.string().nullable(),`;
            if (Array.isArray(val)) {
              if (val.length === 0) return `  ${safeKey}: z.array(z.any()),`;
              const first = val[0];
              if (typeof first === 'object' && first !== null) {
                const nestedName = `${schemaName}${capitalize(key)}ItemSchema`;
                generateZod(first, nestedName);
                return `  ${safeKey}: z.array(${nestedName}),`;
              }
              return `  ${safeKey}: z.array(z.${typeof first}()),`;
            }
            if (typeof val === 'object') {
              const nestedName = `${schemaName}${capitalize(key)}Schema`;
              generateZod(val, nestedName);
              return `  ${safeKey}: ${nestedName},`;
            }
            if (typeof val === 'number') return `  ${safeKey}: z.number(),`;
            if (typeof val === 'boolean') return `  ${safeKey}: z.boolean(),`;
            return `  ${safeKey}: z.string(),`;
          });

          zodSchemas.unshift(`export const ${schemaName} = z.object({\n${lines.join('\n')}\n});`);
          return schemaName;
        }
        return `z.${typeof obj}()`;
      };

      generateZod(parsed, `${name}Schema`);
      const finalZod = `import { z } from "zod";\n\n` + 
        zodSchemas.join('\n\n') + 
        `\n\nexport type ${name} = z.infer<typeof ${name}Schema>;`;
      setZodOutput(finalZod);

    } catch (err: any) {
      setError(err.message || 'Invalid JSON syntax');
    }
  };

  const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).replace(/[^a-zA-Z0-9]/g, '');

  useEffect(() => {
    convertJson(jsonInput, rootName);
  }, [jsonInput, rootName]);

  const handleCopy = () => {
    const textToCopy = activeTab === 'typescript' ? tsOutput : zodOutput;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Top Bar Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-slate-900/60 border border-white/5">
        <div className="flex items-center gap-2">
          <label className="text-xs text-slate-400 font-mono">Root Interface:</label>
          <input
            type="text"
            value={rootName}
            onChange={(e) => setRootName(e.target.value || 'DataModel')}
            className="px-2.5 py-1 text-xs font-mono bg-slate-950 border border-white/10 rounded-md text-cyan-300 focus:outline-none focus:border-cyan-500"
          />
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setJsonInput(SAMPLE_JSON)}
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs text-slate-400 hover:text-slate-200 bg-slate-800/80 rounded-md transition-colors"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Sample JSON</span>
          </button>
          <button
            onClick={() => {
              try {
                const formatted = JSON.stringify(JSON.parse(jsonInput), null, 2);
                setJsonInput(formatted);
              } catch (_) {}
            }}
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs text-slate-400 hover:text-cyan-300 bg-slate-800/80 rounded-md transition-colors"
          >
            <Play className="w-3 h-3" />
            <span>Prettify</span>
          </button>
        </div>
      </div>

      {/* Editor Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left: JSON Input */}
        <div className="flex flex-col rounded-xl overflow-hidden border border-white/10 bg-[#090b12]">
          <div className="px-4 py-2.5 bg-slate-900/80 border-b border-white/5 flex items-center justify-between text-xs text-slate-400 font-mono">
            <span>Input JSON Payload</span>
            {error ? (
              <span className="text-rose-400 font-sans text-[11px] truncate max-w-[200px]">{error}</span>
            ) : (
              <span className="text-emerald-400 text-[11px] flex items-center gap-1">
                <Check className="w-3 h-3" /> Valid JSON
              </span>
            )}
          </div>
          <textarea
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            className="w-full h-80 p-4 font-mono text-xs bg-transparent text-slate-200 resize-none focus:outline-none focus:ring-0 leading-relaxed"
            placeholder="Paste your JSON payload here..."
            spellCheck={false}
          />
        </div>

        {/* Right: Output (TS or Zod) */}
        <div className="flex flex-col rounded-xl overflow-hidden border border-white/10 bg-[#090b12]">
          <div className="px-4 py-2 bg-slate-900/80 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-white/5">
              <button
                onClick={() => setActiveTab('typescript')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono transition-all ${
                  activeTab === 'typescript'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <FileCode className="w-3.5 h-3.5" />
                TypeScript
              </button>
              <button
                onClick={() => setActiveTab('zod')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono transition-all ${
                  activeTab === 'zod'
                    ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Shield className="w-3.5 h-3.5" />
                Zod Schema
              </button>
            </div>

            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-medium transition-all"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Code'}</span>
            </button>
          </div>

          <div className="relative w-full h-80 p-4 font-mono text-xs bg-[#090b12] text-slate-200 overflow-auto leading-relaxed">
            <pre className="text-cyan-200">
              {activeTab === 'typescript' ? tsOutput : zodOutput}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
