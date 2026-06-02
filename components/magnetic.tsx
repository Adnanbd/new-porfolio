"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  strength?: number;
  max?: number;
  className?: string;
};

export function Magnetic({ children, strength = 0.22, max = 8, className = "" }: Props) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    let tx = 0;
    let ty = 0;

    const apply = () => {
      rafId = 0;
      el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
    };

    const clamp = (n: number) => Math.max(-max, Math.min(max, n));

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      tx = clamp((e.clientX - cx) * strength);
      ty = clamp((e.clientY - cy) * strength);
      if (!rafId) rafId = requestAnimationFrame(apply);
    };

    const onLeave = () => {
      tx = 0;
      ty = 0;
      el.style.transition = "transform 300ms cubic-bezier(.2,.8,.2,1)";
      el.style.transform = "translate3d(0,0,0)";
      window.setTimeout(() => {
        if (el) el.style.transition = "";
      }, 320);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [strength, max]);

  return (
    <span ref={ref} className={`inline-block will-change-transform ${className}`}>
      {children}
    </span>
  );
}
