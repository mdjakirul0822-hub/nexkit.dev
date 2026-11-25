import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'NexKit — 26+ Free Client-Side Developer Tools & AI Workflows',
    short_name: 'NexKit',
    description:
      'Fast, 100% private in-browser developer utilities, multi-AI prompt arena, cascade routers, and typesafe schema compilers with zero telemetry.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'any',
    background_color: '#f4f3f0',
    theme_color: '#111827',
    categories: ['developer tools', 'productivity', 'utilities'],
    icons: [
      {
        src: '/icons/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-maskable-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
    shortcuts: [
      {
        name: 'All 26 Tools',
        short_name: 'All Tools',
        description: 'Browse and search all 26 client-side developer utilities',
        url: '/tools',
        icons: [{ src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }],
      },
      {
        name: 'Multi-AI Arena',
        short_name: 'AI Arena',
        description: 'Compare Top 10 AI models side-by-side with private BYOK keys',
        url: '/tools/multi-ai-playground',
        icons: [{ src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }],
      },
      {
        name: 'JSON to TypeScript & Zod',
        short_name: 'JSON to Zod',
        description: 'Compile JSON payloads into strict TypeScript & Zod schemas',
        url: '/tools/json-to-typescript-zod',
        icons: [{ src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }],
      },
      {
        name: 'JWT Inspector',
        short_name: 'JWT Decode',
        description: 'Inspect JWT claims and expiration 100% locally in browser',
        url: '/tools/jwt-inspector',
        icons: [{ src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }],
      },
    ],
  };
}
