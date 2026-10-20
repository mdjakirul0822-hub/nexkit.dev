"use client";

import React, { useState, useEffect } from 'react';
import { Copy, Check, Terminal, Code2 } from 'lucide-react';

const SAMPLE_CURL = `curl -X POST https://api.openai.com/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer sk-antigravity-secret-key" \\
  -d '{
    "model": "gpt-4o-mini",
    "messages": [{"role": "user", "content": "Explain quantum computing in one sentence."}],
    "temperature": 0.7
  }'`;

export function CurlToFetch() {
  const [curlInput, setCurlInput] = useState(SAMPLE_CURL);
  const [activeLang, setActiveLang] = useState<'fetch' | 'axios' | 'python'>('fetch');
  const [outputCode, setOutputCode] = useState('');
  const [copied, setCopied] = useState(false);

  const parseCurl = (raw: string) => {
    try {
      const clean = raw.replace(/\\\n/g, ' ').replace(/\\\r\n/g, ' ').trim();
      
      // Extract URL
      const urlMatch = clean.match(/(?:curl\s+)?(?:"([^"]+)"|'([^']+)'|([^\s'"]+))/);
      let url = 'https://api.example.com';
      const tokens = clean.split(/\s+/);
      
      let method = 'GET';
      const headers: Record<string, string> = {};
      let body: string | null = null;

      for (let i = 0; i < tokens.length; i++) {
        const token = tokens[i];
        if (token === '-X' && tokens[i + 1]) {
          method = tokens[i + 1].toUpperCase();
          i++;
        } else if ((token === '-H' || token === '--header') && tokens[i + 1]) {
          let h = tokens[i + 1];
          // strip quotes if wrapped
          h = h.replace(/^["']|["']$/g, '');
          const colonIdx = h.indexOf(':');
          if (colonIdx > -1) {
            const key = h.slice(0, colonIdx).trim();
            const val = h.slice(colonIdx + 1).trim();
            headers[key] = val;
          }
          i++;
        } else if ((token === '-d' || token === '--data' || token === '--data-raw') && tokens[i + 1]) {
          method = method === 'GET' ? 'POST' : method;
          // extract body content
          const bodyPart = clean.substring(clean.indexOf(token) + token.length).trim();
          if (bodyPart.startsWith("'")) {
            const endIdx = bodyPart.indexOf("'", 1);
            if (endIdx > -1) body = bodyPart.substring(1, endIdx);
          } else if (bodyPart.startsWith('"')) {
            const endIdx = bodyPart.indexOf('"', 1);
            if (endIdx > -1) body = bodyPart.substring(1, endIdx);
          } else {
            body = tokens[i + 1];
          }
        } else if (token.startsWith('http://') || token.startsWith('https://')) {
          url = token.replace(/['"]/g, '');
        }
      }

      // If headers lack content-type but body has JSON
      if (body && !headers['Content-Type']) {
        headers['Content-Type'] = 'application/json';
      }

      if (activeLang === 'fetch') {
        const hasHeaders = Object.keys(headers).length > 0;
        const options: string[] = [`  method: '${method}',`];
        if (hasHeaders) {
          options.push(`  headers: ${JSON.stringify(headers, null, 4).replace(/\n/g, '\n  ')},`);
        }
        if (body) {
          try {
            const parsedBody = JSON.parse(body);
            options.push(`  body: JSON.stringify(${JSON.stringify(parsedBody, null, 4).replace(/\n/g, '\n  ')}),`);
          } catch (_) {
            options.push(`  body: JSON.stringify(${body}),`);
          }
        }

        setOutputCode(`// TypeSafe Fetch API Client
async function requestApi<T = unknown>(): Promise<T> {
  const response = await fetch('${url}', {
${options.join('\n')}
  });

  if (!response.ok) {
    throw new Error(\`HTTP error! status: \${response.status}\`);
  }

  return response.json();
}

// Usage:
// const data = await requestApi();`);
      } else if (activeLang === 'axios') {
        setOutputCode(`import axios from 'axios';

// Axios API Client
async function makeRequest() {
  const config = {
    method: '${method.toLowerCase()}',
    url: '${url}',
    headers: ${JSON.stringify(headers, null, 4)},
${body ? `    data: ${body}\n` : ''}  };

  try {
    const response = await axios(config);
    return response.data;
  } catch (error) {
    console.error('API Request failed:', error);
    throw error;
  }
}`);
      } else if (activeLang === 'python') {
        setOutputCode(`import requests
import json

url = "${url}"

headers = ${JSON.stringify(headers, null, 4)}

${body ? `payload = json.dumps(${body})\n` : 'payload = {}'}

response = requests.request("${method}", url, headers=headers, data=payload)

print(response.status_code)
print(response.json())`);
      }
    } catch (e) {
      setOutputCode(`// Unable to parse cURL snippet\n// Please ensure syntax follows: curl -X POST https://...`);
    }
  };

  useEffect(() => {
    parseCurl(curlInput);
  }, [curlInput, activeLang]);

  const handleCopy = () => {
    navigator.clipboard.writeText(outputCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Sample presets */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-slate-900/60 border border-white/5">
        <span className="text-xs text-slate-400 font-mono">Convert cURL to modern TypeSafe clients:</span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurlInput(SAMPLE_CURL)}
            className="px-2.5 py-1 text-xs text-slate-300 hover:text-cyan-300 bg-slate-800/80 rounded-md transition-colors"
          >
            OpenAI API Preset
          </button>
          <button
            onClick={() => setCurlInput(`curl -X GET "https://api.github.com/users/octocat" -H "Accept: application/vnd.github.v3+json"`)}
            className="px-2.5 py-1 text-xs text-slate-300 hover:text-cyan-300 bg-slate-800/80 rounded-md transition-colors"
          >
            GitHub GET Preset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Input */}
        <div className="flex flex-col rounded-xl overflow-hidden border border-white/10 bg-[#090b12]">
          <div className="px-4 py-2.5 bg-slate-900/80 border-b border-white/5 flex items-center justify-between text-xs text-slate-400 font-mono">
            <span className="flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              Paste cURL Command
            </span>
          </div>
          <textarea
            value={curlInput}
            onChange={(e) => setCurlInput(e.target.value)}
            className="w-full h-80 p-4 font-mono text-xs bg-transparent text-slate-200 resize-none focus:outline-none focus:ring-0 leading-relaxed"
            placeholder="Paste your curl command..."
            spellCheck={false}
          />
        </div>

        {/* Output */}
        <div className="flex flex-col rounded-xl overflow-hidden border border-white/10 bg-[#090b12]">
          <div className="px-4 py-2 bg-slate-900/80 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-white/5">
              {(['fetch', 'axios', 'python'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setActiveLang(lang)}
                  className={`px-3 py-1 rounded-md text-xs font-mono uppercase transition-all ${
                    activeLang === lang
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {lang}
                </button>
              ))}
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
            <pre className="text-emerald-200">{outputCode}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
