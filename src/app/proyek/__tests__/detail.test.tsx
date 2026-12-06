import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ProjectPage, { generateMetadata, generateStaticParams } from "../[slug]/page";
import { getAdjacentProject } from "@/data/projects";

const params = (slug: string) => Promise.resolve({ slug });

async function renderProject(slug: string) {
  render(await ProjectPage({ params: params(slug) }));
}

afterEach(() => vi.unstubAllEnvs());

describe("project detail page", () => {
  it("shows the filled sections of the featured project", async () => {
    await renderProject("absensi-karyawan-mobile");
    for (const h of ["My Role", "Features", "Tech Stack", "Challenges & Solutions", "Results"]) {
      expect(screen.getByRole("heading", { name: h })).toBeInTheDocument();
    }
    expect(document.body.textContent).toContain(
      "Saya mempelajari Flutter dari nol selama magang, memakai AI sebagai alat bantu belajar",
    );
    expect(screen.getByText("In Testing")).toBeInTheDocument();
  });

  it("hides empty sections and never says PLACEHOLDER in production", async () => {
    vi.stubEnv("NODE_ENV", "production");
    await renderProject("monitoring-kontrak-lelang");
    expect(document.body.textContent).not.toMatch(/PLACEHOLDER/);
    expect(screen.queryByRole("heading", { name: "Challenges & Solutions" })).toBeNull();
    expect(screen.getByRole("heading", { name: "My Role" })).toBeInTheDocument();
  });

  it("shows a placeholder box for empty sections in development", async () => {
    vi.stubEnv("NODE_ENV", "development");
    await renderProject("monitoring-kontrak-lelang");
    expect(screen.getByText("[PLACEHOLDER: isi challenges & solutions]")).toBeInTheDocument();
  });

  it("links to the next project", async () => {
    await renderProject("tlht");
    const next = getAdjacentProject("tlht");
    expect(screen.getByRole("link", { name: new RegExp(next.title) })).toHaveAttribute("href", `/proyek/${next.slug}`);
  });
});

describe("static generation and metadata", () => {
  it("prerenders all seven projects", async () => {
    expect(await generateStaticParams()).toHaveLength(7);
  });
  it("gives each project its own title and description", async () => {
    const meta = await generateMetadata({
      params: params("absensi-karyawan-mobile"),
    });
    expect(meta.title).toBe("Sistem Absensi Karyawan Mobile — Fikri Al Hashif");
    expect(String(meta.description)).toMatch(/pengenalan wajah/);
  });
});
