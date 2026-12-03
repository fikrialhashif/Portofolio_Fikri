import { Scramble } from "../Scramble";
import type { CampusProject } from "@/data/types";

export function CampusProjects({ items }: { items: CampusProject[] }) {
  return (
    <section aria-labelledby="judul-kampus" className="mx-auto max-w-6xl px-5 pb-16 md:px-8 md:pb-24">
      <h3 id="judul-kampus" className="mb-6 font-mono text-sm text-accent">
        <Scramble text="// proyek kampus" />
      </h3>
      <ul data-testid="campus-projects" className="grid gap-x-10 border-t border-line md:grid-cols-2">
        {items.map((c) => (
          <li key={c.title} className="flex gap-4 border-b border-line py-4">
            <span className="w-10 shrink-0 font-mono text-xs leading-6 text-muted">{c.year}</span>
            <span>
              <span className="font-semibold">{c.title}</span>
              <span className="block text-sm text-muted">{c.description}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
