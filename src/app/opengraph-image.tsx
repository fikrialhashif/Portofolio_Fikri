import { profile } from "@/data/profile";
import { ogSize, renderOg } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = `${profile.name} — ${profile.role}`;

export default function Image() {
  return renderOg({
    label: `// ${profile.role.toLowerCase()}`,
    title: profile.name,
    tags: ["Laravel", "React", "Flutter"],
  });
}
