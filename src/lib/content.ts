import type { Project } from "@/data/types";

export type SectionKey = "problem" | "role" | "features" | "stack" | "challenge" | "result";
export type Section = {
  key: SectionKey;
  label: string;
  value?: string | string[];
};
export type ContentMode = "development" | "production" | "test";

function present(v: string | string[] | undefined): v is string | string[] {
  return Array.isArray(v) ? v.length > 0 : Boolean(v && v.trim());
}

export function getProjectSections(p: Project): Section[] {
  const challenge = [p.challenge, p.solution].filter((x): x is string => present(x));
  return [
    { key: "problem", label: "Masalah", value: p.problem },
    { key: "role", label: "Peran saya", value: p.role },
    { key: "features", label: "Fitur", value: p.features },
    { key: "stack", label: "Stack", value: p.stack },
    {
      key: "challenge",
      label: "Tantangan & solusi",
      value: p.challenge ? challenge : undefined,
    },
    { key: "result", label: "Hasil", value: p.result },
  ];
}

/** Di produksi bagian yang kosong dibuang; selain itu tetap ada agar tampil sebagai placeholder. */
export function visibleSections(sections: Section[], mode: ContentMode): Section[] {
  return mode === "production" ? sections.filter((s) => present(s.value)) : sections;
}

export function missingFields(p: Project): SectionKey[] {
  return getProjectSections(p)
    .filter((s) => !present(s.value))
    .map((s) => s.key);
}
