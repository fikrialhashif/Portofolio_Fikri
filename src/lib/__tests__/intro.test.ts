import { afterEach, describe, expect, it, vi } from "vitest";
import { afterIntro, approach, finishIntro, loadProgress, PRELOAD_CLASS } from "../intro";

afterEach(() => {
  document.documentElement.classList.remove(PRELOAD_CLASS);
  sessionStorage.clear();
});

describe("loadProgress", () => {
  it("dibatasi oleh tugas maupun waktu minimum", () => {
    expect(loadProgress(3, 3, 0, 1000)).toBe(0);
    expect(loadProgress(1, 4, 2000, 1000)).toBe(25);
    expect(loadProgress(4, 4, 500, 1000)).toBe(50);
    expect(loadProgress(4, 4, 1500, 1000)).toBe(100);
    expect(loadProgress(0, 0, 1000, 1000)).toBe(100);
  });
});

describe("approach", () => {
  it("naik menuju target tanpa melewati 100 dan tanpa turun", () => {
    let v = 0;
    for (let i = 0; i < 200; i++) v = approach(v, 100, 16);
    expect(v).toBe(100);
    expect(approach(60, 40, 16)).toBe(60);
    expect(approach(10, 50, 16)).toBeGreaterThan(10);
  });
});

describe("afterIntro", () => {
  it("langsung jalan bila tidak ada preloader", () => {
    const cb = vi.fn();
    afterIntro(cb);
    expect(cb).toHaveBeenCalledOnce();
  });
  it("menunggu finishIntro saat preloader aktif", () => {
    document.documentElement.classList.add(PRELOAD_CLASS);
    const cb = vi.fn();
    afterIntro(cb);
    expect(cb).not.toHaveBeenCalled();
    finishIntro();
    expect(cb).toHaveBeenCalledOnce();
    expect(document.documentElement.classList.contains(PRELOAD_CLASS)).toBe(false);
    expect(sessionStorage.getItem("intro-seen")).toBe("1");
  });
});
