import { describe, expect, it } from "vitest";
import { getAdjacentProject, getProject, projects } from "../projects";

describe("projects data", () => {
  it("has seven projects with exactly one featured", () => {
    expect(projects).toHaveLength(7);
    const featured = projects.filter((p) => p.featured);
    expect(featured.map((p) => p.slug)).toEqual(["absensi-karyawan-mobile"]);
  });
  it("uses unique url-safe slugs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    slugs.forEach((s) => expect(s).toMatch(/^[a-z0-9-]+$/));
  });
  it("keeps the featured solution sentence exactly as approved", () => {
    expect(getProject("absensi-karyawan-mobile")!.solution).toBe(
      "Waktu absen tidak diambil dari jam HP. Aplikasi menyimpan patokan waktu dari server saat online, lalu menghitung waktu absen dari selisih waktu sejak HP menyala; waktu finalnya dihitung server. Jika HP sempat restart, absen ditandai \"perlu review\" dengan bahasa netral. Setiap absen punya ID unik, jadi pengiriman ulang tidak membuat data ganda.",
    );
  });
  it("wraps from the last project to the first", () => {
    const last = projects[projects.length - 1];
    expect(getAdjacentProject(last.slug).slug).toBe(projects[0].slug);
  });
  it("returns undefined for an unknown slug", () => {
    expect(getProject("tidak-ada")).toBeUndefined();
  });
});
