import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TechKeycaps } from "../TechKeycaps";

const GROUPS = [
  { group: "Languages", items: ["Python", "PHP", "Kotlin"] },
  { group: "Web", items: ["React"] },
];

describe("TechKeycaps", () => {
  it("renders one keycap with a logo per technology, grouped under a heading per row", () => {
    render(<TechKeycaps groups={GROUPS} />);
    const keys = screen.getAllByRole("button");
    expect(keys.map((k) => k.textContent)).toEqual(["Python", "PHP", "Kotlin", "React"]);
    for (const k of keys) expect(k.querySelector("svg path")).not.toBeNull();
    expect(screen.getByRole("heading", { name: "Languages" })).toBeInTheDocument();
    expect(keys[0]).toHaveAttribute("data-tone", "slate");
    expect(keys[3]).toHaveAttribute("data-tone", "navy");
  });

  it("goes down while Enter or Space is held and comes back up on release", () => {
    render(<TechKeycaps groups={GROUPS} />);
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

  it("presses every keycap whose name starts with the typed letter", () => {
    render(<TechKeycaps groups={GROUPS} />);
    act(() => {
      fireEvent.keyDown(window, { key: "p" });
    });
    expect(screen.getByRole("button", { name: "Python" })).toHaveAttribute("data-down");
    expect(screen.getByRole("button", { name: "PHP" })).toHaveAttribute("data-down");
    expect(screen.getByRole("button", { name: "Kotlin" })).not.toHaveAttribute("data-down");
    act(() => {
      fireEvent.keyUp(window, { key: "p" });
    });
    expect(screen.getByRole("button", { name: "Python" })).not.toHaveAttribute("data-down");
  });

  it("ignores letters typed with a modifier key", () => {
    render(<TechKeycaps groups={GROUPS} />);
    act(() => {
      fireEvent.keyDown(window, { key: "r", ctrlKey: true });
    });
    expect(screen.getByRole("button", { name: "React" })).not.toHaveAttribute("data-down");
  });
});
