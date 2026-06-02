import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-ink-2/60 py-10">
      <div className="container-edge flex flex-col items-center justify-between gap-3 text-sm text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>Built with Next.js & Tailwind.</p>
      </div>
    </footer>
  );
}
