import Link from "next/link";
import { now } from "@/data/now";
import { Reveal } from "@/components/reveal";

export function NowTeaser() {
  return (
    <section aria-label="Now" className="py-12 sm:py-16">
      <div className="container-edge max-w-3xl">
        <Reveal>
          <Link
            href="/now"
            className="group flex items-center justify-between gap-6 rounded-2xl border border-ink-3 bg-ink-1/60 p-5 backdrop-blur transition hover:border-accent/40 hover:bg-ink-2/70 sm:p-6"
          >
            <div className="flex min-w-0 items-center gap-4">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-block h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-soft">
                  Now · Updated {now.updated}
                </p>
                <p className="mt-1 truncate text-sm text-fg/85 sm:text-base">
                  Curious what I&apos;m building right now?
                </p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-accent transition group-hover:text-pop">
              /now
              <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 11 11 5" />
                <path d="M6 5h5v5" />
              </svg>
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
