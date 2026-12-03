import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Reveal } from "../Reveal";

describe("Reveal", () => {
  it("keeps content visible when IntersectionObserver is unavailable", () => {
    // jsdom has no IntersectionObserver, like an old browser or no-JS render.
    render(<Reveal>Isi penting</Reveal>);
    const el = screen.getByText("Isi penting");
    expect(el.className).not.toContain("reveal-hidden");
    expect(el.className).not.toContain("opacity-0");
  });
});
