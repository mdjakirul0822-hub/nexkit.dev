"use client";

import React, { useState, useEffect } from 'react';
import { AutonixNavbar } from '@/components/autonix/AutonixNavbar';
import { AutonixHero } from '@/components/autonix/AutonixHero';
import { AutonixFeatures } from '@/components/autonix/AutonixFeatures';
import { AutonixCommandCenter } from '@/components/autonix/AutonixCommandCenter';
import { AutonixToolsGrid } from '@/components/autonix/AutonixToolsGrid';
import { NexvoroStudioBanner } from '@/components/autonix/NexvoroStudioBanner';
import { AutonixPricing } from '@/components/autonix/AutonixPricing';
import { AutonixSplitCta } from '@/components/autonix/AutonixSplitCta';
import { AutonixFooter } from '@/components/autonix/AutonixFooter';
import { ActiveToolModal } from '@/components/ActiveToolModal';
import { CommandPalette } from '@/components/CommandPalette';
import { FeedbackModal } from '@/components/FeedbackModal';
import { TOOLS } from '@/data/tools';
import { MicroTool } from '@/types';

export default function HomePage() {
  const [activeTool, setActiveTool] = useState<MicroTool | null>(null);
  const [isCommandOpen, setIsCommandOpen] = useState(false);

  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  return (
    <div className="min-h-screen bg-[#f4f3f0] text-[#111827] selection:bg-[#ff5722]/20 selection:text-[#ff5722]">
      {/* 1. Autonix Light Porcelain Navbar matching video */}
      <AutonixNavbar
        onOpenCommand={() => setIsCommandOpen(true)}
      />

      <main>
        {/* 2. Autonix Hero Section: Orange Badge, Dark Title, Center 3D Agent, Floating Cards, Logos */}
        <AutonixHero
          onOpenCommand={() => setIsCommandOpen(true)}
          onExploreTools={() => {
            const el = document.getElementById('tools');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* 3. Bento Features: "More Than Chat. Real Work Gets Done." */}
        <AutonixFeatures
          onSelectFeature={() => {
            const el = document.getElementById('tools');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* 4. Command Center: "A Command Center for Your AI Workforce" */}
        <AutonixCommandCenter />

        {/* 5. NexKit 26 Interactive Micro-Tools Suite on Light Porcelain */}
        <AutonixToolsGrid
          onSelectTool={(tool) => setActiveTool(tool)}
          onOpenCommand={() => setIsCommandOpen(true)}
        />

        {/* 5.5. Nexvoro Studio Agency Services Showcase Banner */}
        <NexvoroStudioBanner />

        {/* 6. Pricing Section: "Simple, Transparent Pricing" (95% Satisfaction KPI) */}
        <AutonixPricing />

        {/* 7. Iconic Split Screen CTA: Obsidian Dark Left + Twilight Mountain Live Chat Right */}
        <AutonixSplitCta />
      </main>

      {/* 8. Autonix Light Porcelain Footer */}
      <AutonixFooter />

      {/* Interactive Tool Execution Modal */}
      <ActiveToolModal
        tool={activeTool}
        onClose={() => setActiveTool(null)}
      />

      {/* Command Palette (⌘K) */}
      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onSelectTool={(tool) => setActiveTool(tool)}
      />

      {/* Floating Audience Feedback & Feature Request Widget */}
      <FeedbackModal />
    </div>
  );
}
