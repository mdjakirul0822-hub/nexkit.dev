import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/context/ThemeContext";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NexKit — Powerful Developer Tools. One Simple Workspace.",
  description: "Fast. Secure. No Signup Required. Boost your productivity with our collection of free developer tools and Next.js SaaS starter kit.",
  keywords: [
    "developer tools",
    "micro tools",
    "json to typescript",
    "jwt decoder",
    "curl to fetch",
    "markdown cleaner",
    "saas cost calculator",
    "pii redactor",
  ],
  authors: [{ name: "NexKit Labs" }],
  metadataBase: new URL("https://nexkit.dev"),
  openGraph: {
    title: "NexKit — Powerful Developer Tools. One Simple Workspace.",
    description: "100% private in-browser micro-tools and developer utilities.",
    url: "https://nexkit.dev",
    siteName: "NexKit",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NexKit.dev — Developer Tools for Modern Web",
    description: "Fast, secure, 100% client-side developer workspace.",
  },
};

export const viewport: Viewport = {
  themeColor: "#04060a",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="teal"
      className={`${geistSans.variable} ${geistMono.variable} dark`}
    >
      <body className="min-h-screen text-[#f1f5f9] antialiased bg-transparent relative">
        <ThemeProvider>
          {/* Full-Website Smooth Animated Ambient Background */}
          <AnimatedBackground />

          {/* The Translucent App Content */}
          <div className="relative z-10">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
