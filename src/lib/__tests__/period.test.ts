import { describe, expect, it } from "vitest";
import { formatPeriod, isOngoing } from "../period";

describe("formatPeriod", () => {
  it("shows 'Sekarang' while the internship is running", () => {
    expect(formatPeriod("2026-08-18", "2026-12-18", new Date("2026-12-03"))).toBe("Agu 2026 – Sekarang");
  });
  it("collapses the year once a same-year period has ended", () => {
    expect(formatPeriod("2026-08-18", "2026-12-18", new Date("2026-12-19"))).toBe("Agu – Des 2026");
  });
  it("shows both years for a period across years", () => {
    expect(formatPeriod("2022-09-01", "2023-01-31", new Date("2026-12-03"))).toBe("Sep 2022 – Jan 2023");
  });
});

describe("isOngoing", () => {
  it("is still ongoing late on the last day in Jakarta time", () => {
    expect(isOngoing("2026-12-18", new Date("2026-12-18T23:00:00+07:00"))).toBe(true);
  });
  it("has ended just after midnight Jakarta time on the next day", () => {
    expect(isOngoing("2026-12-18", new Date("2026-12-19T00:30:00+07:00"))).toBe(false);
  });
});
