import { act, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Page from "../page";
import { Hero } from "@/components/sections/Hero";
import { InternStatus } from "@/components/InternStatus";
import { CV_PUBLIC_PATH } from "@/lib/cv";

describe("home page", () => {
  it("leads with the name and the two primary actions", () => {
    render(<Page />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toMatch(/Fikri\s+Al Hashif/);
    expect(screen.getByRole("link", { name: /Lihat Proyek/i })).toHaveAttribute("href", "#proyek");
    const cv = screen.getAllByRole("link", { name: /Unduh CV/i });
    expect(cv.length).toBe(2);
    cv.forEach((a) => {
      expect(a).toHaveAttribute("href", CV_PUBLIC_PATH);
      expect(a).toHaveAttribute("download");
    });
  });

  it("hides the CV button when the file is missing", () => {
    render(<Hero cvAvailable={false} />);
    expect(screen.queryByText(/Unduh CV/i)).toBeNull();
  });

  it("features the attendance project with its trial status", () => {
    render(<Page />);
    const featured = document.getElementById("proyek-unggulan")!;
    expect(within(featured).getByText("Uji coba")).toBeInTheDocument();
    expect(within(featured).getByRole("link", { name: /detail/i })).toHaveAttribute(
      "href",
      "/proyek/absensi-karyawan-mobile",
    );
  });

  it("lists the six other projects as linked cards", () => {
    render(<Page />);
    const grid = screen.getByTestId("project-grid");
    const links = within(grid).getAllByRole("link");
    expect(links).toHaveLength(6);
    links.forEach((a) => expect(a.getAttribute("href")).toMatch(/^\/proyek\/[a-z0-9-]+$/));
  });

  it("lists eight campus projects without detail links", () => {
    render(<Page />);
    const list = screen.getByTestId("campus-projects");
    expect(within(list).getAllByRole("listitem")).toHaveLength(8);
    expect(within(list).queryAllByRole("link")).toHaveLength(0);
  });

  it("gives exact contact links, opening external ones safely", () => {
    render(<Page />);
    const contact = document.getElementById("kontak")!;
    expect(within(contact).getByRole("link", { name: /fikrialhashif17@gmail.com/ })).toHaveAttribute(
      "href",
      "mailto:fikrialhashif17@gmail.com",
    );
    const gh = within(contact).getByRole("link", { name: /GitHub/ });
    expect(gh).toHaveAttribute("href", "https://github.com/fikrialhashif");
    expect(gh).toHaveAttribute("target", "_blank");
    expect(gh).toHaveAttribute("rel", "noopener noreferrer");
    expect(within(contact).getByRole("link", { name: /LinkedIn/ })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/fikri-al-hashif-9a10973a3/",
    );
  });

  it("shows education, experience, organisations and certification from the CV", () => {
    render(<Page />);
    const text = document.body.textContent!;
    for (const s of [
      "Sarjana Terapan (D4) Teknik Informatika",
      "Okt 2027",
      "3.40",
      "Utama Security",
      "MikroTik",
      "ITSA SPORT 2025",
    ]) {
      expect(text).toContain(s);
    }
    expect(document.querySelector("progress, [role=progressbar]")).toBeNull();
    expect(text).not.toMatch(/PLACEHOLDER/);
  });

  it("has a skip link and section anchors", () => {
    render(<Page />);
    for (const id of ["konten", "proyek", "pengalaman", "keahlian", "tentang", "kontak"]) {
      expect(document.getElementById(id)).not.toBeNull();
    }
  });
});

describe("InternStatus", () => {
  it("says 'Magang' during the internship", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-03T10:00:00+07:00"));
    await act(async () => {
      render(<InternStatus />);
    });
    expect(screen.getByText("Magang @ PT Bumi Siak Pusako")).toBeInTheDocument();
  });
  it("switches to the finished wording after 18 Dec 2026", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-19T10:00:00+07:00"));
    await act(async () => {
      render(<InternStatus />);
    });
    expect(screen.getByText("Software Engineer Intern @ PT Bumi Siak Pusako (Agu–Des 2026)")).toBeInTheDocument();
  });
});

describe("hero name reveal", () => {
  it("animates letter by letter while keeping the readable name", () => {
    render(<Hero cvAvailable />);
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1.textContent).toBe("Fikri Al Hashif");
    expect(h1.querySelectorAll(".letter").length).toBe("FikriAlHashif".length);
  });
});
