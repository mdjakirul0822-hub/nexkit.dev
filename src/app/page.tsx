"use client";

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/Hero';
import { MvpSuiteSection } from '@/components/MvpSuiteSection';
import { PipelineCanvas } from '@/components/PipelineCanvas';
import { ToolsGrid } from '@/components/ToolsGrid';
import { ActiveToolModal } from '@/components/ActiveToolModal';
import { CommandPalette } from '@/components/CommandPalette';
import { FeedbackModal } from '@/components/FeedbackModal';
import { ThemeShowcaseBar } from '@/components/ThemeShowcaseBar';
import { ProBoilerplateSection } from '@/components/ProBoilerplateSection';
import { Footer } from '@/components/layout/Footer';
import { TOOLS } from '@/data/tools';
import { MicroTool, ToolCategory } from '@/types';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ToolCategory>('all');
  const [activeTool, setActiveTool] = useState<MicroTool | null>(null);
  const [isCommandOpen, setIsCommandOpen] = useState(false);

  return (
    <div className="min-h-screen text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Top Translucent Glass Navbar */}
      <Navbar
        onOpenCommand={() => setIsCommandOpen(true)}
        onSelectCategory={(cat) => setSelectedCategory(cat as ToolCategory)}
      />

      <main>
        {/* Hero Section matching exact reference */}
        <Hero
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => setSelectedCategory(cat as ToolCategory)}
          onOpenTool={(toolId) => {
            const found = TOOLS.find((t) => t.id === toolId);
            if (found) setActiveTool(found);
          }}
          onOpenCommand={() => setIsCommandOpen(true)}
        />

        {/* Core MVP 4-Tool Showcase */}
        <MvpSuiteSection onSelectTool={(tool) => setActiveTool(tool)} />

        {/* The Unique NexPipeline Visual Canvas */}
        <PipelineCanvas />

        {/* Filterable Micro-Tools Grid */}
        <ToolsGrid
          tools={TOOLS}
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
          onSelectTool={(tool) => setActiveTool(tool)}
        />

        {/* 3 Color Themes Selector Bar matching reference image */}
        <ThemeShowcaseBar />

        {/* Flagship Monetization Section: NexKit Pro Boilerplate */}
        <ProBoilerplateSection />
      </main>

      {/* Translucent Glass Footer */}
      <Footer />

      {/* Interactive Tool Modal */}
      <ActiveToolModal
        tool={activeTool}
        onClose={() => setActiveTool(null)}
      />

      {/* Command Palette (Cmd + K) */}
      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onSelectTool={(tool) => setActiveTool(tool)}
      />

      {/* Audience Feedback & Feature Request Floating Widget */}
      <FeedbackModal />
    </div>
  );
}
