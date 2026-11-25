import React from 'react';
import type { Metadata } from 'next';
import ToolsCatalogClient from './ToolsCatalogClient';

export const metadata: Metadata = {
  title: 'All 26 Developer Micro-Tools & AI Workflows',
  description:
    'Explore the complete directory of 26+ client-side developer utilities, multi-AI playgrounds, token estimators, schema converters, and security checkers.',
  alternates: {
    canonical: 'https://nexkit.dev/tools',
  },
  openGraph: {
    title: 'All 26 Developer Micro-Tools — NexKit.dev',
    description: '100% private in-browser micro-tools, AI routers, and typesafe converters.',
    url: 'https://nexkit.dev/tools',
    siteName: 'NexKit',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'All 26 Developer Micro-Tools — NexKit.dev',
    description: '100% private in-browser micro-tools, AI routers, and typesafe converters.',
  },
};

export default function ToolsCatalogPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://nexkit.dev',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Tools Catalog',
        item: 'https://nexkit.dev/tools',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolsCatalogClient />
    </>
  );
}
