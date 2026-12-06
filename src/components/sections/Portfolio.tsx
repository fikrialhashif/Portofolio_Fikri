import { profile } from "@/data/profile";
import type { Project } from "@/data/types";
import { AwardIcon, BriefcaseIcon, KeyboardIcon, SchoolIcon, UsersIcon } from "../icons";
import { ImageCardGallery } from "../ImageCardGallery";
import { ProjectCards } from "../ProjectCards";
import { SectionHeading } from "../SectionHeading";
import { Tabs } from "../Tabs";
import { TechKeyboard } from "../TechKeyboard";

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
            icon: <BriefcaseIcon />,
            count: projects.length,
            content: <ProjectCards projects={projects} />,
          },
          {
            key: "kampus",
            label: "Campus Projects",
            icon: <SchoolIcon />,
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
            icon: <AwardIcon />,
            count: profile.certifications.length + profile.organizations.length,
            content: (
              <div className="space-y-4">
                <ImageCardGallery
                  kind="sertifikat"
                  icon={<AwardIcon />}
                  items={profile.certifications.map((c) => ({
                    title: c.title,
                    label: `Certification · ${c.date}`,
                    lines: [c.issuer],
                    mono: c.credentialId && `ID ${c.credentialId}`,
                    image: c.image,
                  }))}
                />
                <ImageCardGallery
                  kind="dokumentasi"
                  fit="cover"
                  icon={<UsersIcon />}
                  items={profile.organizations.map((o) => ({
                    title: o.name,
                    label: `Organization · ${o.date}`,
                    lines: [o.role],
                    image: o.image,
                  }))}
                />
              </div>
            ),
          },
          {
            key: "keahlian",
            label: "Tech Stack",
            icon: <KeyboardIcon />,
            count: profile.skills.reduce((n, g) => n + g.items.length, 0),
            content: (
              <div id="keahlian">
                <TechKeyboard groups={profile.skills} />
              </div>
            ),
          },
        ]}
      />
    </section>
  );
}
