import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/providers/theme-provider";
import { QueryProvider } from "@/providers/query-provider";
import { DynamicBackground } from "@/components/layout/dynamic-background";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const sans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

const siteUrl = "https://pokemon-viewer.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Pokémon Viewer — A Pokédex from the future",
    template: "%s · Pokémon Viewer",
  },
  description:
    "Explore every Pokémon in stunning interactive 3D. Rotate, zoom and inspect 1000+ models, browse stats, abilities and evolutions in a premium futuristic Pokédex.",
  keywords: ["Pokémon", "Pokédex", "3D", "Three.js", "viewer", "models", "stats", "evolutions"],
  authors: [{ name: "Thiago Beraldo", url: "https://www.linkedin.com/in/thiagoberaldo06/" }],
  creator: "Thiago Beraldo",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Pokémon Viewer — A Pokédex from the future",
    description: "Explore every Pokémon in stunning interactive 3D.",
    siteName: "Pokémon Viewer",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pokémon Viewer — A Pokédex from the future",
    description: "Explore every Pokémon in stunning interactive 3D.",
    creator: "@thiagoberaldo",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f6fb" },
    { media: "(prefers-color-scheme: dark)", color: "#05060c" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sans.variable} ${mono.variable} antialiased`}>
        <ThemeProvider>
          <QueryProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-black"
            >
              Skip to content
            </a>
            <DynamicBackground />
            <div className="relative z-10 flex min-h-screen flex-col">
              <Navbar />
              <main id="main" className="flex-1">
                {children}
              </main>
              <Footer />
            </div>
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
