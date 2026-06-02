import { profile } from "@/data/profile";
import { Reveal } from "@/components/reveal";

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container-edge max-w-3xl text-center">
        <Reveal>
          <p className="eyebrow justify-center">Contact</p>
          <h2 className="h2 mt-4">Let&apos;s build something.</h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="lead mt-6">
            Best way to reach me is email. I read everything, even if I&apos;m slow to reply.
          </p>
          <a href={`mailto:${profile.email}`} className="btn btn-primary mt-8 text-base">
            {profile.email}
          </a>
        </Reveal>
        <Reveal delay={220}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted">
            {profile.socials
              .filter((s) => s.label !== "Email")
              .map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer noopener" className="transition hover:text-white">
                  {s.label}
                </a>
              ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
