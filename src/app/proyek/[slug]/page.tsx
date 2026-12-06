import type { Metadata } from "next";
import { Link } from "next-view-transitions";
import { notFound } from "next/navigation";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";
import { PlaceholderBox } from "@/components/PlaceholderBox";
import { ProjectArt } from "@/components/project/ProjectArt";
import { ProjectToc } from "@/components/project/ProjectToc";
import { featureIcon } from "@/components/project/featureIcon";
import { Reveal } from "@/components/Reveal";
import { StackChips } from "@/components/StackChips";
import { profile } from "@/data/profile";
import { getAdjacentProject, getPrevProject, getProject, projects } from "@/data/projects";
import type { Project } from "@/data/types";
import { getProjectSections, visibleSections, type ContentMode, type Section } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const title = `${project.title} — ${profile.name}`;
  return {
    title,
    description: project.summary,
    openGraph: { title, description: project.summary, type: "article" },
  };
}

const COMPANY = "PT Bumi Siak Pusako";
/** Peran dan stack sudah tampil di kartu ringkasan, jadi tidak diulang sebagai bagian. */
const IN_SUMMARY = new Set(["role", "stack"]);

function empty(v: Section["value"]) {
  return v === undefined || (Array.isArray(v) && v.length === 0);
}

function SectionBody({ section }: { section: Section }) {
  const { key, value } = section;
  if (empty(value)) return <PlaceholderBox label={section.label} />;

  if (key === "flow" && Array.isArray(value)) {
    return (
      <ol className="relative space-y-4 before:absolute before:bottom-4 before:left-[1.1rem] before:top-4 before:w-px before:bg-gradient-to-b before:from-accent before:to-accent/10">
        {value.map((step, i) => (
          <Reveal as="li" key={step} delay={i * 90} className="relative flex items-start gap-4">
            <span className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-accent/60 bg-surface font-mono text-sm text-accent">
              {i + 1}
            </span>
            <span className="pt-1.5">{step}</span>
          </Reveal>
        ))}
      </ol>
    );
  }

  if (key === "features" && Array.isArray(value)) {
    return (
      <ul className="grid gap-3 sm:grid-cols-2">
        {value.map((f, i) => {
          const Icon = featureIcon(f);
          return (
            <Reveal
              as="li"
              key={f}
              delay={i * 70}
              className="glass flex items-start gap-3 rounded-2xl border border-line p-4 text-base transition-colors hover:border-accent/50"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent-soft">
                <Icon className="h-4 w-4" />
              </span>
              <span className="pt-1.5 leading-snug">{f}</span>
            </Reveal>
          );
        })}
      </ul>
    );
  }

  if (key === "challenge" && Array.isArray(value)) {
    const [challenge, solution] = value;
    return (
      <div className="grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr]">
        <div className="rounded-2xl border border-rose-400/25 bg-rose-400/[0.06] p-5">
          <p lang="en" className="font-mono text-xs text-rose-300">
            challenge
          </p>
          <p className="mt-2 text-base">{challenge}</p>
        </div>
        {solution && (
          <>
            <span aria-hidden className="grid place-items-center text-accent">
              <ArrowRightIcon className="h-5 w-5 rotate-90 md:rotate-0" />
            </span>
            <div className="rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.06] p-5">
              <p lang="en" className="font-mono text-xs text-emerald-300">
                solution
              </p>
              <p className="mt-2 text-base">{solution}</p>
            </div>
          </>
        )}
      </div>
    );
  }

  if (key === "result" && typeof value === "string") {
    return (
      <div className="glass flex items-start gap-4 rounded-2xl border border-accent/30 p-5">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-bg">
          <CheckIcon className="h-4 w-4" />
        </span>
        <p className="pt-1">{value}</p>
      </div>
    );
  }

  if (Array.isArray(value)) {
    return (
      <ul className="space-y-2">
        {value.map((v) => (
          <li key={v} className="flex gap-3">
            <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            {v}
          </li>
        ))}
      </ul>
    );
  }
  return <p className={key === "problem" ? "text-lg md:text-xl" : ""}>{value}</p>;
}

function StatusPill({ status }: { status: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-accent/50 bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
      <span className="relative flex h-2 w-2" aria-hidden>
        <span className="absolute inline-flex h-full w-full status-ping rounded-full bg-accent opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
      </span>
      {status}
    </span>
  );
}

