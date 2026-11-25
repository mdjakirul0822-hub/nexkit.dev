"use client";

import { useEffect } from 'react';

export function PwaRegistrar() {
  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      'serviceWorker' in navigator &&
      process.env.NODE_ENV === 'production'
    ) {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {
        // Silent fallback when service workers are restricted (e.g., private browsing)
      });
    }
  }, []);

  return null;
}
