"use client";

import { useEffect, useState } from "react";

const fmt = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Dhaka",
  hour: "numeric",
  minute: "2-digit",
});

function dhakaTime() {
  return fmt.format(new Date());
}

export function LiveClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    setTime(dhakaTime());
    const id = window.setInterval(() => setTime(dhakaTime()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-ink-3 bg-ink-1/70 px-3 py-1.5 text-xs text-fg/85 backdrop-blur">
      <span className="relative flex h-2 w-2">
        <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-70" />
        <span className="relative inline-block h-2 w-2 rounded-full bg-emerald-400" />
      </span>
      <span className="font-medium text-fg/90">Open to work</span>
      <span className="text-fg/40">·</span>
      <span className="tabular-nums text-muted">
        {time ?? "—:—"} <span className="text-fg/40">Dhaka</span>
      </span>
    </div>
  );
}
