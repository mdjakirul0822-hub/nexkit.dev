"use client";

import React, { useState, useEffect } from 'react';
import { AutonixNavbar } from '@/components/autonix/AutonixNavbar';
import { AutonixHero } from '@/components/autonix/AutonixHero';
import { AutonixFeatures } from '@/components/autonix/AutonixFeatures';
import { AutonixCommandCenter } from '@/components/autonix/AutonixCommandCenter';
import { AutonixToolsGrid } from '@/components/autonix/AutonixToolsGrid';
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

  const handleOpenTool = (toolId: string) => {
    const found = TOOLS.find((t) => t.id === toolId);
    if (found) {
      setActiveTool(found);
    } else {
      const fallback = TOOLS.find(
        (t) =>
          t.name.toLowerCase().includes(toolId.toLowerCase()) ||
          t.id.includes(toolId.toLowerCase())
      );
      if (fallback) setActiveTool(fallback);
    }
  };

  const handleOpenArena = () => {
    handleOpenTool('multi-ai-playground');
  };

  const handleExploreTools = () => {
    const el = document.getElementById('tools-showcase');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      setIsCommandOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 selection:bg-orange-500/30 selection:text-orange-200 font-sans">
      {/* 1. Autonix-Style Luxury Header */}
      <AutonixNavbar
        onOpenCommand={() => setIsCommandOpen(true)}
        onOpenArena={handleOpenArena}
      />

      <main className="space-y-4">
        {/* 2. Autonix-Style Iconic Hero Section */}
        <AutonixHero
          onOpenArena={handleOpenArena}
          onExploreTools={handleExploreTools}
        />

        {/* 3. "More Than Chat. Real Work Gets Done." Feature Bento */}
        <AutonixFeatures
          onSelectFeature={(featId) => {
            if (featId === 'connect') handleOpenTool('agent-router-studio');
            else if (featId === 'secure') handleOpenTool('prompt-security-guard');
            else handleOpenArena();
          }}
        />

        {/* 4. "A Command Center for Your AI Workforce" Dashboard Section */}
        <AutonixCommandCenter
          onActionClick={() => handleOpenTool('agent-router-studio')}
        />

        {/* 5. Complete 27+ Autonomous Tools Showcase Grid */}
        <AutonixToolsGrid
          onOpenTool={handleOpenTool}
          onOpenCommand={() => setIsCommandOpen(true)}
        />

        {/* 6. "Simple, Transparent Pricing" Section */}
        <AutonixPricing
          onSelectPlan={() => handleOpenArena()}
        />

        {/* 7. Split-Screen Bottom CTA with Live Chat Bubbles */}
        <AutonixSplitCta
          onDemoClick={handleOpenArena}
          onExploreClick={handleExploreTools}
        />
      </main>

      {/* 8. Autonix-Style Luxury Footer */}
      <AutonixFooter />

      {/* Interactive Tool Modal */}
      <ActiveToolModal
        tool={activeTool}
        onClose={() => setActiveTool(null)}
      />

      {/* Command Palette (Cmd + K / Search) */}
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
