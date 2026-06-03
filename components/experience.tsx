import Image from "next/image";
import { experience } from "@/data/experience";
import { Reveal } from "@/components/reveal";

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-edge">
        <Reveal>
          <p className="eyebrow">Experience</p>
          <h2 className="h2 mt-4">Where I&apos;ve built things.</h2>
        </Reveal>

        <ol className="mt-12 space-y-6">
          {experience.map((e, i) => (
            <Reveal key={e.company} delay={i * 90}>
              <li className="card card-hover grid grid-cols-[auto_1fr] gap-4 p-4 sm:gap-5 sm:p-6">
                <div className="relative h-10 w-10 overflow-hidden rounded-lg border border-ink-3 bg-ink-2 sm:h-12 sm:w-12 sm:rounded-xl">
                  <Image
                    src={e.logo}
                    alt={`${e.company} logo`}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <div className="sm:flex sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-2">
                    <h3 className="text-base font-semibold text-fg sm:text-lg">{e.role}</h3>
                    <p className="hidden text-sm text-muted sm:block">{e.start} — {e.end}</p>
                  </div>
                  <p className="mt-0.5 text-sm text-fg/75">
                    {e.company} <span className="text-fg/40">·</span> {e.location}
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted sm:hidden">
                    {e.start} — {e.end}
                  </p>
                  {e.highlights && e.highlights.length > 0 && (
                    <ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-fg/75 marker:text-accent sm:pl-5">
                      {e.highlights.map((h, j) => (
                        <li key={j}>{h}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
