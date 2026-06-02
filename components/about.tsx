import { profile } from "@/data/profile";
import { Reveal } from "@/components/reveal";

export function About() {
  return (
    <section id="about" className="section">
      <div className="container-edge max-w-3xl">
        <Reveal>
          <p className="eyebrow">About</p>
          <h2 className="h2 mt-4">CS grad shipping Flutter since 2020.</h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="lead mt-6">{profile.about}</p>
        </Reveal>
        <Reveal delay={220}>
          <dl className="mt-8 grid gap-4 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-muted">Based in</dt>
              <dd className="mt-1 text-white">{profile.location}</dd>
            </div>
            <div>
              <dt className="text-muted">Education</dt>
              <dd className="mt-1 text-white">B.Sc. CSE, UIU (3.94/4.00)</dd>
            </div>
            <div>
              <dt className="text-muted">Now</dt>
              <dd className="mt-1 text-white">Flutter Developer @ Algorithm Generation</dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
