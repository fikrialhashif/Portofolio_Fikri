import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ProjectPage, { generateMetadata, generateStaticParams } from "../[slug]/page";
import { getAdjacentProject, getPrevProject } from "@/data/projects";

const params = (slug: string) => Promise.resolve({ slug });

// Semua proyek asli sudah terisi; "contoh-tipis" dipakai untuk menguji bagian yang kosong.
vi.mock("@/data/projects", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/data/projects")>();
  const thin = { slug: "contoh-tipis", title: "Contoh Tipis", summary: "Contoh.", role: "Backend", stack: ["Laravel"] };
  return { ...actual, getProject: (s: string) => (s === thin.slug ? thin : actual.getProject(s)) };
});

async function renderProject(slug: string) {
  render(await ProjectPage({ params: params(slug) }));
}

afterEach(() => vi.unstubAllEnvs());

describe("project detail page", () => {
  it("shows the filled sections of the featured project", async () => {
    await renderProject("absensi-karyawan-mobile");
    for (const h of ["Features", "Challenges & Solutions", "Results"]) {
      expect(screen.getByRole("heading", { name: new RegExp(h) })).toBeInTheDocument();
    }
    // Peran dan stack ada di kartu ringkasan, bukan sebagai bagian terpisah.
    expect(screen.getByText("my role")).toBeInTheDocument();
    expect(screen.getByText("Fullstack: seluruh aplikasi Flutter, backend Laravel, dan tampilan web admin")).toBeInTheDocument();
    expect(screen.getByRole("list", { name: "Tech stack" })).toHaveTextContent("OpenCV");
    expect(screen.getByText("ilustrasi")).toBeInTheDocument();
    expect(document.body.textContent).toContain(
      "Waktu absen tidak diambil dari jam HP. Aplikasi menyimpan patokan waktu dari server",
    );
    expect(screen.getByText("In Testing")).toBeInTheDocument();
  });

  it("hides empty sections and never says PLACEHOLDER in production", async () => {
    vi.stubEnv("NODE_ENV", "production");
    await renderProject("contoh-tipis");
    expect(document.body.textContent).not.toMatch(/PLACEHOLDER/);
    expect(screen.queryByRole("heading", { name: /Challenges & Solutions/ })).toBeNull();
    expect(screen.queryByRole("heading", { name: /How It Works/ })).toBeNull();
    expect(screen.getByText("Backend")).toBeInTheDocument();
  });

  it("shows a placeholder box for empty sections in development", async () => {
    vi.stubEnv("NODE_ENV", "development");
    await renderProject("contoh-tipis");
    expect(screen.getByText("[PLACEHOLDER: isi challenges & solutions]")).toBeInTheDocument();
    expect(screen.getByText("[PLACEHOLDER: isi how it works]")).toBeInTheDocument();
  });

  it("shows the How It Works flow of the contract monitoring project", async () => {
    await renderProject("monitoring-kontrak-lelang");
    const flow = screen.getByRole("heading", { name: /How It Works/ }).closest("section")!;
    expect(flow.querySelectorAll("ol > li")).toHaveLength(5);
    expect(flow.textContent).toMatch(/16 tahapannya/);
  });

  it("links to the previous and next project", async () => {
    await renderProject("tlht");
    const next = getAdjacentProject("tlht");
    const prev = getPrevProject("tlht");
    expect(screen.getByRole("link", { name: new RegExp(next.title) })).toHaveAttribute("href", `/proyek/${next.slug}`);
    expect(screen.getByRole("link", { name: new RegExp(prev.title) })).toHaveAttribute("href", `/proyek/${prev.slug}`);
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
