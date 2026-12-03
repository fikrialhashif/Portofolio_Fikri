import { profile } from "@/data/profile";
import { Scramble } from "../Scramble";
import { Period } from "../Period";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";
import { Timeline } from "../Timeline";

export function Experience() {
  return (
    <section id="pengalaman" aria-labelledby="judul-pengalaman" className="border-y border-line bg-surface/40">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <SectionHeading label="// pengalaman" title="Pengalaman" id="judul-pengalaman" />
        <Timeline className="space-y-4 pl-6">
          {profile.experiences.map((e) => (
            <Reveal as="li" key={e.company} className="relative">
              <span
                aria-hidden
                data-timeline-dot
                className="absolute -left-[1.85rem] top-7 h-2.5 w-2.5 rounded-full border-2 border-accent bg-bg"
              />
              <div className="grid gap-2 rounded-2xl border border-line bg-bg p-6 md:grid-cols-[14rem_1fr] md:gap-8">
                <p className="font-mono text-sm text-accent">
                  <Period start={e.start} end={e.end} />
                </p>
                <div>
                  <h3 className="font-display text-xl font-bold">{e.role}</h3>
                  <p className="text-muted">
                    {e.company}
                    {e.location ? ` · ${e.location}` : ""}
                  </p>
                  {e.description && <p className="mt-3 text-sm md:text-base">{e.description}</p>}
                </div>
              </div>
            </Reveal>
          ))}
        </Timeline>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="font-mono text-sm text-accent">
              <Scramble text="// organisasi" />
            </h3>
            <ul className="mt-4 space-y-3">
              {profile.organizations.map((o) => (
                <li key={o.name}>
                  <p className="font-semibold">
                    {o.name} <span className="font-mono text-xs font-normal text-muted">· {o.date}</span>
                  </p>
                  <p className="text-sm text-muted">{o.role}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-mono text-sm text-accent">
              <Scramble text="// sertifikasi" />
            </h3>
            <ul className="mt-4 space-y-3">
              {profile.certifications.map((c) => (
                <li key={c.title}>
                  <p className="font-semibold">{c.title}</p>
                  <p className="font-mono text-xs text-muted">{c.year}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
