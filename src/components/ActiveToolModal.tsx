"use client";

import React, { useEffect } from 'react';
import { X, Sparkles, Terminal, ArrowRight, ShieldCheck } from 'lucide-react';
import { MicroTool } from '@/types';
import { ToolIcon } from './ToolIcon';
import { AiAgentCostPlanner } from './tools/AiAgentCostPlanner';
import { ApiBreakingChecker } from './tools/ApiBreakingChecker';
import { PrivacyDataExposureChecker } from './tools/PrivacyDataExposureChecker';
import { MarkdownCleaner } from './tools/MarkdownCleaner';
import { PiiRedactor } from './tools/PiiRedactor';
import { Teleprompter } from './tools/Teleprompter';
import { SaasCostCalculator } from './tools/SaasCostCalculator';
import { JsonToTypeSafe } from './tools/JsonToTypeSafe';
import { CurlToFetch } from './tools/CurlToFetch';
import { AiFunctionCalling } from './tools/AiFunctionCalling';
import { CssBorderBeam } from './tools/CssBorderBeam';
import { JwtInspector } from './tools/JwtInspector';
import { EnvAuditor } from './tools/EnvAuditor';
import { CronHumanizer } from './tools/CronHumanizer';
import { UuidNanoId } from './tools/UuidNanoId';
import { SvgToReact } from './tools/SvgToReact';
import { CodeSnippetSnap } from './tools/CodeSnippetSnap';

interface ActiveToolModalProps {
  tool: MicroTool | null;
  onClose: () => void;
}

export function ActiveToolModal({ tool, onClose }: ActiveToolModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!tool) return null;

  const renderToolComponent = () => {
    switch (tool.id) {
      case 'ai-agent-cost-planner':
        return <AiAgentCostPlanner />;
      case 'api-breaking-checker':
        return <ApiBreakingChecker />;
      case 'privacy-data-exposure-checker':
        return <PrivacyDataExposureChecker />;
      case 'markdown-cleaner':
        return <MarkdownCleaner />;
      case 'pii-redactor':
        return <PiiRedactor />;
      case 'teleprompter':
        return <Teleprompter />;
      case 'saas-cost-calculator':
        return <SaasCostCalculator />;
      case 'json-to-typescript-zod':
        return <JsonToTypeSafe />;
      case 'curl-to-typesafe':
        return <CurlToFetch />;
      case 'ai-function-caller':
        return <AiFunctionCalling />;
      case 'css-border-beam-glow':
        return <CssBorderBeam />;
      case 'jwt-inspector':
        return <JwtInspector />;
      case 'env-security-auditor':
        return <EnvAuditor />;
      case 'cron-humanizer':
        return <CronHumanizer />;
      case 'uuid-nanoid-bulk':
        return <UuidNanoId />;
      case 'svg-to-react':
        return <SvgToReact />;
      case 'code-beautifier-snap':
        return <CodeSnippetSnap />;
      default:
        return <JsonToTypeSafe />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-5xl rounded-2xl border border-white/10 bg-[#07090e] shadow-2xl overflow-hidden my-auto">
        {/* Modal Top Header */}
        <div className="px-5 py-4 border-b border-white/10 bg-slate-900/60 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center">
              <ToolIcon name={tool.iconName} className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white">{tool.name}</h3>
                {tool.badge && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800">
                    {tool.badge}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400 line-clamp-1">{tool.tagline}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Body - Tool UI */}
        <div className="p-5 max-h-[75vh] overflow-y-auto space-y-4">
          {renderToolComponent()}
        </div>

        {/* Modal Footer - Trojan Horse Conversion Banner */}
        <div className="px-5 py-3 border-t border-white/5 bg-[#05070a] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Runs locally in browser • No API keys stored or transmitted</span>
          </div>

          <a
            href="#pro-starter"
            onClick={onClose}
            className="flex items-center gap-1.5 text-xs font-semibold text-violet-300 hover:text-violet-200 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            <span>Need full SaaS Auth & Stripe? Explore NexKit Pro</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
