import { profile } from "@/data/profile";
import { Scramble } from "../Scramble";
import { LineReveal } from "../LineReveal";
import { SectionHeading } from "../SectionHeading";
import { Timeline } from "../Timeline";

export function About() {
  return (
    <section id="tentang" aria-labelledby="judul-tentang" className="border-y border-line bg-surface/40">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">
        <div>
          <SectionHeading label="// tentang saya" title="Tentang saya" id="judul-tentang" />
          <LineReveal text={profile.about} className="text-base leading-relaxed text-fg/90 md:text-lg" />
        </div>
        <div>
          <h3 className="font-mono text-sm text-accent md:mt-[4.75rem]">
            <Scramble text="// pendidikan" />
          </h3>
          <Timeline className="mt-4 space-y-6 pl-6">
            {profile.education.map((e) => (
              <li key={e.school} className="relative">
                <span
                  aria-hidden
                  data-timeline-dot
                  className="absolute -left-[1.85rem] top-2 h-2.5 w-2.5 rounded-full border-2 border-accent bg-bg"
                />
                <p className="font-mono text-xs text-muted">{e.period}</p>
                <p className="mt-1 font-display text-lg font-bold">{e.school}</p>
                <p>{e.program}</p>
                {e.note && <p className="text-sm text-muted">{e.note}</p>}
              </li>
            ))}
          </Timeline>
        </div>
      </div>
    </section>
  );
}
