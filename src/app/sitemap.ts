import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  return [
    { url: new URL("/", base).href },
    ...projects.map((p) => ({ url: new URL(`/proyek/${p.slug}`, base).href })),
  ];
}
