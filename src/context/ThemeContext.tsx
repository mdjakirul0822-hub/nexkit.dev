"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

export type ColorTheme = 'teal' | 'purple' | 'amber' | 'rose' | 'emerald' | 'blue';

export interface ThemeConfig {
  id: ColorTheme;
  name: string;
  tagline: string;
  primary: string;
  secondary: string;
  dotColor: string;
  badge: string;
}

export const AVAILABLE_THEMES: ThemeConfig[] = [
  {
    id: 'teal',
    name: 'Cyber Teal',
    tagline: 'Fresh • Clean • Professional',
    primary: '#06b6d4',
    secondary: '#10b981',
    dotColor: 'bg-cyan-400',
    badge: 'Popular',
  },
  {
    id: 'purple',
    name: 'Electric Purple',
    tagline: 'Creative • Stylish • Modern',
    primary: '#a855f7',
    secondary: '#6366f1',
    dotColor: 'bg-purple-500',
    badge: 'Modern',
  },
  {
    id: 'amber',
    name: 'Solar Amber',
    tagline: 'Warm • Modern • Premium',
    primary: '#f59e0b',
    secondary: '#ea580c',
    dotColor: 'bg-amber-400',
    badge: 'Warm',
  },
  {
    id: 'rose',
    name: 'Neon Rose',
    tagline: 'Vibrant • Bold • Futuristic',
    primary: '#f43f5e',
    secondary: '#fb7185',
    dotColor: 'bg-rose-500',
    badge: 'Bold',
  },
  {
    id: 'emerald',
    name: 'Matrix Emerald',
    tagline: 'Hacker • Terminal • Crisp',
    primary: '#10b981',
    secondary: '#059669',
    dotColor: 'bg-emerald-400',
    badge: 'Hacker',
  },
  {
    id: 'blue',
    name: 'Linear Blue',
    tagline: 'Precision • Deep • Sleek',
    primary: '#3b82f6',
    secondary: '#2563eb',
    dotColor: 'bg-blue-500',
    badge: 'Sleek',
  },
];

interface ThemeContextType {
  theme: ColorTheme;
  setTheme: (theme: ColorTheme) => void;
  availableThemes: ThemeConfig[];
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'teal',
  setTheme: () => {},
  availableThemes: AVAILABLE_THEMES,
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ColorTheme>('teal');

  useEffect(() => {
    const saved = localStorage.getItem('nexkit_theme') as ColorTheme | null;
    const validThemes = AVAILABLE_THEMES.map((t) => t.id);
    if (saved && validThemes.includes(saved)) {
      setThemeState(saved);
      document.documentElement.setAttribute('data-theme', saved);
    } else {
      document.documentElement.setAttribute('data-theme', 'teal');
    }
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
