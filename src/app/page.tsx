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
    <div className="min-h-screen bg-[#07090e] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Top sticky navbar */}
      <Navbar
        onOpenCommand={() => setIsCommandOpen(true)}
        onSelectCategory={(cat) => setSelectedCategory(cat as ToolCategory)}
      />

      {/* Cyber Background Glow Elements */}
      <div className="fixed inset-0 cyber-grid opacity-30 pointer-events-none -z-10" />

      <main>
        {/* Hero Section */}
        <Hero
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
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

        {/* Flagship Monetization Section: NexKit Pro Boilerplate */}
        <ProBoilerplateSection />
      </main>

      {/* Footer */}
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
