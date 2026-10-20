"use client";

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/Hero';
import { HowNexKitWorks } from '@/components/HowNexKitWorks';
import { CtaBanner } from '@/components/CtaBanner';
import { Footer } from '@/components/layout/Footer';
import { ActiveToolModal } from '@/components/ActiveToolModal';
import { CommandPalette } from '@/components/CommandPalette';
import { FeedbackModal } from '@/components/FeedbackModal';
import { TOOLS } from '@/data/tools';
import { MicroTool, ToolCategory } from '@/types';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ToolCategory>('all');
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
      // Fallback search
      const fallback = TOOLS.find((t) =>
        t.name.toLowerCase().includes(toolId.toLowerCase()) ||
        t.id.includes(toolId.toLowerCase())
      );
      if (fallback) setActiveTool(fallback);
    }
  };

  return (
    <div className="min-h-screen text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* 1. Header / Navbar matching exact photo */}
      <Navbar
        onOpenCommand={() => setIsCommandOpen(true)}
        onSelectCategory={(cat) => setSelectedCategory(cat as ToolCategory)}
      />

      <main>
        {/* 2. Hero + Popular Categories + Featured Tools matching exact photo */}
        <Hero
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => {
            setSelectedCategory(cat as ToolCategory);
            // Optionally open command palette with category pre-filtered
            setIsCommandOpen(true);
          }}
          onOpenTool={handleOpenTool}
          onOpenCommand={() => setIsCommandOpen(true)}
        />

        {/* 3. How NexKit Works matching exact photo */}
        <HowNexKitWorks />

        {/* 4. Ready to Boost Your Productivity? CTA Banner matching exact photo */}
        <CtaBanner onExploreClick={() => setIsCommandOpen(true)} />
      </main>

      {/* 5. Translucent Glass Footer matching exact photo */}
      <Footer />

      {/* Interactive Tool Modal (Opens 100% Client-Side Micro-Tools) */}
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
