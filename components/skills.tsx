import { skills } from "@/data/skills";
import { Reveal } from "@/components/reveal";

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-edge">
        <Reveal>
          <p className="eyebrow">Skills</p>
          <h2 className="h2 mt-4">What I work with.</h2>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((g, i) => (
            <Reveal key={g.group} delay={i * 70}>
              <div className="card p-5 sm:p-6">
                <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-accent-soft">{g.group}</h3>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {g.items.map((it) => (
                    <li key={it} className="chip">{it}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