function NeighborCard({ project, dir }: { project: Project; dir: "prev" | "next" }) {
  return (
    <Link
      href={`/proyek/${project.slug}`}
      className={`group glass flex items-center gap-4 overflow-hidden rounded-2xl border border-line p-3 transition-colors hover:border-accent/60 ${
        dir === "next" ? "flex-row-reverse text-right" : ""
      }`}
    >
      {project.art && (
        <span className="block aspect-[5/3] w-28 shrink-0 overflow-hidden rounded-xl border border-line sm:w-36">
          <ProjectArt art={project.art} className="h-full w-full" />
        </span>
      )}
      <span className="min-w-0">
        <span lang="en" className="block font-mono text-xs text-muted">
          {dir === "prev" ? "← previous project" : "next project →"}
        </span>
        <span className="mt-1 block font-display text-lg font-bold leading-snug transition-colors group-hover:text-accent md:text-xl">
          {project.title}
        </span>
      </span>
    </Link>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = getAdjacentProject(slug);
  const prev = getPrevProject(slug);
  const mode = (process.env.NODE_ENV ?? "production") as ContentMode;
  const sections = visibleSections(getProjectSections(project), mode).filter((s) => !IN_SUMMARY.has(s.key));
  const toc = sections.map((s) => ({ id: `s-${s.key}`, label: s.label }));

  return (
    <main id="konten" tabIndex={-1} className="mx-auto max-w-6xl px-5 pb-20 pt-10 outline-none md:px-8 md:pt-16">
      <Link
        href="/#proyek"
        className="inline-flex min-h-11 items-center gap-2 font-mono text-sm text-muted hover:text-accent"
      >
        <span aria-hidden>←</span> Back to projects
      </Link>

      <header className="mt-6 grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            {project.status && <StatusPill status={project.status} />}
            <span className="font-mono text-xs text-muted">Internship · {COMPANY}</span>
          </div>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight [overflow-wrap:anywhere] md:text-6xl">
            {project.title}
          </h1>
          <p className="mt-5 text-lg text-muted md:text-xl">{project.summary}</p>
        </div>

        {project.art && (
          <figure>
            <div className="glass relative aspect-[5/3] overflow-hidden rounded-3xl border border-line shadow-[0_30px_80px_-30px_rgba(37,99,235,0.45)]">
              <ProjectArt art={project.art} className="h-full w-full" />
            </div>
            <figcaption className="mt-3 flex items-center justify-center gap-2 font-mono text-[11px] text-muted">
              <span className="rounded-full border border-line px-2 py-0.5" title="Ilustrasi, bukan tangkapan layar asli">
                ilustrasi
              </span>
              · data contoh
            </figcaption>
          </figure>
        )}
      </header>

      <dl className="glass mt-10 grid gap-6 rounded-3xl border border-line p-6 md:grid-cols-[1fr_1.3fr_1fr] md:p-8">
        <div>
          <dt lang="en" className="font-mono text-xs text-accent">
            my role
          </dt>
          <dd className="mt-2 font-medium">{project.role}</dd>
        </div>
        <div>
          <dt lang="en" className="font-mono text-xs text-accent">
            tech stack
          </dt>
          <dd className="mt-2">
            <StackChips stack={project.stack} />
          </dd>
        </div>
        <div>
          <dt lang="en" className="font-mono text-xs text-accent">
            where
          </dt>
          <dd className="mt-2 font-medium">
            {COMPANY}
            <span className="block text-sm text-muted">Internship project</span>
          </dd>
        </div>
      </dl>

      {sections.length > 0 && (
        <div className={`mt-14 grid gap-10 ${toc.length > 1 ? "lg:grid-cols-[13rem_1fr]" : ""}`}>
          {toc.length > 1 && (
            <aside className="hidden lg:block">
              <ProjectToc items={toc} />
            </aside>
          )}
          <div className="max-w-3xl space-y-14">
            {sections.map((s, i) => (
              <section key={s.key} id={`s-${s.key}`} aria-labelledby={`bagian-${s.key}`} className="scroll-mt-28">
                <h2 id={`bagian-${s.key}`} className="flex items-baseline gap-3 font-display text-2xl font-bold md:text-3xl">
                  <span aria-hidden className="font-mono text-sm font-normal text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.label}
                </h2>
                <div className="mt-5 text-base leading-relaxed md:text-lg">
                  <SectionBody section={s} />
                </div>
              </section>
            ))}
          </div>
        </div>
      )}

      <nav aria-label="Other projects" className="mt-16 grid gap-4 border-t border-line pt-10 md:grid-cols-2">
        <NeighborCard project={prev} dir="prev" />
        <NeighborCard project={next} dir="next" />
      </nav>
    </main>
  );
}
