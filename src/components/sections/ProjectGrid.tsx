import { Link } from "next-view-transitions";
import { Scramble } from "../Scramble";
import type { Project } from "@/data/types";
import { Reveal } from "../Reveal";
import { Tag } from "../Tag";
import { Tilt } from "../Tilt";

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <section aria-labelledby="judul-proyek-lain" className="mx-auto max-w-6xl px-5 pb-16 md:px-8 md:pb-24">
      <h3 id="judul-proyek-lain" className="mb-6 font-mono text-sm text-accent">
        <Scramble text="// proyek lain saat magang" />
      </h3>
      <ul data-testid="project-grid" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal as="li" key={p.slug} delay={(i % 3) * 90}>
            <Tilt>
              <Link
                href={`/proyek/${p.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/70"
              >
                <span className="font-mono text-xs text-muted">{p.role}</span>
                <span className="mt-3 font-display text-xl font-bold leading-snug tracking-tight group-hover:text-accent">
                  {p.title}
                </span>
                <span className="mt-2 flex-1 text-sm text-muted">{p.summary}</span>
                <span className="mt-5 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </span>
              </Link>
            </Tilt>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
