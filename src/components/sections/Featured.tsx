import type { Project } from "@/data/types";
import { FeaturedShowcase } from "../featured/FeaturedShowcase";
import { SectionHeading } from "../SectionHeading";

export function Featured({ project }: { project: Project }) {
  return (
    <section id="proyek" aria-labelledby="judul-proyek" className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
      <SectionHeading label="// featured projects" title="Featured Projects" id="judul-proyek" />
      <FeaturedShowcase project={project} />
    </section>
  );
}
