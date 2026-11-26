"use client";

import React, { useState } from 'react';
import { Copy, Check, Plus, Trash2, Bot, Sparkles } from 'lucide-react';

interface ToolParam {
  id: string;
  name: string;
  type: 'string' | 'number' | 'boolean' | 'array';
  description: string;
  required: boolean;
}

export function AiFunctionCalling() {
  const [funcName, setFuncName] = useState('execute_database_query');
  const [funcDesc, setFuncDesc] = useState('Executes a sanitized read-only SQL query against the analytics database.');
  const [provider, setProvider] = useState<'openai' | 'claude' | 'gemini' | 'deepseek'>('claude');
  const [params, setParams] = useState<ToolParam[]>([
    {
      id: '1',
      name: 'sql_query',
      type: 'string',
      description: 'The SQL SELECT query string to execute.',
      required: true,
    },
    {
      id: '2',
      name: 'limit',
      type: 'number',
      description: 'Maximum number of rows to return.',
      required: false,
    },
    {
      id: '3',
      name: 'include_metadata',
      type: 'boolean',
      description: 'Whether execution timing and row count metadata should be included.',
      required: false,
    },
  ]);
  const [copied, setCopied] = useState(false);

  const addParam = () => {
    setParams([
      ...params,
      {
        id: Date.now().toString(),
        name: `param_${params.length + 1}`,
        type: 'string',
        description: 'Parameter description',
        required: false,
      },
    ]);
  };

  const removeParam = (id: string) => {
    setParams(params.filter((p) => p.id !== id));
  };

  const updateParam = <K extends keyof ToolParam>(id: string, field: K, value: ToolParam[K]) => {
    setParams(
      params.map((p) => (p.id === id ? { ...p, [field]: value } : p))
    );
  };

  // Build JSON Schema properties
  const propertiesObj: Record<string, { type: string; description: string }> = {};
  const requiredArr: string[] = [];

  params.forEach((p) => {
    propertiesObj[p.name] = {
      type: p.type,
      description: p.description,
    };
    if (p.required) requiredArr.push(p.name);
  });

  const getOutput = () => {
    if (provider === 'openai') {
      return JSON.stringify(
        {
          type: 'function',
          function: {
            name: funcName,
            description: funcDesc,
            parameters: {
              type: 'object',
              properties: propertiesObj,
              required: requiredArr,
            },
          },
        },
        null,
        2
      );
    } else if (provider === 'claude') {
      return JSON.stringify(
        {
          name: funcName,
          description: funcDesc,
          input_schema: {
            type: 'object',
            properties: propertiesObj,
            required: requiredArr,
          },
        },
        null,
        2
      );
    } else if (provider === 'deepseek') {
      return JSON.stringify(
        {
          type: 'function',
          function: {
            name: funcName,
            description: funcDesc,
            parameters: {
              type: 'object',
              properties: propertiesObj,
              required: requiredArr,
            },
          },
        },
        null,
        2
      );
    } else {
      // Gemini 2.0 Function Declaration
      return JSON.stringify(
        {
          name: funcName,
          description: funcDesc,
          parameters: {
            type: 'OBJECT',
            properties: propertiesObj,
            required: requiredArr,
          },
        },
        null,
        2
      );
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getOutput());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-slate-900/60 border border-white/5">
        <div className="flex items-center gap-2">
          <Bot className="w-4 h-4 text-violet-400" />
          <span className="text-xs text-slate-300 font-medium">Model Standard:</span>
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-white/5">
            {(
              [
                { id: 'claude', label: 'Claude Opus 5.5' },
                { id: 'gemini', label: 'Gemini 4 Argon' },
                { id: 'openai', label: 'GPT-6 Astra' },
                { id: 'deepseek', label: 'DeepSeek V4.1' },
              ] as const
            ).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setProvider(p.id)}
                className={`px-2.5 py-1 rounded text-xs font-mono transition-all cursor-pointer ${
                  provider === p.id
                    ? 'bg-violet-500/20 text-violet-300 border border-violet-500/40 font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => {
            setFuncName('web_search');
            setFuncDesc('Performs a real-time web search for user queries.');
            setParams([
              { id: '1', name: 'query', type: 'string', description: 'The search query keyword.', required: true },
              { id: '2', name: 'max_results', type: 'number', description: 'Number of results to return.', required: false }
            ]);
          }}
          className="flex items-center gap-1 px-2.5 py-1 text-xs text-slate-400 hover:text-violet-300 bg-slate-800/80 rounded-md transition-colors"
        >
          <Sparkles className="w-3 h-3" />
          <span>Load WebSearch Preset</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left: Interactive Builder */}
        <div className="space-y-4 p-4 rounded-xl border border-white/10 bg-[#090b12]">
          <div className="space-y-2">
            <label className="text-xs text-slate-400 font-mono">Function Name</label>
            <input
              type="text"
              value={funcName}
              onChange={(e) => setFuncName(e.target.value)}
              className="w-full px-3 py-1.5 text-xs font-mono bg-slate-950 border border-white/10 rounded-lg text-slate-200 focus:outline-none focus:border-violet-500"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs text-slate-400 font-mono">Description for LLM Agent</label>
            <textarea
              value={funcDesc}
              onChange={(e) => setFuncDesc(e.target.value)}
              className="w-full h-20 p-2.5 text-xs bg-slate-950 border border-white/10 rounded-lg text-slate-200 focus:outline-none focus:border-violet-500 resize-none"
            />
          </div>

          {/* Parameters List */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs text-slate-300 font-medium">Input Parameters ({params.length})</label>
              <button
                onClick={addParam}
                className="flex items-center gap-1 px-2 py-0.5 text-xs text-violet-300 bg-violet-950/60 border border-violet-800/60 rounded hover:bg-violet-900/60 transition-colors"
              >
                <Plus className="w-3 h-3" />
                <span>Add Param</span>
              </button>
            </div>

            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {params.map((param) => (
                <div key={param.id} className="p-2.5 rounded-lg bg-slate-950 border border-white/5 space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={param.name}
                      onChange={(e) => updateParam(param.id, 'name', e.target.value)}
                      placeholder="param_name"
                      className="flex-1 px-2 py-1 font-mono bg-slate-900 border border-white/10 rounded text-slate-200 text-xs"
                    />
                    <select
                      value={param.type}
                      onChange={(e) =>
                        updateParam(param.id, 'type', e.target.value as ToolParam['type'])
                      }
                      className="px-2 py-1 bg-slate-900 border border-white/10 rounded text-slate-300 text-xs font-mono"
                    >
                      <option value="string">string</option>
                      <option value="number">number</option>
                      <option value="boolean">boolean</option>
                      <option value="array">array</option>
                    </select>
                    <label className="flex items-center gap-1 text-[11px] text-slate-400 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={param.required}
                        onChange={(e) => updateParam(param.id, 'required', e.target.checked)}
                        className="rounded border-slate-700 bg-slate-900 text-violet-600 focus:ring-0"
                      />
                      <span>Req</span>
                    </label>
                    <button
                      onClick={() => removeParam(param.id)}
                      className="p-1 text-slate-500 hover:text-rose-400 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={param.description}
                    onChange={(e) => updateParam(param.id, 'description', e.target.value)}
                    placeholder="Parameter explanation for the model..."
                    className="w-full px-2 py-1 bg-slate-900 border border-white/5 rounded text-slate-400 text-[11px]"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Output JSON Schema */}
        <div className="flex flex-col rounded-xl overflow-hidden border border-white/10 bg-[#090b12]">
          <div className="px-4 py-2.5 bg-slate-900/80 border-b border-white/5 flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400">JSON Schema Definition</span>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-500/10 hover:bg-violet-500/20 text-violet-300 border border-violet-500/30 text-xs font-medium transition-all"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Schema'}</span>
            </button>
          </div>

          <div className="relative w-full h-[410px] p-4 font-mono text-xs bg-[#090b12] text-violet-200 overflow-auto leading-relaxed">
            <pre>{getOutput()}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
