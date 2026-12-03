import { act } from "@testing-library/react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { InternStatus } from "../InternStatus";
import { Period } from "../Period";

afterEach(() => vi.unstubAllEnvs());

/** Simulasi nyata: HTML dibuat saat build (3 Des), lalu dibuka di browser pada 19 Des. */
async function hydrateAfterEnd(ui: React.ReactElement) {
  vi.stubEnv("NEXT_PUBLIC_BUILD_TIME", "2026-12-03T10:00:00+07:00");
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-12-03T10:00:00+07:00"));
  const container = document.createElement("div");
  container.innerHTML = renderToString(ui);
  document.body.appendChild(container);
  vi.setSystemTime(new Date("2026-12-19T10:00:00+07:00"));
  await act(async () => {
    hydrateRoot(container, ui);
  });
  return container;
}

describe("date text after hydration", () => {
  it("Period switches from 'Sekarang' to the finished range on a real page load", async () => {
    const c = await hydrateAfterEnd(<Period start="2026-08-18" end="2026-12-18" />);
    expect(c.textContent).toBe("Agu – Des 2026");
  });
  it("InternStatus switches to the finished wording on a real page load", async () => {
    const c = await hydrateAfterEnd(<InternStatus />);
    expect(c.textContent).toBe("Software Engineer Intern @ PT Bumi Siak Pusako (Agu–Des 2026)");
  });
});

describe("profile facts", () => {
  it("does not state a location for the PT Bumi Siak Pusako internship that no source gives", async () => {
    const { profile } = await import("@/data/profile");
    expect(profile.experiences[0].location).toBeUndefined();
  });
});
