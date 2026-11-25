import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { TOOLS } from '@/data/tools';
import { AutonixNavbar } from '@/components/autonix/AutonixNavbar';
import { AutonixFooter } from '@/components/autonix/AutonixFooter';
import { NexvoroStudioBanner } from '@/components/autonix/NexvoroStudioBanner';
import { ToolIcon } from '@/components/ToolIcon';
import { RelatedTools } from '@/components/RelatedTools';
import { ToolFaqSection } from '@/components/ToolFaqSection';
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
import { ArrowLeft, ShieldCheck, Sparkles } from 'lucide-react';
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
    return { title: 'Tool Not Found' };
  }

  return {
    title: `${tool.name} — Free 100% Client-Side Tool`,
    description: `${tool.description} Free, browser-side developer utility with zero telemetry and instant output.`,
    keywords: [...tool.keywords, 'developer tool', 'nexkit', 'client side', 'free tool', 'open source'],
    alternates: {
      canonical: `https://nexkit.dev/tools/${slug}`,
    },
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

  // Structured Schema for Google Rich Snippets: WebApplication + Breadcrumbs + FAQ
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `https://nexkit.dev/tools/${slug}#software`,
        name: tool.name,
        description: tool.description,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'All modern web browsers',
        browserRequirements: 'Requires JavaScript. Runs 100% client-side in browser sandbox.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://nexkit.dev',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Tools',
            item: 'https://nexkit.dev/tools',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: tool.name,
            item: `https://nexkit.dev/tools/${slug}`,
          },
        ],
      },
      {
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
          {
            '@type': 'Question',
            name: `Is ${tool.name} really free?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Yes, completely free forever with no signup, no credit card, and no hidden limits.`,
            },
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#f4f3f0] text-[#111827] selection:bg-[#ff5722]/20 selection:text-[#ff5722]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <AutonixNavbar />

      <main id="main-content" className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Back navigation & Quick breadcrumb */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-slate-600 hover:text-[#111827] px-3.5 py-2 rounded-full bg-white border border-[#e5e4df] shadow-xs hover:border-slate-300 transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to All {TOOLS.length} Micro-Tools</span>
          </Link>

          <span className="text-[11px] font-mono text-slate-600 uppercase tracking-wider hidden sm:inline">
            Standalone Full-Page Mode
          </span>
        </div>

        {/* Tool Header Banner - Crisp White Porcelain Card */}
        <div className="p-6 sm:p-8 rounded-3xl border border-[#e5e4df] bg-white mb-8 relative overflow-hidden shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center shrink-0">
                <ToolIcon name={tool.iconName} className="w-7 h-7" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl sm:text-3xl font-black text-[#111827] tracking-tight">
                    {tool.name}
                  </h1>
                  {tool.badge && (
                    <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[#fff7ed] text-[#c2410c] border border-[#fed7aa]">
                      {tool.badge}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
                  {tool.description}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs text-emerald-700 bg-emerald-50 px-3.5 py-2 rounded-2xl border border-emerald-200 shrink-0 self-start sm:self-auto shadow-xs">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>100% Client-Side Private • Free Forever</span>
            </div>
          </div>
        </div>

        {/* The Live Interactive Tool - Generous Canvas */}
        <div className="rounded-3xl border border-[#e5e4df] bg-[#090d18] text-white p-6 sm:p-8 shadow-md mb-12">
          {renderTool()}
        </div>

        {/* SEO FAQ Section */}
        <ToolFaqSection tool={tool} />

        {/* Related Tools */}
        <RelatedTools currentToolId={tool.id} />

        {/* Nexvoro Studio Agency Pillar Banner */}
        <div className="mt-16">
          <NexvoroStudioBanner />
        </div>
      </main>

      <AutonixFooter />
    </div>
  );
}
