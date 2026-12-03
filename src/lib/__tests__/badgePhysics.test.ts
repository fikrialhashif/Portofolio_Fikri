import { describe, expect, it } from "vitest";
import { createBadge, dist, pinPoint, releasePin, stepBadge } from "../badgePhysics";

const make = () =>
  createBadge({
    anchor: { x: 0, y: 4, z: 0 },
    ropeSegments: 6,
    segmentLength: 0.3,
    cardLength: 2,
  });
const run = (s: ReturnType<typeof make>, seconds: number) => {
  for (let t = 0; t < seconds; t += 1 / 60) stepBadge(s, 1 / 60);
};

describe("badge physics", () => {
  it("starts hanging straight down from the anchor", () => {
    const s = make();
    const last = s.points[s.points.length - 1];
    expect(s.points.every((p) => Math.abs(p.x) < 1e-9)).toBe(true);
    expect(last.y).toBeCloseTo(4 - (6 * 0.3 + 2), 6);
  });

  it("stays at rest when left alone", () => {
    const s = make();
    run(s, 3);
    const last = s.points[s.points.length - 1];
    expect(Math.abs(last.x)).toBeLessThan(1e-6);
    expect(last.y).toBeCloseTo(4 - 3.8, 2);
  });

  it("swings back and settles after being pushed aside", () => {
    const s = make();
    const i = s.points.length - 1;
    s.points[i].x = s.prev[i].x = 1.5;
    run(s, 0.3);
    expect(Math.abs(s.points[i].x)).toBeLessThan(1.5); // it moved
    run(s, 8);
    expect(Math.abs(s.points[i].x)).toBeLessThan(0.1); // and damped out
  });

  it("keeps rope and card lengths while moving", () => {
    const s = make();
    const i = s.points.length - 1;
    pinPoint(s, i, { x: 2, y: 1, z: 0.5 }); // drag the card aside, then let go
    run(s, 0.5);
    releasePin(s);
    for (let k = 0; k < 120; k++) {
      stepBadge(s, 1 / 60);
      s.lengths.forEach((len, j) => {
        expect(dist(s.points[j], s.points[j + 1])).toBeGreaterThan(len * 0.97);
        expect(dist(s.points[j], s.points[j + 1])).toBeLessThan(len * 1.03);
      });
    }
  });

  it("keeps the first point fixed to the anchor", () => {
    const s = make();
    s.points[3].x = s.prev[3].x = 1;
    run(s, 1);
    expect(s.points[0]).toEqual({ x: 0, y: 4, z: 0 });
  });

  it("follows a drag exactly and keeps momentum after release", () => {
    const s = make();
    const i = s.points.length - 1;
    pinPoint(s, i, { x: 1, y: 1, z: 0 });
    run(s, 0.5);
    expect(s.points[i].x).toBeCloseTo(1, 6);
    expect(s.points[i].y).toBeCloseTo(1, 6);
    pinPoint(s, i, { x: 1.4, y: 1, z: 0 }); // flick to the right
    stepBadge(s, 1 / 60);
    releasePin(s);
    stepBadge(s, 1 / 60);
    expect(s.points[i].x).toBeGreaterThan(1.4);
  });

  it("spins from sideways motion and the spin settles", () => {
    const s = make();
    const i = s.points.length - 1;
    s.points[i].x = s.prev[i].x = 2;
    run(s, 0.5);
    expect(Math.abs(s.twistVel) + Math.abs(s.twist)).toBeGreaterThan(0.05);
    run(s, 12);
    expect(Math.abs(s.twist)).toBeLessThan(0.05);
  });

  it("does not explode on a huge frame time", () => {
    const s = make();
    stepBadge(s, 2);
    expect(s.points.every((p) => Number.isFinite(p.x) && Number.isFinite(p.y))).toBe(true);
  });
});

describe("nudgeBadge", () => {
  it("pushes the card sideways in the given direction", async () => {
    const { nudgeBadge } = await import("../badgePhysics");
    const s = make();
    nudgeBadge(s, 0.03);
    run(s, 0.2);
    expect(s.points[s.points.length - 1].x).toBeGreaterThan(0.01);
  });
});

describe("raiseBadge", () => {
  it("starts the card above its resting place and lets it fall back on the rope", async () => {
    const { raiseBadge } = await import("../badgePhysics");
    const s = make();
    const restY = s.points[s.points.length - 1].y;
    raiseBadge(s, 2.0); // radian: rantai diputar ke atas-samping
    expect(s.points[s.points.length - 1].y).toBeGreaterThan(restY + 1);
    expect(s.points[0]).toEqual({ x: 0, y: 4, z: 0 });
    run(s, 10);
    expect(s.points[s.points.length - 1].y).toBeCloseTo(restY, 1);
  });
});
