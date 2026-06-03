"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { profile } from "@/data/profile";

type Command = {
  id: string;
  label: string;
  hint?: string;
  group: "Jump" | "Action";
  keywords: string;
  run: () => void;
};

const EVENT_OPEN = "shoeb:palette-open";

function dispatchOpen() {
  window.dispatchEvent(new Event(EVENT_OPEN));
}

export function CommandPaletteTrigger() {
  return (
    <button
      type="button"
      onClick={dispatchOpen}
      aria-label="Open command palette"
      title="Command palette"
      className="hidden h-9 items-center gap-2 rounded-full border border-ink-3 bg-ink-1/70 px-3 text-xs font-medium text-fg/80 backdrop-blur transition hover:border-ink-5 hover:text-fg sm:inline-flex"
    >
      <svg aria-hidden viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="h-3.5 w-3.5">
        <circle cx="8.5" cy="8.5" r="5" />
        <path d="m17 17-3.5-3.5" />
      </svg>
      <span>Search</span>
      <kbd className="rounded border border-ink-4 bg-ink-2 px-1.5 py-px font-mono text-[10px] text-muted">⌘K</kbd>
    </button>
  );
}

function toggleTheme() {
  const r = document.documentElement;
  const next = r.dataset.theme === "light" ? "dark" : "light";
  r.dataset.theme = next;
  r.style.colorScheme = next;
  try { localStorage.setItem("theme", next); } catch { /* ignore */ }
}

function smoothScrollTo(hash: string) {
  const el = document.querySelector(hash);
  if (el) (el as HTMLElement).scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", hash);
}

function openExternal(href: string) {
  window.open(href, "_blank", "noopener,noreferrer");
}

function downloadFile(href: string, filename: string) {
  const a = document.createElement("a");
  a.href = href;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

async function copyToClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // best-effort fallback
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  const commands: Command[] = useMemo(() => {
    const github = profile.socials.find((s) => s.label === "GitHub")?.href;
    const linkedin = profile.socials.find((s) => s.label === "LinkedIn")?.href;
    const youtube = profile.socials.find((s) => s.label === "YouTube")?.href;
    const list: Command[] = [
      { id: "go-home",       label: "Jump to Home",       group: "Jump", keywords: "top hero", run: () => smoothScrollTo("#home") },
      { id: "go-about",      label: "Jump to About",      group: "Jump", keywords: "bio profile", run: () => smoothScrollTo("#about") },
      { id: "go-experience", label: "Jump to Experience", group: "Jump", keywords: "work jobs cv", run: () => smoothScrollTo("#experience") },
      { id: "go-projects",   label: "Jump to Projects",   group: "Jump", keywords: "work portfolio", run: () => smoothScrollTo("#projects") },
      { id: "go-skills",     label: "Jump to Skills",     group: "Jump", keywords: "stack tech", run: () => smoothScrollTo("#skills") },
      { id: "go-contact",    label: "Jump to Contact",    group: "Jump", keywords: "email get in touch", run: () => smoothScrollTo("#contact") },
      { id: "go-now",        label: "Open /now",          hint: "current focus", group: "Jump", keywords: "now current update status focus", run: () => { window.location.href = "/now"; } },
      { id: "copy-email",    label: "Copy email address", hint: profile.email, group: "Action", keywords: "mail clipboard", run: () => copyToClipboard(profile.email) },
      { id: "send-email",    label: "Email me",           hint: profile.email, group: "Action", keywords: "mailto contact", run: () => { window.location.href = `mailto:${profile.email}`; } },
      { id: "download-cv",   label: "Download CV (PDF)",  group: "Action", keywords: "resume pdf", run: () => downloadFile(profile.resume, "Shoeb_Adnan.pdf") },
      { id: "theme",         label: "Toggle theme",       group: "Action", keywords: "dark light mode", run: toggleTheme },
    ];
    if (github)   list.push({ id: "open-github",   label: "Open GitHub",   hint: "@Adnanbd", group: "Action", keywords: "code source repos", run: () => openExternal(github) });
    if (linkedin) list.push({ id: "open-linkedin", label: "Open LinkedIn", group: "Action", keywords: "social profile", run: () => openExternal(linkedin) });
    if (youtube)  list.push({ id: "open-youtube",  label: "Open YouTube",  group: "Action", keywords: "channel videos", run: () => openExternal(youtube) });
    return list;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => (c.label + " " + c.keywords + " " + (c.hint ?? "")).toLowerCase().includes(q));
  }, [commands, query]);

  const grouped = useMemo(() => {
    const out: Record<Command["group"], Command[]> = { Jump: [], Action: [] };
    filtered.forEach((c) => out[c.group].push(c));
    return out;
  }, [filtered]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if ((e.metaKey || e.ctrlKey) && k === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (k === "escape" && open) {
        e.preventDefault();
        close();
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(EVENT_OPEN, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(EVENT_OPEN, onOpen);
    };
  }, [open, close]);

  useEffect(() => {
    if (open) {
      setActive(0);
      const t = window.setTimeout(() => inputRef.current?.focus(), 10);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  if (!open) return null;

  const run = (c: Command) => {
    c.run();
    close();
  };

  const onListKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(filtered.length - 1, a + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const c = filtered[active];
      if (c) run(c);
    }
  };

  let flatIndex = -1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh]"
      onKeyDown={onListKey}
    >
      <button
        type="button"
        aria-label="Close palette"
        onClick={close}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-ink-3 bg-ink-1 shadow-2xl">
        <div className="flex items-center gap-3 border-b border-ink-3 px-4">
          <svg aria-hidden viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="h-4 w-4 text-muted">
            <circle cx="8.5" cy="8.5" r="5" />
            <path d="m17 17-3.5-3.5" />
          </svg>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search commands…"
            className="h-12 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-muted"
          />
          <kbd className="rounded border border-ink-4 bg-ink-2 px-1.5 py-px font-mono text-[10px] text-muted">esc</kbd>
        </div>

        <ul ref={listRef} className="max-h-[60vh] overflow-y-auto py-2">
          {filtered.length === 0 ? (
            <li className="px-4 py-6 text-center text-sm text-muted">No matches.</li>
          ) : (
            (Object.keys(grouped) as Command["group"][]).map((g) =>
              grouped[g].length === 0 ? null : (
                <li key={g}>
                  <p className="px-4 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">{g}</p>
                  <ul>
                    {grouped[g].map((c) => {
                      flatIndex += 1;
                      const isActive = flatIndex === active;
                      const idx = flatIndex;
                      return (
                        <li key={c.id}>
                          <button
                            type="button"
                            onMouseEnter={() => setActive(idx)}
                            onClick={() => run(c)}
                            className={`flex w-full items-center justify-between gap-3 px-4 py-2 text-left text-sm transition ${
                              isActive ? "bg-accent/15 text-fg" : "text-fg/85 hover:bg-ink-2/60"
                            }`}
                          >
                            <span className="truncate">{c.label}</span>
                            {c.hint && <span className="shrink-0 text-xs text-muted">{c.hint}</span>}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ),
            )
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-ink-3 px-4 py-2 text-[11px] text-muted">
          <span>
            <kbd className="rounded border border-ink-4 bg-ink-2 px-1 py-px font-mono">↑↓</kbd> navigate
            <span className="mx-2">·</span>
            <kbd className="rounded border border-ink-4 bg-ink-2 px-1 py-px font-mono">↵</kbd> run
          </span>
          <span>{filtered.length} result{filtered.length === 1 ? "" : "s"}</span>
        </div>
      </div>
    </div>
  );
}
