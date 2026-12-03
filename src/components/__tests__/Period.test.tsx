import { act, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Period } from "../Period";

describe("Period", () => {
  it("updates to the finished range in the browser after the internship ends", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-19T10:00:00+07:00"));
    await act(async () => {
      render(<Period start="2026-08-18" end="2026-12-18" />);
    });
    expect(screen.getByText("Agu – Des 2026")).toBeInTheDocument();
  });
  it("shows 'Sekarang' during the internship", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-03T10:00:00+07:00"));
    await act(async () => {
      render(<Period start="2026-08-18" end="2026-12-18" />);
    });
    expect(screen.getByText("Agu 2026 – Sekarang")).toBeInTheDocument();
  });
});
