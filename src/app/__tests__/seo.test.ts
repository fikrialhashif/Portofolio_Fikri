import { describe, expect, it } from "vitest";
import sitemap from "../sitemap";
import robots from "../robots";

describe("sitemap and robots", () => {
  it("lists the home page and the seven project pages", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toHaveLength(8);
    expect(urls[0]).toBe("http://localhost:3000/");
    expect(urls).toContain("http://localhost:3000/proyek/absensi-karyawan-mobile");
  });
  it("allows crawling and points at the sitemap", () => {
    const r = robots();
    expect(r.rules).toEqual({ userAgent: "*", allow: "/" });
    expect(r.sitemap).toBe("http://localhost:3000/sitemap.xml");
  });
});
