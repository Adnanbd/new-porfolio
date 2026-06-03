"use client";

import { useEffect } from "react";

export function Spotlight() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (coarse || reduce) return;

    const root = document.documentElement;

    // Start centred so the first reveal isn't a hard jump from 0,0.
    let curX = window.innerWidth / 2;
    let curY = window.innerHeight / 2;
    let tgtX = curX;
    let tgtY = curY;
    let rafId = 0;
    let active = false;

    const EASE = 0.12;
    const EPS = 0.4;

    const tick = () => {
      curX += (tgtX - curX) * EASE;
      curY += (tgtY - curY) * EASE;
      root.style.setProperty("--mx", `${curX}px`);
      root.style.setProperty("--my", `${curY}px`);
      if (Math.abs(tgtX - curX) > EPS || Math.abs(tgtY - curY) > EPS) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
        active = false;
      }
    };

    const onMove = (e: PointerEvent) => {
      tgtX = e.clientX;
      tgtY = e.clientY;
      if (!active) {
        active = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    root.style.setProperty("--mx", `${curX}px`);
    root.style.setProperty("--my", `${curY}px`);

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return <div aria-hidden className="amb-grid-cursor" />;
}
