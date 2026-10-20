"use client";

import React, { useState, useRef } from 'react';
import { Upload, Download, ImageIcon, Sliders, CheckCircle2, ShieldCheck } from 'lucide-react';

export function ImageCompressorStudio() {
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [compressedUrl, setCompressedUrl] = useState<string | null>(null);
  const [quality, setQuality] = useState<number>(80);
  const [originalSize, setOriginalSize] = useState<number>(0);
  const [compressedSize, setCompressedSize] = useState<number>(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const compressImage = (file: File, q: number) => {
    setIsProcessing(true);
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(img, 0, 0);

        canvas.toBlob(
          (blob) => {
            if (blob) {
              setCompressedSize(blob.size);
              const url = URL.createObjectURL(blob);
              setCompressedUrl(url);
            }
            setIsProcessing(false);
          },
          'image/jpeg',
          q / 100
        );
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setOriginalFile(file);
      setOriginalSize(file.size);
      const url = URL.createObjectURL(file);
      setOriginalUrl(url);
      compressImage(file, quality);
    }
  };

  const handleQualityChange = (newQuality: number) => {
    setQuality(newQuality);
    if (originalFile) {
      compressImage(originalFile, newQuality);
    }
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`;
  };

  const savingsPercent =
    originalSize > 0 && compressedSize > 0
      ? Math.max(0, Math.round(((originalSize - compressedSize) / originalSize) * 100))
      : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs font-mono text-emerald-300">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>100% Client-Side. Your images are compressed right in your browser canvas.</span>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-900/50 text-emerald-200">Local Only</span>
      </div>

      {!originalFile ? (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="p-12 border-2 border-dashed border-white/15 rounded-3xl bg-black/40 hover:bg-black/60 hover:border-emerald-500/50 transition-all cursor-pointer text-center space-y-3 group"
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />
          <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-950/60 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
            <Upload className="w-7 h-7" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">Click or drag an image here to compress</h4>
            <p className="text-xs text-slate-400 mt-1">Supports PNG, JPEG, WebP, SVG (No upload to server)</p>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Quality Slider */}
          <div className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-slate-300 flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-emerald-400" />
                Compression Quality: <strong>{quality}%</strong>
              </span>
              <span className="text-xs font-mono text-emerald-400 font-bold">
                {savingsPercent}% Smaller
              </span>
            </div>
            <input
              type="range"
              min="10"
              max="95"
              value={quality}
              onChange={(e) => handleQualityChange(Number(e.target.value))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>

          {/* Before & After comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Original */}
            <div className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>Original</span>
                <span className="text-slate-300 font-bold">{formatSize(originalSize)}</span>
              </div>
              <div className="h-48 rounded-xl bg-black/60 border border-white/5 overflow-hidden flex items-center justify-center">
                {originalUrl && (
                  <img src={originalUrl} alt="Original" className="max-h-full max-w-full object-contain" />
                )}
              </div>
            </div>

            {/* Compressed */}
            <div className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>Compressed</span>
                <span className="text-emerald-400 font-bold">{formatSize(compressedSize)}</span>
              </div>
              <div className="h-48 rounded-xl bg-black/60 border border-white/5 overflow-hidden flex items-center justify-center">
                {compressedUrl && (
                  <img src={compressedUrl} alt="Compressed" className="max-h-full max-w-full object-contain" />
                )}
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-between gap-4 pt-2">
            <button
              onClick={() => {
                setOriginalFile(null);
                setOriginalUrl(null);
                setCompressedUrl(null);
              }}
              className="px-4 py-2 rounded-xl border border-white/10 text-xs font-mono text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              Choose Another Image
            </button>

            {compressedUrl && (
              <a
                href={compressedUrl}
                download={`compressed_${originalFile.name.replace(/\.[^/.]+$/, '')}.jpg`}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs font-mono shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02]"
              >
                <Download className="w-4 h-4" />
                <span>Download Compressed ({formatSize(compressedSize)})</span>
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
