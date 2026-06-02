"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [section, setSection] = useState("Home");

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      setProgress(p);
    };
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const els = SECTIONS
      .map((s) => ({ s, el: document.getElementById(s.id) }))
      .filter((x): x is { s: typeof SECTIONS[number]; el: HTMLElement } => x.el !== null);
    if (els.length === 0) return;

    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          visible.set(e.target.id, e.intersectionRatio);
        }
        let bestId = "home";
        let bestRatio = -1;
        for (const [id, r] of visible) {
          if (r > bestRatio) { bestRatio = r; bestId = id; }
        }
        const label = SECTIONS.find((s) => s.id === bestId)?.label ?? "Home";
        setSection(label);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    els.forEach(({ el }) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-4 md:flex"
    >
      <span
        key={section}
        className="font-mono text-[10px] uppercase tracking-[0.35em] text-muted [writing-mode:vertical-rl] animate-fade-up"
      >
        {section}
      </span>
      <div className="relative h-48 w-px overflow-hidden rounded-full bg-ink-3">
        <div
          className="absolute inset-x-0 top-0 origin-top bg-gradient-to-b from-accent to-accent-soft transition-[height] duration-150 ease-out"
          style={{ height: `${progress * 100}%` }}
        />
      </div>
      <span className="font-mono text-[10px] tabular-nums text-muted">
        {Math.round(progress * 100).toString().padStart(2, "0")}
      </span>
    </div>
  );
}
