import Link from "next/link";
import { profile } from "@/data/profile";
import { LiveClock } from "@/components/live-clock";
import { ThemeToggle } from "@/components/theme-toggle";
import { CommandPaletteTrigger } from "@/components/command-palette";
import { NavAvatar } from "@/components/nav-avatar";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink-2/60 bg-ink-0/70 backdrop-blur">
      <div className="container-edge flex h-16 items-center justify-between gap-4">
        <div className="flex items-center">
          <NavAvatar />
          <Link href="#" className="font-display text-lg tracking-tight text-fg">
            {profile.name.split(" ").slice(-1)[0]}
            <span className="text-accent">.</span>
          </Link>
        </div>

        <nav className="hidden gap-6 text-sm text-fg/70 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition hover:text-fg">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <LiveClock />
          </div>
          <CommandPaletteTrigger />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
