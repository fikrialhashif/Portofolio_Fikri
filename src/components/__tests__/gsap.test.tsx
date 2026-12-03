import { act, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LineReveal } from "../LineReveal";
import { Timeline } from "../Timeline";

describe("Timeline", () => {
  it("renders the list with a progress line that is fully drawn without JS animation", async () => {
    await act(async () => {
      render(
        <Timeline>
          <li>Satu</li>
          <li>Dua</li>
        </Timeline>,
      );
    });
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    const fill = document.querySelector("[data-timeline-fill]") as HTMLElement;
    expect(fill).not.toBeNull();
    expect(fill.style.transform).toBe("");
  });
});

describe("LineReveal", () => {
  it("keeps the paragraph text intact", async () => {
    await act(async () => {
      render(<LineReveal text="Saya lulusan SMKN 5 Pekanbaru." className="x" />);
    });
    expect(screen.getByText("Saya lulusan SMKN 5 Pekanbaru.")).toBeInTheDocument();
  });
});
