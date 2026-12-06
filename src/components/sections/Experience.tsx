import Image from "next/image";
import { profile } from "@/data/profile";
import { Period } from "../Period";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";
import { Timeline } from "../Timeline";

export function Experience() {
  return (
    <section id="pengalaman" aria-labelledby="judul-pengalaman" className="border-y border-line/60 bg-surface/20">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <SectionHeading label="// experience" title="Experience" id="judul-pengalaman" />
        <Timeline className="space-y-4 pl-6">
          {profile.experiences.map((e) => (
            <Reveal as="li" key={e.company} className="relative">
              <span
                aria-hidden
                data-timeline-dot
                className="absolute -left-[1.85rem] top-7 h-2.5 w-2.5 rounded-full border-2 border-accent bg-bg"
              />
              <div className="grid gap-2 glass rounded-2xl border border-line p-6 md:grid-cols-[14rem_1fr] md:gap-8">
                <div>
                  <p className="font-mono text-sm text-accent">
                    <Period start={e.start} end={e.end} />
                  </p>
                  {e.logo && (
                    <Image
                      src={e.logo.src}
                      width={e.logo.width}
                      height={e.logo.height}
                      alt={`Logo ${e.company}`}
                      className="mt-4 h-14 w-auto max-w-full object-contain md:h-16"
                    />
                  )}
                </div>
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
      </div>
    </section>
  );
}
