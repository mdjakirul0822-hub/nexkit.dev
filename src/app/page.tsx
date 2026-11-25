"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AutonixNavbar } from '@/components/autonix/AutonixNavbar';
import { AutonixHero } from '@/components/autonix/AutonixHero';
import { AutonixFeatures } from '@/components/autonix/AutonixFeatures';
import { AutonixCommandCenter } from '@/components/autonix/AutonixCommandCenter';
import { AutonixToolsGrid } from '@/components/autonix/AutonixToolsGrid';
import { NexvoroStudioBanner } from '@/components/autonix/NexvoroStudioBanner';
import { AutonixSplitCta } from '@/components/autonix/AutonixSplitCta';
import { AutonixFooter } from '@/components/autonix/AutonixFooter';
import { CommandPalette } from '@/components/CommandPalette';
import { FeedbackModal } from '@/components/FeedbackModal';

export default function HomePage() {
  const router = useRouter();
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
      <AutonixNavbar onOpenCommand={() => setIsCommandOpen(true)} />

      <main id="main-content">
        <AutonixHero
          onOpenCommand={() => setIsCommandOpen(true)}
          onExploreTools={() => {
            const el = document.getElementById('tools');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        <AutonixFeatures
          onSelectFeature={() => {
            const el = document.getElementById('tools');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        <AutonixCommandCenter />

        <AutonixToolsGrid onOpenCommand={() => setIsCommandOpen(true)} />

        <NexvoroStudioBanner />

        <AutonixSplitCta />
      </main>

      <AutonixFooter />

      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onSelectTool={(tool) => {
          setIsCommandOpen(false);
          router.push(`/tools/${tool.id}`);
        }}
      />

      <FeedbackModal />
    </div>
  );
}
