import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Page from "../page";

describe("home page smoke", () => {
  it("shows the owner's name", () => {
    render(<Page />);
    expect(screen.getAllByText(/Fikri/i).length).toBeGreaterThan(0);
    expect(document.body.textContent).toMatch(/Fikri\s*Al\s*Hashif/i);
  });
});
