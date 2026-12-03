import { describe, expect, it } from "vitest";
import { getProject } from "@/data/projects";
import { getProjectSections, missingFields, visibleSections } from "../content";

const thin = () => getProject("monitoring-kontrak-lelang")!;

describe("visibleSections", () => {
  it("drops empty sections in production", () => {
    const keys = visibleSections(getProjectSections(thin()), "production").map((s) => s.key);
    expect(keys).not.toContain("challenge");
    expect(keys).toContain("role");
    expect(keys).toContain("stack");
  });
  it("keeps empty sections in development so they can be shown as placeholders", () => {
    const challenge = visibleSections(getProjectSections(thin()), "development").find((s) => s.key === "challenge");
    expect(challenge).toBeDefined();
    expect(challenge!.value).toBeUndefined();
  });
});

describe("missingFields", () => {
  it("lists the story fields Fikri has not written yet", () => {
    expect(missingFields(thin())).toEqual(expect.arrayContaining(["problem", "challenge", "result"]));
  });
  it("does not report the featured project's challenge as missing", () => {
    expect(missingFields(getProject("absensi-karyawan-mobile")!)).not.toContain("challenge");
  });
});
