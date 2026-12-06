import { profile } from "@/data/profile";
import type { Project } from "@/data/types";
import { AwardIcon, UsersIcon } from "../icons";
import { ProjectCards } from "../ProjectCards";
import { SectionHeading } from "../SectionHeading";
import { Tabs } from "../Tabs";

/** Katalog: proyek magang, proyek kampus, sertifikasi & organisasi, dan keahlian dalam satu bagian bertab. */
export function Portfolio({ projects }: { projects: Project[] }) {
  return (
    <section
      id="portofolio"
      aria-labelledby="judul-portofolio"
      className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24"
    >
      <SectionHeading label="// portfolio" title="Portfolio" id="judul-portofolio" />
      <Tabs
        label="Isi portofolio"
        group="portofolio"
        items={[
          {
            key: "magang",
            label: "Internship Projects",
            count: projects.length,
            content: <ProjectCards projects={projects} />,
          },
          {
            key: "kampus",
            label: "Campus Projects",
            count: profile.campusProjects.length,
            content: (
              <ul data-testid="campus-projects" className="grid gap-3 md:grid-cols-2">
                {profile.campusProjects.map((c) => (
                  <li key={c.title} className="glass flex gap-4 rounded-2xl border border-line p-5">
                    <span className="w-10 shrink-0 font-mono text-xs leading-6 text-accent-soft">{c.year}</span>
                    <span>
                      <span className="font-semibold">{c.title}</span>
                      <span className="block text-sm text-muted">{c.description}</span>
                    </span>
                  </li>
                ))}
              </ul>
            ),
          },
          {
            key: "sertifikasi",
            label: "Certifications & Organizations",
            count: profile.certifications.length + profile.organizations.length,
            content: (
              <ul className="grid gap-3 md:grid-cols-2">
                {profile.certifications.map((c) => (
                  <li key={c.title} className="glass flex gap-4 rounded-2xl border border-line p-5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent-soft">
                      <AwardIcon />
                    </span>
                    <span>
                      <span className="font-mono text-[11px] uppercase text-muted">Certification · {c.year}</span>
                      <span className="block font-semibold">{c.title}</span>
                    </span>
                  </li>
                ))}
                {profile.organizations.map((o) => (
                  <li key={o.name} className="glass flex gap-4 rounded-2xl border border-line p-5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent-soft">
                      <UsersIcon />
                    </span>
                    <span>
                      <span className="font-mono text-[11px] uppercase text-muted">Organization · {o.date}</span>
                      <span className="block font-semibold">{o.name}</span>
                      <span className="block text-sm text-muted">{o.role}</span>
                    </span>
                  </li>
                ))}
              </ul>
            ),
          },
          {
            key: "keahlian",
            label: "Skills",
            count: profile.skills.reduce((n, g) => n + g.items.length, 0),
            content: (
              <dl id="keahlian" className="grid gap-4 md:grid-cols-3">
                {profile.skills.map((g) => (
                  <div key={g.group} className="glass rounded-2xl border border-line p-6">
                    <dt className="font-mono text-xs uppercase tracking-wide text-accent-soft">{g.group}</dt>
                    <dd className="mt-4 flex flex-wrap gap-2">
                      {g.items.map((s) => (
                        <span
                          key={s}
                          className="rounded-lg border border-line bg-bg/40 px-3 py-1.5 text-sm transition-colors hover:border-accent hover:text-accent-soft"
                        >
                          {s}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            ),
          },
        ]}
      />
    </section>
  );
}
