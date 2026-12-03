import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { canUse3D } from "@/lib/canUse3D";
import { BadgeSlot } from "../badge/BadgeSlot";
import { SmoothScroll } from "../SmoothScroll";
import { Tilt } from "../Tilt";

const lenisCtor = vi.fn();
vi.mock("lenis", () => ({
  default: class {
    constructor(opts: unknown) {
      lenisCtor(opts);
    }
    on() {}
    scrollTo() {}
    destroy() {}
  },
}));

function mockMedia(matches: Record<string, boolean>) {
  window.matchMedia = ((q: string) => ({
    matches: Object.entries(matches).some(([k, v]) => q.includes(k) && v),
    media: q,
    addEventListener() {},
    removeEventListener() {},
  })) as unknown as typeof window.matchMedia;
}

beforeEach(() => {
  lenisCtor.mockClear();
});
afterEach(() => {
  // @ts-expect-error reset between tests
  delete window.matchMedia;
});

describe("canUse3D", () => {
  it("needs WebGL and no reduced motion", () => {
    expect(canUse3D({ webgl: true, reducedMotion: false })).toBe(true);
    expect(canUse3D({ webgl: false, reducedMotion: false })).toBe(false);
    expect(canUse3D({ webgl: true, reducedMotion: true })).toBe(false);
  });
});

describe("BadgeSlot", () => {
  it("keeps the static photo card when 3D is not possible", async () => {
    await act(async () => {
      render(
        <BadgeSlot>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="Foto Fikri Al Hashif" src="/images/fikri.jpg" />
        </BadgeSlot>,
      );
    });
    const img = screen.getByAltText("Foto Fikri Al Hashif");
    expect(img).toBeVisible();
    expect(document.querySelector("canvas")).toBeNull();
  });
});

describe("Tilt", () => {
  it("tilts toward the cursor on devices with a mouse", () => {
    mockMedia({ "pointer: fine": true });
    render(<Tilt>kartu</Tilt>);
    const el = screen.getByText("kartu");
    el.getBoundingClientRect = () => ({
      left: 0,
      top: 0,
      width: 200,
      height: 100,
      right: 200,
      bottom: 100,
      x: 0,
      y: 0,
      toJSON() {},
    });
    fireEvent.pointerMove(el, { clientX: 200, clientY: 0 });
    expect(el.style.transform).toMatch(/rotateY\(6(\.0+)?deg\)/);
    fireEvent.pointerLeave(el);
    expect(el.style.transform).toBe("");
  });
  it("stays still with reduced motion", () => {
    mockMedia({
      "pointer: fine": true,
      "prefers-reduced-motion: reduce": true,
    });
    render(<Tilt>kartu</Tilt>);
    const el = screen.getByText("kartu");
    fireEvent.pointerMove(el, { clientX: 200, clientY: 0 });
    expect(el.style.transform).toBe("");
  });
});

describe("SmoothScroll", () => {
  it("starts smooth scrolling normally", async () => {
    mockMedia({});
    await act(async () => {
      render(<SmoothScroll />);
    });
    expect(lenisCtor).toHaveBeenCalledTimes(1);
  });
  it("is off with reduced motion", async () => {
    mockMedia({ "prefers-reduced-motion: reduce": true });
    await act(async () => {
      render(<SmoothScroll />);
    });
    expect(lenisCtor).not.toHaveBeenCalled();
  });
});
