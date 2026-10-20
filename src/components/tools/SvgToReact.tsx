"use client";

import React, { useState, useEffect } from 'react';
import { Copy, Check, Component, Sparkles } from 'lucide-react';

const SAMPLE_SVG = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="#06B6D4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M2 17L12 22L22 17" stroke="#06B6D4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M2 12L12 17L22 12" stroke="#06B6D4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

export function SvgToReact() {
  const [svgInput, setSvgInput] = useState(SAMPLE_SVG);
  const [componentName, setComponentName] = useState('CubeIcon');
  const [reactOutput, setReactOutput] = useState('');
  const [copied, setCopied] = useState(false);

  const convertSvg = (raw: string, name: string) => {
    try {
      let clean = raw.trim();

      // Convert common kebab-case attributes to camelCase
      const replacements: Record<string, string> = {
        'stroke-width': 'strokeWidth',
        'stroke-linecap': 'strokeLinecap',
        'stroke-linejoin': 'strokeLinejoin',
        'stroke-miterlimit': 'strokeMiterlimit',
        'stroke-dasharray': 'strokeDasharray',
        'stroke-dashoffset': 'strokeDashoffset',
        'stroke-opacity': 'strokeOpacity',
        'fill-rule': 'fillRule',
        'clip-rule': 'clipRule',
        'fill-opacity': 'fillOpacity',
        'stop-color': 'stopColor',
        'stop-opacity': 'stopOpacity',
        'xlink:href': 'xlinkHref',
        'class=': 'className=',
      };

      Object.entries(replacements).forEach(([kebab, camel]) => {
        const regex = new RegExp(kebab, 'g');
        clean = clean.replace(regex, camel);
      });

      // Inject {...props} into root <svg
      clean = clean.replace(/<svg\b([^>]*)>/, '<svg $1 {...props}>');

      const template = `import React from 'react';

export function ${name}(props: React.SVGProps<SVGSVGElement>) {
  return (
    ${clean.split('\n').map((l, i) => (i === 0 ? l : '    ' + l)).join('\n')}
  );
}
`;
      setReactOutput(template);
    } catch (_) {
      setReactOutput('// Invalid SVG input');
    }
  };

  useEffect(() => {
    convertSvg(svgInput, componentName);
  }, [svgInput, componentName]);

  const handleCopy = () => {
    navigator.clipboard.writeText(reactOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Settings bar */}
      <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <label className="text-xs text-slate-400 font-mono">Component Name:</label>
          <input
            type="text"
            value={componentName}
            onChange={(e) => setComponentName(e.target.value || 'Icon')}
            className="px-2.5 py-1 text-xs font-mono bg-slate-950 border border-white/10 rounded-md text-cyan-300 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <button
          onClick={() => setSvgInput(SAMPLE_SVG)}
          className="text-xs text-slate-400 hover:text-cyan-300 transition-colors"
        >
          Reset Demo SVG
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left: Input SVG + Live icon preview */}
        <div className="flex flex-col rounded-xl overflow-hidden border border-white/10 bg-[#090b12]">
          <div className="px-4 py-2 bg-slate-900/80 border-b border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Raw SVG Markup</span>
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-slate-500">Preview:</span>
              <div
                className="w-5 h-5 flex items-center justify-center text-cyan-400"
                dangerouslySetInnerHTML={{ __html: svgInput }}
              />
            </div>
          </div>
          <textarea
            value={svgInput}
            onChange={(e) => setSvgInput(e.target.value)}
            className="w-full h-80 p-4 font-mono text-xs bg-transparent text-slate-200 resize-none focus:outline-none focus:ring-0 leading-relaxed"
            placeholder="Paste raw <svg>...</svg> here..."
            spellCheck={false}
          />
        </div>

        {/* Right: Output React Component */}
        <div className="flex flex-col rounded-xl overflow-hidden border border-white/10 bg-[#090b12]">
          <div className="px-4 py-2 bg-slate-900/80 border-b border-white/5 flex items-center justify-between">
            <span className="text-xs font-mono text-cyan-400">React TSX Component</span>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-medium transition-all"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy TSX'}</span>
            </button>
          </div>

          <div className="relative w-full h-80 p-4 font-mono text-xs bg-[#090b12] text-cyan-200 overflow-auto leading-relaxed">
            <pre>{reactOutput}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
