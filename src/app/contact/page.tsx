import React from 'react';
import type { Metadata } from 'next';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
  title: 'Contact Engineering & Support — NexKit',
  description:
    'Get in touch with the NexKit engineering team and Nexvoro Studio for feature requests, bug reports, custom AI agent integrations, and enterprise support.',
  alternates: {
    canonical: 'https://nexkit.dev/contact',
  },
  openGraph: {
    title: 'Contact NexKit Engineering & Support',
    description: 'Direct communication channels with the NexKit core team.',
    url: 'https://nexkit.dev/contact',
  },
};

export default function ContactPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        '@id': 'https://nexkit.dev/contact#page',
        name: 'Contact NexKit Team',
        description: 'Get in touch with the NexKit engineering team and Nexvoro Studio.',
        url: 'https://nexkit.dev/contact',
      },
      {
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
            name: 'Contact',
            item: 'https://nexkit.dev/contact',
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ContactClient />
    </>
  );
}
