import { describe, expect, it } from "vitest";
import { makeShootingStar, makeStars, starCount } from "../starfield";

describe("starfield", () => {
  it("menyesuaikan jumlah bintang dengan luas layar, dengan batas atas", () => {
    expect(starCount(390, 844)).toBe(65);
    expect(starCount(5000, 3000)).toBe(320);
    expect(makeStars(0, 0)).toHaveLength(0);
  });
  it("menaruh bintang di dalam layar", () => {
    for (const s of makeStars(800, 600)) {
      expect(s.x).toBeGreaterThanOrEqual(0);
      expect(s.x).toBeLessThanOrEqual(800);
      expect(s.y).toBeLessThanOrEqual(600);
      expect(s.alpha).toBeLessThanOrEqual(1);
    }
  });
  it("bintang jatuh meluncur ke kiri bawah", () => {
    const s = makeShootingStar(1440, 900, 0);
    expect(s.dx).toBeLessThan(0);
    expect(s.dy).toBeGreaterThan(0);
  });
});

import { activeSection } from "../scrollspy";

describe("activeSection", () => {
  const tops = (a: number[]) => ["beranda", "tentang", "kontak"].map((id, i) => ({ id, top: a[i] }));
  it("memilih bagian terakhir yang sudah melewati garis baca", () => {
    expect(activeSection(tops([0, 900, 2000]), 800, false)).toBe("beranda");
    expect(activeSection(tops([-1000, 200, 1500]), 800, false)).toBe("tentang");
    expect(activeSection(tops([-3000, -2000, 600]), 800, true)).toBe("kontak");
    expect(activeSection([], 800, false)).toBeNull();
  });
});
