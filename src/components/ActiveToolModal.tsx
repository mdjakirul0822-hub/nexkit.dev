"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { X, Sparkles, ArrowRight, ShieldCheck, Maximize2, Minimize2, ExternalLink } from 'lucide-react';
import { MicroTool } from '@/types';
import { ToolIcon } from './ToolIcon';
import { MultiAiPlayground } from './tools/MultiAiPlayground';
import { AgentRouterStudio } from './tools/AgentRouterStudio';
import { PromptTokenOptimizer } from './tools/PromptTokenOptimizer';
import { PromptSecurityGuard } from './tools/PromptSecurityGuard';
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
import { Base64Studio } from './tools/Base64Studio';
import { RegexTesterStudio } from './tools/RegexTesterStudio';
import { ImageCompressorStudio } from './tools/ImageCompressorStudio';
import { ContractInvoiceStudio } from './tools/ContractInvoiceStudio';
import { CryptoDcaStudio } from './tools/CryptoDcaStudio';

interface ActiveToolModalProps {
  tool: MicroTool | null;
  onClose: () => void;
}

export function ActiveToolModal({ tool, onClose }: ActiveToolModalProps) {
  const [isMaximized, setIsMaximized] = useState(false);

  // Reset maximize when modal is closed or opened with a new tool
  useEffect(() => {
    if (!tool) {
      setIsMaximized(false);
    }
  }, [tool]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isMaximized) {
          setIsMaximized(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, isMaximized]);

  if (!tool) return null;

  const renderToolComponent = () => {
    switch (tool.id) {
      case 'multi-ai-playground':
        return <MultiAiPlayground />;
      case 'agent-router-studio':
        return <AgentRouterStudio />;
      case 'prompt-token-optimizer':
        return <PromptTokenOptimizer />;
      case 'prompt-security-guard':
        return <PromptSecurityGuard />;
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
      case 'base64-studio':
        return <Base64Studio />;
      case 'regex-tester':
        return <RegexTesterStudio />;
      case 'image-compressor':
        return <ImageCompressorStudio />;
      case 'contract-invoice':
        return <ContractInvoiceStudio />;
      case 'crypto-dca-estimator':
        return <CryptoDcaStudio />;
      default:
        return <JsonToTypeSafe />;
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-2xl animate-in fade-in duration-200 ${
        isMaximized ? 'p-0' : 'p-3 sm:p-6 overflow-y-auto'
      }`}
    >
      <div
        className={`relative bg-[#090d18] flex flex-col overflow-hidden transition-all duration-200 ${
          isMaximized
            ? 'w-screen h-screen max-w-none rounded-none border-none'
            : 'w-full max-w-5xl rounded-3xl border border-white/15 backdrop-blur-3xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] my-auto max-h-[92vh]'
        }`}
      >
        {/* Modal Top Header */}
        <div className="px-6 py-4 border-b border-white/10 bg-white/[0.03] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 flex items-center justify-center backdrop-blur-md">
              <ToolIcon name={tool.iconName} className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white">{tool.name}</h3>
                {tool.badge && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950/40 text-cyan-300 border border-cyan-800/50 backdrop-blur-md">
                    {tool.badge}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-300 line-clamp-1">{tool.tagline}</p>
            </div>
          </div>

          {/* Action buttons: Full Page link, Maximize/Minimize toggle, Close */}
          <div className="flex items-center gap-2">
            {/* Direct Full Page Route link */}
            <Link
              href={`/tools/${tool.id}`}
              target="_blank"
              title="Open in dedicated full page tab"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-xs font-semibold text-slate-300 hover:text-white transition-colors border border-white/10"
            >
              <span>Full Page</span>
              <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
            </Link>

            {/* Maximize / Restore Toggle */}
            <button
              onClick={() => setIsMaximized(!isMaximized)}
              title={isMaximized ? "Exit Fullscreen" : "Fullscreen Mode"}
              className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-slate-400 hover:text-white transition-colors border border-white/10"
              aria-label={isMaximized ? "Exit Fullscreen" : "Fullscreen Mode"}
            >
              {isMaximized ? (
                <Minimize2 className="w-4 h-4 text-cyan-400" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>

            {/* Close Button */}
            <button
              onClick={onClose}
              title="Close (Esc)"
              className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-slate-400 hover:text-white transition-colors border border-white/10"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Body - Tool UI */}
        <div
          className={`p-6 overflow-y-auto space-y-4 flex-1 ${
            isMaximized ? 'max-h-none' : 'max-h-[75vh]'
          }`}
        >
          {renderToolComponent()}
        </div>

        {/* Modal Footer - Free & Privacy Banner */}
        <div className="px-6 py-3.5 border-t border-white/10 bg-black/40 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-3 text-xs shrink-0">
          <div className="flex items-center gap-2 text-slate-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>100% Free & Client-Side • Zero telemetry • No API keys stored</span>
          </div>

          <a
            href="https://nexvoro.tech"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#ff5722]" />
            <span>Custom Engineering & AI Systems by Nexvoro Studio</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#ff5722]" />
          </a>
        </div>
      </div>
    </div>
  );
}
