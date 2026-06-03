import Image from "next/image";
import { projects, type ProjectLink } from "@/data/projects";
import { Reveal } from "@/components/reveal";

function LinkIcon({ kind }: { kind: ProjectLink["kind"] }) {
  const common = {
    "aria-hidden": true,
    viewBox: "0 0 20 20",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-4 w-4",
  };
  switch (kind) {
    case "source":
      return (
        <svg {...common} viewBox="0 0 24 24" fill="currentColor" stroke="none">
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-1.98c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.47.11-3.07 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.62 1.6.23 2.78.11 3.07.74.81 1.18 1.84 1.18 3.1 0 4.42-2.7 5.4-5.26 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.79.56C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5Z" />
        </svg>
      );
    case "video":
      return (
        <svg {...common}>
          <path d="M3.5 5.5h13a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1Z" />
          <path d="M8.5 7.5 13 10l-4.5 2.5z" fill="currentColor" />
        </svg>
      );
    case "drive":
      return (
        <svg {...common}>
          <path d="M10 3v10" />
          <path d="m6 9 4 4 4-4" />
          <path d="M4 17h12" />
        </svg>
      );
    case "post":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="14" height="14" rx="2" />
          <path d="M7 9v5M7 7v.01M11 14v-3a2 2 0 0 1 4 0v3" />
        </svg>
      );
    case "primary":
    default:
      return (
        <svg {...common}>
          <path d="M7 13 13 7" />
          <path d="M8 7h5v5" />
        </svg>
      );
  }
}

export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container-edge">
        <Reveal>
          <p className="eyebrow">Projects</p>
          <h2 className="h2 mt-4">Things I&apos;ve shipped.</h2>
        </Reveal>

        <div className="projects-grid mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {projects.map((p, idx) => (
            <Reveal key={p.id} delay={idx * 80}>
            <article
              className="group relative isolate transform-gpu overflow-hidden rounded-2xl border border-ink-3 bg-ink-1 transition-[transform,border-color,box-shadow] duration-300 ease-out will-change-transform hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_18px_40px_-22px_rgb(var(--accent)/0.55)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:rounded-3xl"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                {p.image && (
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover grayscale-[0.15] saturate-[0.85] transition-[transform,filter,opacity] duration-500 ease-out will-change-transform group-hover:scale-[1.03] group-hover:grayscale-0 group-hover:saturate-100 motion-reduce:transition-none motion-reduce:grayscale-0 motion-reduce:saturate-100 motion-reduce:group-hover:scale-100"
                  />
                )}

                {/* gradient veil */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/65 via-40% to-transparent" />

                {/* tech pills */}
                {p.tech.length > 0 && (
                  <ul className="absolute right-2 top-2 hidden max-w-[60%] flex-wrap justify-end gap-1 sm:right-3 sm:top-3 sm:flex">
                    {p.tech.slice(0, 3).map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-white/15 bg-black/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-white/85 backdrop-blur"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                )}

                {/* content overlay */}
                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
                  <h3 className="font-display text-base leading-tight text-white sm:text-2xl">{p.name}</h3>
                  <p className="mt-1 line-clamp-2 text-[11px] text-white/75 sm:mt-2 sm:text-sm">{p.blurb}</p>

                  {p.links.length > 0 && (
                    <div className="mt-3 flex flex-wrap items-center gap-1.5 sm:mt-4 sm:gap-2">
                      {p.links.map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          aria-label={`${p.name} — ${l.label}`}
                          title={l.label}
                          className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[10px] font-medium backdrop-blur transition sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs ${
                            l.kind === "primary"
                              ? "border-accent/60 bg-accent/20 text-white hover:bg-accent/40"
                              : "border-white/15 bg-white/5 text-white/85 hover:border-white/30 hover:bg-white/10"
                          }`}
                        >
                          <LinkIcon kind={l.kind} />
                          <span className="hidden sm:inline">{l.label}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
