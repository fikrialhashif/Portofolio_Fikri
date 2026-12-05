import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const click = vi.fn();
vi.mock("@/lib/sound", async (orig) => ({
  ...(await orig<typeof import("@/lib/sound")>()),
  playClick: () => click(),
}));

import { SoundToggle } from "../SoundToggle";
import { isSoundOn } from "@/lib/sound";

describe("SoundToggle", () => {
  it("menyala secara bawaan, bisa dimatikan dan dinyalakan, dan berbunyi klik saat layar diketuk", () => {
    render(<SoundToggle />);
    const btn = screen.getByRole("button", { name: "Matikan suara" });
    expect(btn).toHaveAttribute("aria-pressed", "true");
    fireEvent.pointerDown(document.body, { button: 0 });
    expect(click).toHaveBeenCalledTimes(1);
    fireEvent.click(btn);
    expect(isSoundOn()).toBe(false);
    expect(screen.getByRole("button", { name: "Nyalakan suara" })).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(screen.getByRole("button", { name: "Nyalakan suara" }));
    expect(isSoundOn()).toBe(true);
  });
});
