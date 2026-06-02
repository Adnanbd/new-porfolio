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
              <li className="card card-hover grid grid-cols-[auto_1fr] gap-5 p-5 sm:p-6">
                <div className="relative h-12 w-12 overflow-hidden rounded-xl border border-ink-3 bg-ink-2">
                  <Image
                    src={e.logo}
                    alt={`${e.company} logo`}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold text-white">{e.role}</h3>
                    <p className="text-sm text-muted">{e.start} — {e.end}</p>
                  </div>
                  <p className="text-sm text-white/70">
                    {e.company} <span className="text-white/40">·</span> {e.location}
                  </p>
                  {e.highlights && e.highlights.length > 0 && (
                    <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-white/75 marker:text-accent">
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
