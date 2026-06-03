import type { Metadata } from "next";
import Link from "next/link";
import { now } from "@/data/now";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Now",
  description: `What ${profile.name} is focused on right now — updated ${now.updated}.`,
  alternates: { canonical: "/now" },
  openGraph: {
    title: `Now — ${profile.name}`,
    description: `What ${profile.name} is focused on right now.`,
    url: `${profile.url}/now`,
    type: "article",
  },
};

export default function NowPage() {
  return (
    <main id="main" className="container-edge max-w-2xl py-24 sm:py-32">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] text-muted transition hover:text-fg"
      >
        <svg aria-hidden viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="m10 12-4-4 4-4" />
        </svg>
        Back
      </Link>

      <header className="mt-10">
        <p className="eyebrow">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-block h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Now · Updated {now.updated}
        </p>
        <h1 className="h1 mt-4">Right now.</h1>
        <p className="lead mt-6">{now.intro}</p>
      </header>

      <ol className="mt-12 space-y-4">
        {now.items.map((it, i) => (
          <li key={i} className="card p-5 sm:p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-soft">
              {it.category}
            </p>
            <p className="mt-2 text-lg text-fg/90">{it.text}</p>
          </li>
        ))}
      </ol>

      <p className="mt-12 text-sm text-muted">
        Want to chat about any of it? <a href={`mailto:${profile.email}`} className="text-accent hover:text-pop">{profile.email}</a>
      </p>
    </main>
  );
}
