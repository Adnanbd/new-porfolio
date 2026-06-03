"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

export function NavAvatar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("home");
    if (!hero) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        // Hero is "in view" while any of it intersects the viewport (minus nav height).
        // When it scrolls fully out → show the avatar in the nav.
        setShow(!entry.isIntersecting);
      },
      { rootMargin: "-64px 0px 0px 0px", threshold: 0 },
    );
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <div
      aria-hidden={!show}
      className={`flex items-center overflow-hidden transition-all duration-300 ease-out motion-reduce:transition-none ${
        show ? "w-8 opacity-100 mr-2" : "w-0 -translate-x-1 opacity-0"
      }`}
    >
      <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-ink-3 bg-ink-2">
        <Image
          src={profile.avatar}
          alt=""
          fill
          sizes="32px"
          className="object-cover"
        />
      </div>
    </div>
  );
}
