import type { Metadata, Viewport } from "next";
import { Inter, Fraunces } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { profile } from "@/data/profile";
import { DotGrid } from "@/components/ambient/dot-grid";
import { Grain } from "@/components/ambient/grain";
import { Spotlight } from "@/components/ambient/spotlight";
import { CommandPalette } from "@/components/command-palette";
import { SkipLink } from "@/components/skip-link";
import { JsonLd } from "@/components/json-ld";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  axes: ["opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s — ${profile.name}`,
  },
  description: profile.bio,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: profile.url,
    siteName: profile.domain,
    title: `Hey! I'm ${profile.name}`,
    description: profile.bio,
  },
  twitter: {
    card: "summary_large_image",
    title: `Hey! I'm ${profile.name}`,
    description: profile.bio,
  },
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf6ee" },
    { media: "(prefers-color-scheme: dark)", color: "#1c1c1c" },
  ],
};

const FOUC_SCRIPT = `(function(){try{var t=localStorage.getItem('theme');if(!t)t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';var r=document.documentElement;r.dataset.theme=t;r.style.colorScheme=t;}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: FOUC_SCRIPT }} />
        <JsonLd />
      </head>
      <body>
        <SkipLink />
        <DotGrid />
        <Grain />
        <Spotlight />
        {children}
        <CommandPalette />
        <Analytics />
      </body>
    </html>
  );
}
