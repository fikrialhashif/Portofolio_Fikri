import { describe, expect, it } from "vitest";
import { getProject } from "@/data/projects";
import { getProjectSections, missingFields, visibleSections } from "../content";

import type { Project } from "@/data/types";

/** Proyek contoh yang baru berisi data wajib (semua proyek asli sudah terisi). */
const thin = (): Project => ({ slug: "contoh-tipis", title: "Contoh", summary: "Contoh.", role: "Backend", stack: ["Laravel"] });

describe("visibleSections", () => {
  it("drops empty sections in production", () => {
    const keys = visibleSections(getProjectSections(thin()), "production").map((s) => s.key);
    expect(keys).not.toContain("challenge");
    expect(keys).toContain("role");
    expect(keys).toContain("stack");
  });
  it("keeps empty sections in development so they can be shown as placeholders", () => {
    const challenge = visibleSections(getProjectSections(thin()), "development").find((s) => s.key === "challenge");
    expect(challenge).toBeDefined();
    expect(challenge!.value).toBeUndefined();
  });
});

describe("missingFields", () => {
  it("lists the story fields Fikri has not written yet", () => {
    expect(missingFields(thin())).toEqual(expect.arrayContaining(["problem", "flow", "features", "challenge", "result"]));
  });
  it("does not report the featured project's challenge as missing", () => {
    expect(missingFields(getProject("absensi-karyawan-mobile")!)).not.toContain("challenge");
  });
});
