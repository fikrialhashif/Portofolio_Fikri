import { Link } from "next-view-transitions";
import type { Project } from "@/data/types";
import { ArrowUpRightIcon } from "./icons";
import { Reveal } from "./Reveal";
import { Tag } from "./Tag";
import { Tilt } from "./Tilt";

/**
 * Kartu proyek. Bagian atas kartu adalah ilustrasi abstrak (bukan screenshot): screenshot proyek
 * magang baru boleh dipasang setelah ada izin perusahaan.
 */
export function ProjectCards({ projects }: { projects: Project[] }) {
  return (
    <ul data-testid="project-grid" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p, i) => (
        <Reveal as="li" key={p.slug} delay={(i % 3) * 90}>
          <Tilt>
            <Link
              href={`/proyek/${p.slug}`}
              className="glass group flex h-full flex-col overflow-hidden rounded-2xl border border-line transition-colors hover:border-accent/70"
            >
              <span aria-hidden className="card-art relative block h-32 border-b border-line">
                <span className="absolute bottom-3 left-4 font-display text-4xl font-bold text-white/10 transition-colors group-hover:text-accent/30">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {p.featured && (
                  <span className="absolute right-3 top-3 rounded-full bg-accent-strong px-2.5 py-0.5 text-[11px] font-semibold text-white">
                    Featured
                  </span>
                )}
              </span>
              <span className="flex flex-1 flex-col p-5">
                <span className="font-mono text-xs text-muted">{p.role}</span>
                <span className="mt-2 font-display text-lg font-bold leading-snug tracking-tight group-hover:text-accent-soft">
                  {p.title}
                </span>
                <span className="mt-2 flex-1 text-sm text-muted">{p.summary}</span>
                <span className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </span>
                <span className="mt-5 inline-flex w-max items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-xs font-semibold transition-colors group-hover:border-accent group-hover:bg-accent-strong group-hover:text-white">
                  Details <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </span>
              </span>
            </Link>
          </Tilt>
        </Reveal>
      ))}
    </ul>
  );
}
