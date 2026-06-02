import Link from "next/link";
import { profile } from "@/data/profile";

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
      <div className="container-edge flex h-16 items-center justify-between">
        <Link href="#" className="font-display text-lg tracking-tight text-white">
          {profile.name.split(" ").slice(-1)[0]}<span className="text-accent">.</span>
        </Link>
        <nav className="hidden gap-6 text-sm text-white/70 sm:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>
        <a href={`mailto:${profile.email}`} className="btn btn-ghost text-sm">
          Say hi
        </a>
      </div>
    </header>
  );
}
