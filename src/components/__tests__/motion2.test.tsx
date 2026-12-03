import { act, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Marquee } from "../Marquee";
import { Scramble } from "../Scramble";
import { SplitReveal } from "../SplitReveal";

describe("SplitReveal", () => {
  it("keeps the readable text and stays visible without IntersectionObserver", () => {
    render(
      <h2>
        <SplitReveal text="Mari terhubung." />
      </h2>,
    );
    const h = screen.getByRole("heading");
    expect(h.textContent).toBe("Mari terhubung.");
    expect(h.querySelectorAll(".word").length).toBe(2);
    expect(h.innerHTML).not.toContain("word-hidden");
  });
});

describe("Scramble", () => {
  it("renders the real text for readers and screen readers", async () => {
    await act(async () => {
      render(
        <p>
          <Scramble text="// proyek unggulan" />
        </p>,
      );
    });
    expect(screen.getByLabelText("// proyek unggulan")).toBeInTheDocument();
    expect(screen.getByText("// proyek unggulan")).toBeInTheDocument();
  });
});

describe("Marquee", () => {
  it("is decorative and repeats the items for a seamless loop", () => {
    const { container } = render(<Marquee items={["Laravel", "React", "Flutter"]} />);
    const root = container.firstElementChild!;
    expect(root).toHaveAttribute("aria-hidden", "true");
    expect(root.textContent!.match(/Laravel/g)!.length).toBeGreaterThanOrEqual(2);
  });
});
