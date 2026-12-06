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
    expect(screen.getByRole("link", { name: /View Projects/i })).toHaveAttribute("href", "#proyek");
    const cv = screen.getAllByRole("link", { name: /Download CV/i, hidden: true });
    expect(cv.length).toBe(2);
    cv.forEach((a) => {
      expect(a).toHaveAttribute("href", CV_PUBLIC_PATH);
      expect(a).toHaveAttribute("download");
    });
  });

  it("hides the CV button when the file is missing", () => {
    render(<Hero cvAvailable={false} />);
    expect(screen.queryByText(/Download CV/i)).toBeNull();
  });

  it("features the attendance project with its trial status", () => {
    render(<Page />);
    const featured = document.getElementById("proyek-unggulan")!;
    expect(within(featured).getByText("In Testing")).toBeInTheDocument();
    expect(within(featured).getByRole("link", { name: /detail/i })).toHaveAttribute(
      "href",
      "/proyek/absensi-karyawan-mobile",
    );
  });

  it("lists all seven internship projects as linked cards in the first tab", () => {
    render(<Page />);
    const grid = screen.getByTestId("project-grid");
    const links = within(grid).getAllByRole("link");
    expect(links).toHaveLength(7);
    links.forEach((a) => expect(a.getAttribute("href")).toMatch(/^\/proyek\/[a-z0-9-]+$/));
  });

  it("lists eight campus projects without detail links", () => {
    render(<Page />);
    const list = screen.getByTestId("campus-projects");
    expect(within(list).getAllByRole("listitem", { hidden: true })).toHaveLength(8);
    expect(within(list).queryAllByRole("link", { hidden: true })).toHaveLength(0);
  });

  it("gives exact contact links, opening external ones safely", () => {
    render(<Page />);
    const contact = document.getElementById("kontak")!;
    expect(within(contact).getByRole("link", { name: /fikrialhashif17@gmail.com/ })).toHaveAttribute(
      "href",
      "mailto:fikrialhashif17@gmail.com",
    );
    const gh = within(contact).getByRole("link", { name: /^GitHub/ });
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
      "3.68",
      "Utama Security",
      "MikroTik",
      "ITSA SPORT 2025",
    ]) {
      expect(text).toContain(s);
    }
    expect(document.querySelector("progress, [role=progressbar]")).toBeNull();
    expect(text).not.toMatch(/PLACEHOLDER/);
  });

  it("shows every certificate with a button that opens its image", async () => {
    const { fireEvent } = await import("@testing-library/react");
    render(<Page />);
    const buttons = screen.getAllByRole("button", { name: /^Lihat sertifikat/, hidden: true });
    expect(buttons).toHaveLength(4);
    expect(screen.getAllByRole("button", { name: /^Lihat dokumentasi/, hidden: true })).toHaveLength(2);
    fireEvent.click(screen.getByRole("button", { name: "Lihat sertifikat CCNA: Introduction to Networks", hidden: true }));
    expect(
      screen.getByRole("img", { name: /Sertifikat CCNA: Introduction to Networks/, hidden: true }),
    ).toBeInTheDocument();
  });

  it("has a skip link and section anchors", () => {
    render(<Page />);
    for (const id of ["konten", "beranda", "proyek", "portofolio", "pengalaman", "keahlian", "tentang", "kontak"]) {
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

describe("portfolio tabs", () => {
  it("switches panels by click and arrow keys, and shows the stats from the data", async () => {
    const { fireEvent } = await import("@testing-library/react");
    render(<Page />);
    const tabs = screen.getAllByRole("tab");
    expect(tabs.map((t) => t.textContent)).toEqual([
      "Internship Projects7",
      "Campus Projects8",
      "Certifications & Organizations6",
      "Tech Stack22",
    ]);
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    fireEvent.click(tabs[1]);
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    expect(screen.getByTestId("campus-projects")).toBeVisible();
    fireEvent.keyDown(tabs[1], { key: "ArrowRight" });
    expect(tabs[2]).toHaveAttribute("aria-selected", "true");
    fireEvent.keyDown(tabs[2], { key: "Home" });
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    // Folder di "Tentang saya" menampilkan jumlah dari data, dan tombol "ooo" membuka tab yang sesuai.
    expect(screen.getByRole("button", { name: "Internship Projects: 7. Open folder" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Campus Projects: 8. Open folder" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("link", { name: "Open Campus Projects in Portfolio" }));
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
  });
});
