import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/nav";

export const metadata: Metadata = {
  title: "404 — Not here",
  description: "The page you were after doesn't exist.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main" className="container-edge flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
        <p className="eyebrow">404</p>
        <h1 className="h1 mt-4">Not here.</h1>
        <p className="lead mt-6 max-w-md">
          The page you were after doesn&apos;t exist (anymore). Want me to point you somewhere useful?
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn btn-primary">
            Home
          </Link>
          <Link href="/now" className="btn btn-ghost">
            What I&apos;m doing now
          </Link>
        </div>
        <p className="mt-12 text-xs uppercase tracking-[0.18em] text-muted">
          Tip · press{" "}
          <kbd className="rounded border border-ink-4 bg-ink-2 px-1.5 py-px font-mono text-[10px] normal-case">⌘K</kbd>{" "}
          to search the site
        </p>
      </main>
    </>
  );
}
