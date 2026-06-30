import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Live Market AI Agent Platform | Sotuv Markazi",
  description:
    "An ultra-modern Live Market AI Agent Platform with real-time pricing, glassmorphic UI, and an embedded AI co-pilot — Sotuv Markaziga Xush Kelibsiz!",
  keywords: ["live market", "AI agent", "sotuv", "market platform", "real-time pricing"],
  openGraph: {
    title: "Live Market AI Agent Platform",
    description: "Real-time market intelligence powered by AI",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
