import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TechKeyboard } from "../TechKeyboard";

describe("TechKeyboard", () => {
  it("renders one keycap with a logo per technology, grouped by row", () => {
    render(<TechKeyboard groups={[{ group: "Languages", items: ["Python", "PHP"] }, { group: "Mobile", items: ["Flutter"] }]} />);
    const keys = screen.getAllByRole("button");
    expect(keys.map((k) => k.textContent)).toEqual(["Python", "PHP", "Flutter"]);
    for (const k of keys) expect(k.querySelector("svg path")).not.toBeNull();
    expect(screen.getByRole("heading", { name: "Languages" })).toBeInTheDocument();
  });

  it("goes down while Enter or Space is held and comes back up on release", () => {
    render(<TechKeyboard groups={[{ group: "Web", items: ["React"] }]} />);
    const key = screen.getByRole("button", { name: "React" });
    fireEvent.keyDown(key, { key: "Enter" });
    expect(key).toHaveAttribute("data-down");
    fireEvent.keyUp(key, { key: "Enter" });
    expect(key).not.toHaveAttribute("data-down");
    fireEvent.keyDown(key, { key: " " });
    expect(key).toHaveAttribute("data-down");
    fireEvent.blur(key);
    expect(key).not.toHaveAttribute("data-down");
  });
});
