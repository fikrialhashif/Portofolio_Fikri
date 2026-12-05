import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { PRELOAD_CLASS } from "@/lib/intro";
import { PhotoReveal } from "../PhotoReveal";
import { Preloader } from "../intro/Preloader";

beforeAll(() => {
  // jsdom tidak punya matchMedia; GSAP memanggilnya saat animasi berjalan.
  window.matchMedia ??= ((q: string) => ({
    matches: false,
    media: q,
    onchange: null,
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
    dispatchEvent: () => false,
  })) as typeof window.matchMedia;
});

afterEach(() => document.documentElement.classList.remove(PRELOAD_CLASS));

describe("Preloader", () => {
  it("menghilang sendiri bila kelas preloading tidak dipasang (kunjungan ulang atau tanpa JS)", async () => {
    await act(async () => {
      render(<Preloader />);
    });
    expect(document.querySelector(".preloader")).toBeNull();
  });

  it("tetap tampil selama halaman masih dimuat", async () => {
    document.documentElement.classList.add(PRELOAD_CLASS);
    await act(async () => {
      render(<Preloader />);
    });
    expect(document.querySelector(".preloader")).not.toBeNull();
  });
});

describe("PhotoReveal", () => {
  it("bisa diganti lewat keyboard atau ketukan, dan foto utama punya label", async () => {
    await act(async () => {
      render(<PhotoReveal src="/images/fikri.jpg" alt="Foto Fikri" width={800} height={1274} />);
    });
    const button = screen.getByRole("button", { name: /Foto Fikri/ });
    expect(button).toHaveAttribute("aria-pressed", "false");
    await act(async () => {
      fireEvent.click(button, { detail: 0 });
    });
    expect(button).toHaveAttribute("aria-pressed", "true");
  });
});
