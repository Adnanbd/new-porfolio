"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

type Props = {
  src: string;
  alt: string;
};

export function HeroAvatar({ src, alt }: Props) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const wrap = wrapRef.current;
    const inner = innerRef.current;
    if (!wrap || !inner) return;

    let scrollY = 0;
    let tiltX = 0;
    let tiltY = 0;
    let curScroll = 0;
    let curTiltX = 0;
    let curTiltY = 0;
    let rafId = 0;
    let active = false;

    const tick = () => {
      curScroll += (scrollY - curScroll) * 0.12;
      curTiltX += (tiltX - curTiltX) * 0.12;
      curTiltY += (tiltY - curTiltY) * 0.12;

      inner.style.transform = `translate3d(0, ${curScroll.toFixed(2)}px, 0) rotateX(${curTiltX.toFixed(2)}deg) rotateY(${curTiltY.toFixed(2)}deg)`;

      const more =
        Math.abs(scrollY - curScroll) > 0.2 ||
        Math.abs(tiltX - curTiltX) > 0.05 ||
        Math.abs(tiltY - curTiltY) > 0.05;
      if (more) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
        active = false;
      }
    };
    const kick = () => {
      if (!active) {
        active = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      const rect = wrap.getBoundingClientRect();
      const vh = window.innerHeight;
      const visible = rect.top < vh && rect.bottom > 0;
      if (!visible) return;
      scrollY = Math.max(-24, Math.min(24, (rect.top - vh / 2) * -0.05));
      kick();
    };

    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const onMove = (e: PointerEvent) => {
      if (coarse) return;
      const r = wrap.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      tiltY = Math.max(-5, Math.min(5, dx * 9));
      tiltX = Math.max(-5, Math.min(5, -dy * 9));
      kick();
    };
    const onLeave = () => {
      tiltX = 0;
      tiltY = 0;
      kick();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="relative aspect-square w-32 sm:w-40 lg:mx-auto lg:w-full lg:max-w-sm"
      style={{ perspective: "900px" }}
    >
      <div
        ref={innerRef}
        className="relative h-full w-full overflow-hidden rounded-full border border-ink-3 will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="(min-width: 1024px) 384px, 160px"
          className="object-cover"
        />
      </div>
    </div>
  );
}
