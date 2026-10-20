import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "NexKit — The Future Micro-Tool Hub & Developer Workstation",
  description: "Lightning-fast, 100% client-side privacy-first micro-tools, AI agent schema architects, and the flagship NexKit SaaS Boilerplate for modern builders.",
  keywords: [
    "developer tools",
    "micro tools",
    "json to typescript",
    "zod schema generator",
    "curl to fetch",
    "ai function calling",
    "jwt inspector",
    "saas boilerplate",
    "nextjs 15 starter",
  ],
  authors: [{ name: "NexKit Labs" }],
  metadataBase: new URL("https://nexkit.dev"),
  openGraph: {
    title: "NexKit — Future Micro-Tool Hub & Developer Workstation",
    description: "100% private in-browser micro-tools, AI function schemas, and high-converting Next.js boilerplate.",
    url: "https://nexkit.dev",
    siteName: "NexKit",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NexKit — Future Micro-Tool Hub",
    description: "Zero server tracking. Lightning-fast developer tools & boilerplate engine.",
  },
};

export const viewport: Viewport = {
  themeColor: "#05070c",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark`}
    >
      <body className="min-h-screen text-[#f1f5f9] selection:bg-cyan-500/30 selection:text-cyan-200 antialiased bg-transparent relative">
        {/* Full-Website Smooth Animated Ambient Background */}
        <AnimatedBackground />

        {/* The Translucent App Content */}
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}
