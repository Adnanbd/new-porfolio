import Image from "next/image";
import { profile } from "@/data/profile";
import { Magnetic } from "@/components/magnetic";

export function Hero() {
  return (
    <section id="home" className="section pt-20 sm:pt-28">
      <div className="container-edge grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div className="animate-fade-up">
          <p className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Open to work
          </p>
          <h1 className="h1 mt-4">
            Hey, I&apos;m{" "}
            <span className="bg-gradient-to-r from-accent via-accent-soft to-accent-glow bg-[length:200%_100%] bg-clip-text text-transparent animate-name-shimmer motion-reduce:animate-none">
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
        </div>

        <div className="relative mx-auto aspect-square w-64 sm:w-80 lg:w-full lg:max-w-sm">
          <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-accent/30 via-accent/10 to-transparent blur-3xl" />
          <div className="relative h-full w-full overflow-hidden rounded-full border border-ink-3">
            <Image
              src={profile.avatar}
              alt={profile.name}
              fill
              priority
              sizes="(min-width: 1024px) 384px, 320px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
