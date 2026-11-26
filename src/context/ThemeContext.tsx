"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

export type ColorTheme = 'dark' | 'neon';

export interface ThemeConfig {
  id: ColorTheme;
  name: string;
  tagline: string;
  primary: string;
  secondary: string;
  dotColor: string;
  badge: string;
  description: string;
}

export const AVAILABLE_THEMES: ThemeConfig[] = [
  {
    id: 'dark',
    name: 'Classic Dark',
    tagline: 'Minimal • Deep Obsidian • Subtle Glass',
    primary: '#38bdf8',
    secondary: '#818cf8',
    dotColor: 'bg-sky-400',
    badge: 'Default',
    description: 'Subtle and focused. Deep obsidian frosted glass with calm sky-blue accents designed for zero eye fatigue.',
  },
  {
    id: 'neon',
    name: 'Cyber Neon',
    tagline: 'Electric Cyan • Hot Magenta • High-Glow',
    primary: '#00f0ff',
    secondary: '#ff007f',
    dotColor: 'bg-[#00f0ff]',
    badge: 'Neon Glow',
    description: 'Vibrant cyberpunk aesthetic with glowing neon rim lighting, high-voltage cyan accents, and neon particles.',
  },
];

interface ThemeContextType {
  theme: ColorTheme;
  setTheme: (theme: ColorTheme) => void;
  availableThemes: ThemeConfig[];
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'dark',
  setTheme: () => {},
  availableThemes: AVAILABLE_THEMES,
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ColorTheme>('dark');

  useEffect(() => {
    const saved = localStorage.getItem('nexkit_theme') as ColorTheme | null;
    const resolved: ColorTheme = saved === 'neon' ? 'neon' : 'dark';
    document.documentElement.setAttribute('data-theme', resolved);
    const raf = window.requestAnimationFrame(() => {
      setThemeState(resolved);
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const setTheme = (newTheme: ColorTheme) => {
    setThemeState(newTheme);
    localStorage.setItem('nexkit_theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, availableThemes: AVAILABLE_THEMES }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
