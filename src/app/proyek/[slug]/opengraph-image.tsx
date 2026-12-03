import { getProject, projects } from "@/data/projects";
import { ogSize, renderOg } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Preview proyek Fikri Al Hashif";

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug)!;
  return renderOg({
    label: "// proyek",
    title: project.title,
    tags: project.stack,
  });
}
