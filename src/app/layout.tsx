import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider } from "@/context/ThemeContext";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { PwaRegistrar } from "@/components/PwaRegistrar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nexkit.dev"),
  applicationName: "NexKit",
  manifest: "/manifest.webmanifest",
  title: {
    default: "NexKit — 26+ Autonomous Developer Tools & AI Workflows | 100% Free & Client-Side",
    template: "%s | NexKit.dev",
  },
  description:
    "Fast, private, browser-native developer tools. Zero telemetry, sub-millisecond AST compilation, multi-AI prompt arena, cascade routers, and typesafe schema generators with zero signup.",
  keywords: [
    "developer tools",
    "client-side dev tools",
    "free developer utilities",
    "multi ai playground",
    "ai cascade router",
    "prompt token optimizer",
    "json to typescript zod",
    "curl to fetch",
    "pii redactor",
    "jwt inspector",
    "cron humanizer",
    "nexkit",
    "nexvoro studio",
    "browser tools without signup",
  ],
  authors: [{ name: "NexKit Engineering", url: "https://nexkit.dev" }],
  creator: "Nexvoro Studio",
  publisher: "NexKit",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "NexKit",
  },
  alternates: {
    canonical: "https://nexkit.dev",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "NexKit — 26+ Autonomous Developer Tools & AI Workflows",
    description:
      "100% private in-browser micro-tools, AI cascade routers, and typesafe generators. Free forever with zero telemetry.",
    url: "https://nexkit.dev",
    siteName: "NexKit",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NexKit — 100% Client-Side Developer Workstation",
    description:
      "Fast, secure, 100% browser-local developer utilities with zero server telemetry.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f3f0" },
    { media: "(prefers-color-scheme: dark)", color: "#111827" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const globalSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://nexkit.dev/#organization",
        name: "NexKit",
        url: "https://nexkit.dev",
        logo: "https://nexkit.dev/icons/icon-512.png",
        sameAs: [
          "https://nexvoro.tech",
          "https://github.com/mdjakirul0822-hub/nexkit.dev",
          "https://x.com",
        ],
        parentOrganization: {
          "@type": "Organization",
          name: "Nexvoro Studio",
          url: "https://nexvoro.tech",
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://nexkit.dev/#website",
        url: "https://nexkit.dev",
        name: "NexKit Developer Platform",
        description: "100% private in-browser developer micro-tools and AI agent workflows.",
        publisher: {
          "@id": "https://nexkit.dev/#organization",
        },
        potentialAction: {
          "@type": "SearchAction",
          target: "https://nexkit.dev/tools?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://nexkit.dev/#application",
        name: "NexKit Autonomous Developer Suite",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "All modern web browsers",
        browserRequirements: "Requires JavaScript. Runs 100% client-side in browser sandbox.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalSchema) }}
        />
      </head>
      <body className="min-h-screen text-[#111827] antialiased bg-[#f4f3f0] relative">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#111827] focus:text-white focus:text-xs focus:font-bold focus:shadow-lg"
        >
          Skip to main content
        </a>

        <ThemeProvider>
          <AnimatedBackground />

          <div className="relative z-10">
            {children}
          </div>

          <PwaRegistrar />
          <Analytics />
          <SpeedInsights />
        </ThemeProvider>
      </body>
    </html>
  );
}
