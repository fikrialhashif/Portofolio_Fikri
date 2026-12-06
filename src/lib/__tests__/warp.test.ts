import { describe, expect, it } from "vitest";
import { makeWarpStars, odometerDigits, projectWarp, stepWarpStar, warpStarCount } from "../warp";

const seq = (vals: number[]) => {
  let i = 0;
  return () => vals[i++ % vals.length];
};

describe("bintang warp", () => {
  it("jumlah bintang mengikuti luas layar dengan batas bawah dan atas", () => {
    expect(warpStarCount(100, 100)).toBe(80);
    expect(warpStarCount(1440, 900)).toBe(498);
    expect(warpStarCount(4000, 3000)).toBe(520);
  });

  it("bintang mendekat lalu muncul lagi di kejauhan setelah lewat", () => {
    const [s] = makeWarpStars(1, seq([0.5]));
    const z0 = s.z;
    stepWarpStar(s, 0.1, seq([0.5]));
    expect(s.z).toBeCloseTo(z0 - 0.1);
    expect(s.pz).toBeCloseTo(z0);
    stepWarpStar(s, 1, seq([0.75, 0.25]));
    expect(s.z).toBe(1);
    expect(s.x).toBeCloseTo(0.5);
    expect(s.y).toBeCloseTo(-0.5);
  });

  it("makin dekat makin jauh dari titik hilang", () => {
    const far = projectWarp(0.5, 0, 1, 100, 100, 200);
    const near = projectWarp(0.5, 0, 0.5, 100, 100, 200);
    expect(far.sx).toBe(200);
    expect(near.sx).toBe(300);
  });
});

describe("odometerDigits", () => {
  it("memecah angka menjadi ratusan, puluhan, satuan dan membatasi 0..100", () => {
    expect(odometerDigits(7.9)).toEqual([0, 0, 7]);
    expect(odometerDigits(52)).toEqual([0, 5, 2]);
    expect(odometerDigits(100)).toEqual([1, 0, 0]);
    expect(odometerDigits(140)).toEqual([1, 0, 0]);
    expect(odometerDigits(-3)).toEqual([0, 0, 0]);
  });
});
