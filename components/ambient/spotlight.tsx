"use client";

import { useEffect } from "react";

export function Spotlight() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (coarse || reduce) return;

    const root = document.documentElement;
    let rafId = 0;
    let pendingX = 0;
    let pendingY = 0;

    const flush = () => {
      rafId = 0;
      root.style.setProperty("--mx", `${pendingX}px`);
      root.style.setProperty("--my", `${pendingY}px`);
    };

    const onMove = (e: PointerEvent) => {
      pendingX = e.clientX;
      pendingY = e.clientY;
      if (!rafId) rafId = requestAnimationFrame(flush);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return <div aria-hidden className="amb-spot" />;
}
