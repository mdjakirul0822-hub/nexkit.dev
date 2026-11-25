import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { AutonixNavbar } from '@/components/autonix/AutonixNavbar';
import { AutonixFooter } from '@/components/autonix/AutonixFooter';
import { ToolIcon } from '@/components/ToolIcon';
import { TOOLS } from '@/data/tools';
import { ArrowLeft, ArrowRight, Compass, Home, Search, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Page Not Found (404)',
  description: 'The requested page or developer micro-tool could not be found on NexKit.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  const popularTools = TOOLS.slice(0, 4);

  return (
    <div className="min-h-screen bg-[#f4f3f0] text-[#111827] flex flex-col selection:bg-[#ff5722]/20 selection:text-[#ff5722]">
      <AutonixNavbar />

      <main
        id="main-content"
        className="flex-1 max-w-[1120px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-12"
      >
        <div className="rounded-3xl bg-white border border-[#e5e4df] p-8 sm:p-14 text-center shadow-xs space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ffedd5] text-[#c2410c] border border-[#fed7aa] text-xs font-mono font-semibold">
            <Compass className="w-3.5 h-3.5 text-[#ea580c]" />
            <span>ERROR 404 • ROUTE NOT FOUND</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-[#111827] tracking-tight leading-tight">
            This Route Doesn&apos;t Exist.
          </h1>

          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            The URL may have moved or been mistyped. All {TOOLS.length} client-side developer micro-tools, AI model benchmarks, and workflows are ready below.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#111827] hover:bg-black text-white text-xs font-semibold uppercase tracking-wider transition-all shadow-sm"
            >
              <Home className="w-3.5 h-3.5 text-[#ff5722]" />
              <span>Back to Home</span>
            </Link>

            <Link
              href="/tools"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-slate-50 text-[#111827] border border-[#e5e4df] text-xs font-semibold uppercase tracking-wider transition-all shadow-xs"
            >
              <Search className="w-3.5 h-3.5 text-[#ff5722]" />
              <span>Browse All {TOOLS.length} Tools</span>
            </Link>

            <Link
              href="/compare"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-slate-50 text-slate-700 border border-[#e5e4df] text-xs font-semibold transition-all shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#ff5722]" />
              <span>Compare Top 10 AI Models</span>
            </Link>
          </div>
        </div>

        {/* Popular Tools Quick Jump */}
        <section aria-labelledby="popular-tools-404" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 id="popular-tools-404" className="text-base sm:text-lg font-bold text-[#111827]">
              Popular Developer Micro-Tools
            </h2>
            <Link
              href="/tools"
              className="text-xs font-mono font-semibold text-[#c2410c] hover:text-[#ea580c] inline-flex items-center gap-1"
            >
              <span>View full catalog</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {popularTools.map((tool) => (
              <Link
                key={tool.id}
                href={`/tools/${tool.id}`}
                className="p-5 rounded-2xl bg-white border border-[#e5e4df] hover:border-[#ff5722]/60 hover:shadow-md transition-all group flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 group-hover:bg-[#ff5722] group-hover:text-white transition-colors">
                    <ToolIcon name={tool.iconName} className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#111827] group-hover:text-[#ff5722] transition-colors line-clamp-1">
                      {tool.name}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 mt-1 leading-relaxed">
                      {tool.tagline}
                    </p>
                  </div>
                </div>
                <span className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-mono font-semibold text-slate-600 group-hover:text-[#ff5722] inline-flex items-center gap-1">
                  <span>Launch tool</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <AutonixFooter />
    </div>
  );
}
