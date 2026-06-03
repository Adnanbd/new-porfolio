import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { experience } from "@/data/experience";
import { Magnetic } from "@/components/magnetic";
import { HeroAvatar } from "@/components/hero-avatar";

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div className="flex items-baseline gap-2">
      <span className="font-sans text-base font-semibold normal-case tracking-normal text-fg">{n}</span>
      <span>{l}</span>
    </div>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

export function Hero() {
  return (
    <section id="home" className="section pt-20 sm:pt-28">
      <div className="container-edge grid items-center gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
        <div className="order-2 animate-fade-up lg:order-1">
          <p className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Open to work
          </p>
          <h1 className="h1 mt-4">
            Hey, I&apos;m{" "}
            <span className="bg-gradient-to-r from-accent via-pop to-accent-glow bg-[length:200%_100%] bg-clip-text text-transparent animate-name-shimmer motion-reduce:animate-none">
              {profile.name}
            </span>
            .
          </h1>
          <p className="lead mt-6 max-w-xl">{profile.bio}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href="#projects" className="btn btn-primary">See projects</a>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.resume}
                download
                className="btn btn-ghost"
                aria-label="Download CV (PDF)"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M10 3v10" />
                  <path d="m6 9 4 4 4-4" />
                  <path d="M4 17h12" />
                </svg>
                Download CV
              </a>
            </Magnetic>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            {profile.socials
              .filter((s) => s.label !== "Email")
              .map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer noopener" className="transition hover:text-fg">
                  {s.label} <span className="text-fg/40">·</span> {s.handle}
                </a>
              ))}
          </div>

          <dl className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            <Stat n="4+" l="years · Flutter" />
            <span className="text-fg/20">·</span>
            <Stat n={pad(projects.length)} l="projects" />
            <span className="text-fg/20">·</span>
            <Stat n={pad(experience.length)} l="companies" />
          </dl>
        </div>

        <div className="order-1 lg:order-2">
          <HeroAvatar src={profile.avatar} alt={profile.name} />
        </div>
      </div>
    </section>
  );
}
