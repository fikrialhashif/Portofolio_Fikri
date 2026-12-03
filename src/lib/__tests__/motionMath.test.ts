import { describe, expect, it } from "vitest";
import { heroParallax, marqueeRate, scrambleText, scrollProgress } from "../motionMath";

describe("scrambleText", () => {
  const rng = () => 0.5;
  it("ends exactly on the real text", () => {
    expect(scrambleText("// proyek unggulan", 1, rng)).toBe("// proyek unggulan");
  });
  it("keeps length, spaces and slashes while scrambling", () => {
    const out = scrambleText("// proyek unggulan", 0, rng);
    expect(out).toHaveLength("// proyek unggulan".length);
    expect(out.slice(0, 3)).toBe("// ");
    expect(out[9]).toBe(" ");
    expect(out).not.toBe("// proyek unggulan");
  });
  it("reveals from left to right as progress grows", () => {
    const out = scrambleText("abcdefghij", 0.5, rng);
    expect(out.slice(0, 5)).toBe("abcde");
    expect(out.slice(5)).not.toBe("fghij");
  });
});

describe("scrollProgress", () => {
  it("is 0 at the top, 1 at the bottom, clamped", () => {
    expect(scrollProgress(0, 3000, 1000)).toBe(0);
    expect(scrollProgress(1000, 3000, 1000)).toBe(0.5);
    expect(scrollProgress(5000, 3000, 1000)).toBe(1);
    expect(scrollProgress(100, 800, 1000)).toBe(0); // page shorter than the screen
  });
});

describe("heroParallax", () => {
  it("is neutral at the top", () => {
    expect(heroParallax(0, 800)).toEqual({ y: 0, scale: 1, opacity: 1 });
  });
  it("shrinks, lowers and fades the name as the hero scrolls away, clamped", () => {
    const mid = heroParallax(400, 800);
    expect(mid.scale).toBeLessThan(1);
    expect(mid.y).toBeGreaterThan(0);
    expect(mid.opacity).toBeLessThan(1);
    expect(heroParallax(5000, 800)).toEqual(heroParallax(800, 800));
    expect(heroParallax(800, 800).opacity).toBeGreaterThanOrEqual(0.2);
  });
});

describe("marqueeRate", () => {
  it("runs at base speed when idle", () => {
    expect(marqueeRate(0)).toBe(1);
  });
  it("speeds up with scroll speed and reverses when scrolling up, capped", () => {
    expect(marqueeRate(2)).toBeGreaterThan(1);
    expect(marqueeRate(-2)).toBeLessThan(0);
    expect(Math.abs(marqueeRate(1000))).toBeLessThanOrEqual(5);
  });
});
