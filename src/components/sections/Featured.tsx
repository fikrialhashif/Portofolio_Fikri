import { Link } from "next-view-transitions";
import type { Project } from "@/data/types";
import { PinFeatures } from "../PinFeatures";
import { SectionHeading } from "../SectionHeading";
import { Tag } from "../Tag";
import { Tilt } from "../Tilt";

export function Featured({ project }: { project: Project }) {
  return (
    <section id="proyek" aria-labelledby="judul-proyek" className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
      <SectionHeading label="// featured projects" title="Featured Projects" id="judul-proyek" />
      <PinFeatures>
        <article id="proyek-unggulan" className="glass rounded-3xl border border-line p-6 md:p-10">
          <div className="flex flex-wrap items-center gap-3">
            {project.status && (
              <span className="rounded-full border border-accent/50 bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
                {project.status}
              </span>
            )}
            <span className="font-mono text-xs text-muted">Internship · PT Bumi Siak Pusako</span>
          </div>
          <div className="mt-6 grid gap-10 md:grid-cols-[1.2fr_1fr]">
            <div>
              <h3 className="font-display text-3xl font-bold tracking-tight md:text-5xl">{project.title}</h3>
              <p className="mt-4 text-muted md:text-lg">{project.summary}</p>
              <p className="mt-6 text-sm">
                <span className="font-mono text-xs text-accent">peran → </span>
                {project.role}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tech stack">
                {project.stack.map((s) => (
                  <li key={s}>
                    <Tag>{s}</Tag>
                  </li>
                ))}
              </ul>
              <Link
                href={`/proyek/${project.slug}`}
                className="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-accent hover:underline"
              >
                View project details <span aria-hidden>→</span>
              </Link>
            </div>
            {project.features && (
              <Tilt>
                <div className="h-full rounded-2xl border border-line bg-bg/60 p-5 md:p-6">
                  <p className="font-mono text-xs text-muted">fitur</p>
                  <ul className="mt-3 space-y-3">
                    {project.features.map((f) => (
                      <li key={f} data-feature className="flex gap-3 text-sm md:text-base">
                        <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Tilt>
            )}
          </div>
        </article>
      </PinFeatures>
    </section>
  );
}
