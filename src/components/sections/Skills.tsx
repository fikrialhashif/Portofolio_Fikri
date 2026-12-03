import { profile } from "@/data/profile";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

export function Skills() {
  return (
    <section id="keahlian" aria-labelledby="judul-keahlian" className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
      <SectionHeading label="// keahlian" title="Keahlian" id="judul-keahlian" />
      <dl className="grid gap-4 md:grid-cols-3">
        {profile.skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 110} className="rounded-2xl border border-line bg-surface p-6">
            <dt className="font-mono text-xs uppercase tracking-wide text-muted">{g.group}</dt>
            <dd className="mt-4 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <span key={s} className="rounded-lg border border-line px-3 py-1.5 text-sm">
                  {s}
                </span>
              ))}
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
