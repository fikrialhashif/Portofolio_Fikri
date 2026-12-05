import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { CountUp } from "../CountUp";
import { AwardIcon, CodeIcon, LayersIcon } from "../icons";
import { Scramble } from "../Scramble";
import { LineReveal } from "../LineReveal";
import { PhotoReveal } from "../PhotoReveal";
import { SectionHeading } from "../SectionHeading";
import { Timeline } from "../Timeline";

export function About() {
  return (
    <section id="tentang" aria-labelledby="judul-tentang" className="border-y border-line bg-surface/40">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.2fr_1fr] md:gap-16 md:px-8 md:py-24">
        <div>
          <SectionHeading label="// tentang saya" title="Tentang saya" id="judul-tentang" />
          <LineReveal text={profile.about} className="text-base leading-relaxed text-fg/90 md:text-lg" />

          {/* Angka dihitung langsung dari data, tidak ditulis tangan. */}
          <ul className="mt-10 grid grid-cols-3 gap-3 md:gap-4">
            {[
              { n: projects.length, label: "Proyek magang", Icon: CodeIcon },
              { n: profile.campusProjects.length, label: "Proyek kampus", Icon: LayersIcon },
              { n: profile.certifications.length, label: "Sertifikasi", Icon: AwardIcon },
            ].map(({ n, label, Icon }) => (
              <li
                key={label}
                className="glass group relative overflow-hidden rounded-2xl border border-line p-4 transition-colors hover:border-accent/60 md:p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 text-accent-soft">
                    <Icon />
                  </span>
                  <span className="font-display text-3xl font-bold md:text-4xl">
                    <CountUp value={n} />
                  </span>
                </div>
                <p className="mt-4 font-mono text-[11px] font-semibold uppercase text-muted">{label}</p>
              </li>
            ))}
          </ul>

          <h3 className="mt-12 font-mono text-sm text-accent">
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

        <figure className="mx-auto w-full max-w-sm md:sticky md:top-28 md:self-start">
          <PhotoReveal
            src={profile.photo}
            hoverSrc={profile.photoHover}
            alt={`Foto ${profile.name}`}
            width={800}
            height={1274}
          />
          <figcaption className="mt-3 font-mono text-xs text-muted">
            <span className="hint-hover">{"// arahkan kursor ke foto · klik untuk melihat penuh"}</span>
            <span className="hint-touch">{"// ketuk foto"}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
