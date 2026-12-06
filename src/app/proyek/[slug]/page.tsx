import type { Metadata } from "next";
import { Link } from "next-view-transitions";
import { notFound } from "next/navigation";
import { PlaceholderBox } from "@/components/PlaceholderBox";
import { Tag } from "@/components/Tag";
import { profile } from "@/data/profile";
import { getAdjacentProject, getProject, projects } from "@/data/projects";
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

function SectionBody({ section }: { section: Section }) {
  const { key, value } = section;
  if (value === undefined || (Array.isArray(value) && value.length === 0))
    return <PlaceholderBox label={section.label} />;
  if (key === "stack" && Array.isArray(value)) {
    return (
      <ul className="flex flex-wrap gap-2">
        {value.map((s) => (
          <li key={s}>
            <Tag>{s}</Tag>
          </li>
        ))}
      </ul>
    );
  }
  if (key === "challenge" && Array.isArray(value)) {
    const [challenge, solution] = value;
    return (
      <div className="space-y-4">
        <p>{challenge}</p>
        {solution && (
          <p className="border-l-2 border-accent pl-4">
            <span className="block font-mono text-xs text-accent">solusi</span>
            {solution}
          </p>
        )}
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
  return <p>{value}</p>;
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = getAdjacentProject(slug);
  const mode = (process.env.NODE_ENV ?? "production") as ContentMode;
  const sections = visibleSections(getProjectSections(project), mode);

  return (
    <main id="konten" tabIndex={-1} className="mx-auto max-w-3xl px-5 pb-20 pt-10 outline-none md:px-8 md:pt-16">
      <Link
        href="/#proyek"
        className="inline-flex min-h-11 items-center gap-2 font-mono text-sm text-muted hover:text-accent"
      >
        <span aria-hidden>←</span> Back to projects
      </Link>

      <header className="mt-6 border-b border-line pb-10">
        <div className="flex flex-wrap items-center gap-3">
          {project.status && (
            <span className="rounded-full border border-accent/50 bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
              {project.status}
            </span>
          )}
          <span className="font-mono text-xs text-muted">Internship · PT Bumi Siak Pusako</span>
        </div>
        <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight [overflow-wrap:anywhere] md:text-6xl">
          {project.title}
        </h1>
        <p className="mt-5 text-lg text-muted">{project.summary}</p>
      </header>

      <div className="divide-y divide-line">
        {sections.map((s) => (
          <section
            key={s.key}
            aria-labelledby={`bagian-${s.key}`}
            className="grid gap-3 py-8 md:grid-cols-[11rem_1fr] md:gap-8"
          >
            <h2 id={`bagian-${s.key}`} className="font-mono text-sm text-accent">
              {s.label}
            </h2>
            <div className="text-base leading-relaxed md:text-lg">
              <SectionBody section={s} />
            </div>
          </section>
        ))}
      </div>

      <nav aria-label="Other projects" className="mt-12 border-t border-line pt-8">
        <p className="font-mono text-xs text-muted">next project</p>
        <Link
          href={`/proyek/${next.slug}`}
          className="mt-2 inline-flex min-h-11 items-center gap-3 font-display text-2xl font-bold hover:text-accent md:text-3xl"
        >
          {next.title} <span aria-hidden>→</span>
        </Link>
      </nav>
    </main>
  );
}
