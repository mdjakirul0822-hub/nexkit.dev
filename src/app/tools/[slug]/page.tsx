import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { TOOLS } from '@/data/tools';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ToolIcon } from '@/components/ToolIcon';
import { RelatedTools } from '@/components/RelatedTools';
import { ToolFaqSection } from '@/components/ToolFaqSection';
import { ProBoilerplateSection } from '@/components/ProBoilerplateSection';
import { MultiAiPlayground } from '@/components/tools/MultiAiPlayground';
import { AgentRouterStudio } from '@/components/tools/AgentRouterStudio';
import { PromptTokenOptimizer } from '@/components/tools/PromptTokenOptimizer';
import { PromptSecurityGuard } from '@/components/tools/PromptSecurityGuard';
import { AiAgentCostPlanner } from '@/components/tools/AiAgentCostPlanner';
import { ApiBreakingChecker } from '@/components/tools/ApiBreakingChecker';
import { PrivacyDataExposureChecker } from '@/components/tools/PrivacyDataExposureChecker';
import { MarkdownCleaner } from '@/components/tools/MarkdownCleaner';
import { PiiRedactor } from '@/components/tools/PiiRedactor';
import { Teleprompter } from '@/components/tools/Teleprompter';
import { SaasCostCalculator } from '@/components/tools/SaasCostCalculator';
import { JsonToTypeSafe } from '@/components/tools/JsonToTypeSafe';
import { CurlToFetch } from '@/components/tools/CurlToFetch';
import { AiFunctionCalling } from '@/components/tools/AiFunctionCalling';
import { CssBorderBeam } from '@/components/tools/CssBorderBeam';
import { JwtInspector } from '@/components/tools/JwtInspector';
import { EnvAuditor } from '@/components/tools/EnvAuditor';
import { CronHumanizer } from '@/components/tools/CronHumanizer';
import { UuidNanoId } from '@/components/tools/UuidNanoId';
import { SvgToReact } from '@/components/tools/SvgToReact';
import { CodeSnippetSnap } from '@/components/tools/CodeSnippetSnap';
import { ContractInvoiceStudio } from '@/components/tools/ContractInvoiceStudio';
import { CryptoDcaStudio } from '@/components/tools/CryptoDcaStudio';
import { Base64Studio } from '@/components/tools/Base64Studio';
import { RegexTesterStudio } from '@/components/tools/RegexTesterStudio';
import { ImageCompressorStudio } from '@/components/tools/ImageCompressorStudio';
import { ArrowLeft, ShieldCheck, Zap } from 'lucide-react';
import Link from 'next/link';

export async function generateStaticParams() {
  return TOOLS.map((t) => ({ slug: t.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = TOOLS.find((t) => t.id === slug);

  if (!tool) {
    return { title: 'Tool Not Found — NexKit' };
  }

  return {
    title: `${tool.name} — 100% Private Client-Side | NexKit.dev`,
    description: `${tool.description} Free, browser-side developer utility with zero telemetry and instant output.`,
    keywords: [...tool.keywords, 'developer tool', 'nexkit', 'client side', 'free tool', 'open source'],
    openGraph: {
      title: `${tool.name} — NexKit.dev`,
      description: tool.tagline,
      url: `https://nexkit.dev/tools/${slug}`,
      siteName: 'NexKit',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${tool.name} — NexKit.dev`,
      description: tool.tagline,
    },
  };
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = TOOLS.find((t) => t.id === slug);

  if (!tool) {
    notFound();
  }

  const renderTool = () => {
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
      case 'contract-invoice':
        return <ContractInvoiceStudio />;
      case 'crypto-dca-estimator':
        return <CryptoDcaStudio />;
      case 'base64-studio':
        return <Base64Studio />;
      case 'regex-tester':
        return <RegexTesterStudio />;
      case 'image-compressor':
        return <ImageCompressorStudio />;
      default:
        return <JsonToTypeSafe />;
    }
  };

  // Structured FAQ Schema for Google Rich Snippets
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `Is my data sent to any server with ${tool.name}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `No. ${tool.name} processes all data 100% locally inside your web browser. Zero telemetry, zero server storage.`,
        },
      },
      {
        '@type': 'Question',
        name: `Can I use ${tool.name} for commercial projects?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Yes, all outputs generated by NexKit are free for commercial, private, and enterprise use.`,
        },
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Back navigation */}
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-cyan-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Micro-Tools</span>
          </Link>
        </div>

        {/* Tool Header Banner */}
        <div className="p-6 sm:p-8 rounded-2xl border border-white/10 bg-[#090b12] mb-8 relative overflow-hidden shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center shrink-0">
                <ToolIcon name={tool.iconName} className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {tool.name}
                  </h1>
                  {tool.badge && (
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800">
                      {tool.badge}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs sm:text-sm text-slate-400 max-w-2xl">
                  {tool.description}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs text-emerald-400 bg-emerald-950/40 px-3 py-1.5 rounded-xl border border-emerald-800/40 shrink-0 self-start sm:self-auto">
              <ShieldCheck className="w-4 h-4" />
              <span>100% Client-Side Private</span>
            </div>
          </div>
        </div>

        {/* The Live Interactive Tool */}
        <div className="rounded-2xl border border-white/10 bg-[#090b12] p-6 shadow-2xl mb-8">
          {renderTool()}
        </div>

        {/* SEO FAQ Section */}
        <ToolFaqSection tool={tool} />

        {/* Point 10: Related Tools (Keep users exploring the platform) */}
        <RelatedTools currentToolId={tool.id} />

        {/* Trojan Horse Conversion Section */}
        <ProBoilerplateSection />
      </main>

      <Footer />
    </div>
  );
}
