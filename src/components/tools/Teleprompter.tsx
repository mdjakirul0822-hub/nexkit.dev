"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Maximize2, Minimize2, FlipHorizontal, Eye, Clock, Type } from 'lucide-react';

const SAMPLE_SCRIPT = `Welcome to NexKit.dev — the next-generation micro-tool workstation built specifically for modern developers, AI engineers, and fast-moving SaaS founders.

Today, I want to show you how you can save hours of tedious manual setup every single week.

First, look at the visual pipeline. Instead of opening five different tabs for JSON formatting, TypeScript interfaces, and Zod validators, you simply paste your payload once.

Everything updates in real time across the entire canvas.

Next, notice how all processing is strictly client-side. We believe your API keys, JWT tokens, and private database configurations should never touch an external server.

Thank you for watching, and welcome to the future of developer tooling.`;

export function Teleprompter() {
  const [script, setScript] = useState(SAMPLE_SCRIPT);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(30); // 10 to 100
  const [fontSize, setFontSize] = useState(32); // 20 to 60
  const [isMirrored, setIsMirrored] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showEyeGuide, setShowEyeGuide] = useState(true);

  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Calculate words and estimated minutes
  const words = script.trim().split(/\s+/).filter(Boolean).length;
  const estimatedSeconds = Math.round((words / 140) * 60);
  const minutes = Math.floor(estimatedSeconds / 60);
  const seconds = estimatedSeconds % 60;

  // Auto-scroll loop
  useEffect(() => {
    let lastTime: number | null = null;

    const scrollLoop = (time: number) => {
      if (lastTime !== null && scrollRef.current && isPlaying) {
        const delta = (time - lastTime) / 1000;
        // speed scale: pixels per second
        scrollRef.current.scrollTop += delta * (speed * 2.2);

        // Auto pause at bottom
        if (
          scrollRef.current.scrollTop + scrollRef.current.clientHeight >=
          scrollRef.current.scrollHeight - 5
        ) {
          setIsPlaying(false);
        }
      }
      lastTime = time;
      if (isPlaying) {
        animationFrameRef.current = requestAnimationFrame(scrollLoop);
      }
    };

    if (isPlaying) {
      animationFrameRef.current = requestAnimationFrame(scrollLoop);
    } else if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [isPlaying, speed]);

  // Spacebar hotkey to toggle play/pause
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleReset = () => {
    setIsPlaying(false);
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  return (
    <div ref={containerRef} className="space-y-4 bg-[#07090e]">
      {/* Top Bar Controls */}
      <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-300">
        {/* Play/Pause & Reset */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg font-bold text-xs transition-all shadow-lg ${
              isPlaying
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30'
                : 'bg-cyan-500 hover:bg-cyan-400 text-black shadow-cyan-500/20'
            }`}
          >
            {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
            <span>{isPlaying ? 'Pause' : 'Start'}</span>
          </button>

          <button
            onClick={handleReset}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
            title="Reset to top"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <span className="text-[11px] text-slate-500 hidden sm:inline">(Press Space to Toggle)</span>
        </div>

        {/* Sliders for Speed & Size */}
        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2">
            <span>Speed: {speed}</span>
            <input
              type="range"
              min="10"
              max="100"
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="accent-cyan-400 w-20 h-1 bg-slate-800 rounded"
            />
          </label>

          <label className="flex items-center gap-2">
            <Type className="w-3.5 h-3.5 text-slate-400" />
            <span>Size: {fontSize}px</span>
            <input
              type="range"
              min="20"
              max="56"
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="accent-cyan-400 w-20 h-1 bg-slate-800 rounded"
            />
          </label>
        </div>

        {/* Mode Toggles */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMirrored(!isMirrored)}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border transition-all ${
              isMirrored
                ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40'
                : 'bg-slate-800 border-white/5 text-slate-400 hover:text-white'
            }`}
            title="Mirror for glass prompter"
          >
            <FlipHorizontal className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Mirror</span>
          </button>

          <button
            onClick={() => setShowEyeGuide(!showEyeGuide)}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border transition-all ${
              showEyeGuide
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                : 'bg-slate-800 border-white/5 text-slate-400 hover:text-white'
            }`}
            title="Toggle eye-line guide bar"
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Eye Guide</span>
          </button>

          <button
            onClick={toggleFullscreen}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            title="Fullscreen mode"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Prompter Canvas & Script Editor Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
        {/* Left: Script Editor (Hidden in Fullscreen) */}
        {!isFullscreen && (
          <div className="flex flex-col rounded-xl overflow-hidden border border-white/10 bg-[#090b12]">
            <div className="px-4 py-2.5 bg-slate-900/80 border-b border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
              <span>Script Editor</span>
              <div className="flex items-center gap-2 text-cyan-400">
                <Clock className="w-3 h-3" />
                <span>
                  {words} words • ~{minutes}m {seconds}s
                </span>
              </div>
            </div>
            <textarea
              value={script}
              onChange={(e) => setScript(e.target.value)}
              className="w-full h-[420px] p-4 font-sans text-xs bg-transparent text-slate-200 resize-none focus:outline-none focus:ring-0 leading-relaxed"
              placeholder="Paste or write your presentation / video script here..."
            />
          </div>
        )}

        {/* Right / Main: The Live Smooth Teleprompter Stage */}
        <div
          className={`relative rounded-xl overflow-hidden border border-white/10 bg-black flex flex-col ${
            isFullscreen ? 'lg:col-span-3 h-[90vh]' : 'lg:col-span-2 h-[465px]'
          }`}
        >
          {/* Eye Guide Bar */}
          {showEyeGuide && (
            <div className="pointer-events-none absolute top-1/2 left-0 right-0 -translate-y-1/2 h-16 bg-gradient-to-r from-cyan-500/10 via-cyan-500/20 to-cyan-500/10 border-y border-cyan-500/30 z-20 flex items-center justify-between px-4">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span className="text-[10px] font-mono tracking-widest uppercase text-cyan-400/80">
                EYE-LINE TARGET
              </span>
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            </div>
          )}

          {/* Scrolling text container */}
          <div
            ref={scrollRef}
            className={`w-full h-full overflow-y-auto px-8 sm:px-16 pt-32 pb-48 select-none ${
              isMirrored ? 'scale-x-[-1]' : ''
            }`}
            style={{
              scrollBehavior: 'auto',
            }}
          >
            <div
              className="text-white font-sans font-medium leading-relaxed tracking-wide text-center max-w-3xl mx-auto space-y-6"
              style={{ fontSize: `${fontSize}px`, lineHeight: 1.6 }}
            >
              {script.split('\n\n').map((paragraph, idx) => (
                <p key={idx} className="opacity-90 hover:opacity-100 transition-opacity">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
