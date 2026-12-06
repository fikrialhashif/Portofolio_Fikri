import Image from "next/image";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { CV_PUBLIC_PATH } from "@/lib/cv";
import { FolderCards, type Folder } from "../FolderCards";
import { CodeIcon, DownloadIcon } from "../icons";
import { LineReveal } from "../LineReveal";
import { PhotoReveal } from "../PhotoReveal";
import { Scramble } from "../Scramble";
import { SplitReveal } from "../SplitReveal";
import { Timeline } from "../Timeline";

/** Isi folder dihitung langsung dari data; tidak ada angka yang ditulis tangan. */
const folders: Folder[] = [
  {
    key: "magang",
    label: "Internship Projects",
    count: projects.length,
    tab: "magang",
    kind: "project",
    docs: projects.map((p) => ({
      title: p.title,
      meta: p.status ?? "Internship project",
      chips: p.stack,
      href: `/proyek/${p.slug}`,
      projectArt: p.art,
    })),
  },
  {
    key: "sertifikat",
    label: "Certificates",
    count: profile.certifications.length,
    tab: "sertifikasi",
    kind: "certificate",
    docs: profile.certifications.map((c) => ({ title: c.title, meta: c.date, image: c.image?.src })),
  },
  {
    key: "kampus",
    label: "Campus Projects",
    count: profile.campusProjects.length,
    tab: "kampus",
    kind: "campus",
    docs: profile.campusProjects.map((c) => ({ title: c.title, meta: String(c.year), art: c.art })),
  },
];

const btn =
  "inline-flex min-h-12 items-center gap-2 rounded-2xl px-5 font-semibold transition-[transform,box-shadow,background-color] hover:-translate-y-0.5";

export function About({ cvAvailable = false }: { cvAvailable?: boolean }) {
  const [first, ...rest] = profile.name.split(" ");
  return (
    <section
      id="tentang"
      aria-labelledby="judul-tentang"
      className="relative overflow-hidden border-y border-line bg-surface/40"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="text-center">
          <p className="font-mono text-sm text-accent">
            <Scramble text="// about me" />
          </p>
          <h2 id="judul-tentang" lang="en" className="mt-2 font-display text-4xl font-bold tracking-tight md:text-6xl">
            <SplitReveal text="About Me" />
          </h2>
        </div>

        <div className="mt-6 grid items-center gap-10 md:mt-12 md:grid-cols-[1fr_1.05fr_1fr] md:gap-8">
          {/* Kiri: sapaan dan nama */}
          <div className="order-2 text-center md:order-1 md:text-left">
            <p lang="en" className="text-gradient font-display text-4xl font-bold md:text-5xl">Hi, I&apos;m</p>
            <p className="mt-2 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl">
              {[first, ...rest].map((w) => (
                <span key={w} className="block">
                  {w}
                </span>
              ))}
            </p>
            {cvAvailable && (
              <a
                href={CV_PUBLIC_PATH}
                target="_blank"
                rel="noopener"
                className={`${btn} mt-8 bg-accent-strong text-white shadow-[0_10px_30px_-10px_rgba(37,99,235,0.8)] hover:bg-accent`}
              >
                <DownloadIcon /> View CV
              </a>
            )}
          </div>

          {/* Tengah: foto tanpa latar dengan cahaya di belakangnya; disorot = foto kedua */}
          <figure className="relative order-1 mx-auto w-full max-w-[15rem] sm:max-w-[18rem] md:order-2 md:max-w-none">
            <div
              aria-hidden
              className="absolute inset-x-[-10%] bottom-[8%] top-[12%] rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.45),rgba(37,99,235,0.12)_60%,transparent)] blur-2xl"
            />
            <div className="relative [mask-image:linear-gradient(to_bottom,#000_80%,transparent)]">
              <PhotoReveal
                bare
                src={profile.photoCutout ?? profile.photo}
                hoverSrc={profile.photoHoverCutout ?? profile.photoHover}
                alt={`Foto ${profile.name}`}
                width={600}
                height={956}
              />
            </div>
            <figcaption className="mt-1 text-center font-mono text-xs text-muted">
              <span className="hint-hover">{"// hover the photo · click to reveal"}</span>
              <span className="hint-touch">{"// tap the photo"}</span>
            </figcaption>
          </figure>

          {/* Kanan: cerita singkat */}
          <div className="order-3 text-center md:text-left">
            <LineReveal text={profile.about} className="text-base leading-relaxed text-fg/90 md:text-lg" />
            <a
              href="#portofolio"
              className={`${btn} mt-8 border border-accent/50 bg-accent/10 text-white hover:bg-accent/20`}
            >
              <CodeIcon /> Explore Portfolio
            </a>
          </div>
        </div>

        <FolderCards folders={folders} />

        <div className="mx-auto mt-20 max-w-2xl">
          <h3 className="font-mono text-sm text-accent">
            <Scramble text="// education" />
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
                <div className="mt-2 flex items-center gap-4">
                  {e.logo && (
                    <span className="flex h-16 shrink-0 items-center">
                      <Image
                        src={e.logo.src}
                        width={e.logo.width}
                        height={e.logo.height}
                        alt={`Logo ${e.school}`}
                        className={e.logo.width > e.logo.height * 2 ? "h-9 w-auto sm:h-11" : "h-16 w-auto drop-shadow-[0_6px_18px_rgba(59,130,246,0.35)]"}
                      />
                    </span>
                  )}
                </div>
                <p className="mt-3 font-display text-lg font-bold">{e.school}</p>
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
