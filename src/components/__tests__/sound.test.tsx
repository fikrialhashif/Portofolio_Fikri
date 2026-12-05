import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const start = vi.fn(() => true);
const stop = vi.fn();
vi.mock("@/lib/ambient", () => ({
  audioSupported: () => true,
  startAmbient: () => start(),
  stopAmbient: () => stop(),
}));

import { SoundToggle } from "../SoundToggle";

describe("SoundToggle", () => {
  it("mati secara bawaan lalu menyala dan mati saat ditekan", () => {
    render(<SoundToggle />);
    const btn = screen.getByRole("button", { name: "Nyalakan musik latar" });
    expect(btn).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(btn);
    expect(start).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Matikan musik latar" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "Matikan musik latar" }));
    expect(stop).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Nyalakan musik latar" })).toBeInTheDocument();
  });
});
