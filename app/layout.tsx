import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NeuroLens - Think Faster. Work Smarter.",
  description:
    "NeuroLens supercharges your productivity with AI that learns your style — from emails to strategy. Context-aware writing, lightning speed, and privacy by design.",
  keywords: [
    "AI productivity",
    "AI assistant",
    "writing assistant",
    "productivity tool",
    "AI writing",
  ],
  authors: [{ name: "NeuroLens Labs" }],
  creator: "NeuroLens Labs",
  publisher: "NeuroLens Labs",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://neurolens.ai",
    title: "NeuroLens - Think Faster. Work Smarter.",
    description:
      "AI-powered productivity assistant that learns your style. Context-aware writing, lightning speed, and privacy by design.",
    siteName: "NeuroLens",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "NeuroLens - AI Productivity Assistant",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NeuroLens - Think Faster. Work Smarter.",
    description:
      "AI-powered productivity assistant that learns your style.",
    images: ["/og-image.png"],
    creator: "@neurolens",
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
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
