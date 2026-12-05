import { beforeEach, describe, expect, it, vi } from "vitest";
import { isSoundOn, registerPlayer, reportPlaying, resetSoundForTests, setSoundOn, subscribeSound } from "../sound";

function fakePlayer(playing: boolean) {
  const p = {
    playing,
    pause: vi.fn(() => (p.playing = false)),
    resume: vi.fn(() => (p.playing = true)),
    isPlaying: () => p.playing,
  };
  return p;
}

describe("saklar suara", () => {
  beforeEach(() => {
    localStorage.clear();
    resetSoundForTests(true);
  });

  it("menjeda lagu yang sedang berputar saat dimatikan dan melanjutkannya saat dinyalakan", () => {
    const p = fakePlayer(true);
    registerPlayer(p);
    setSoundOn(false, 1000);
    expect(p.pause).toHaveBeenCalledOnce();
    expect(localStorage.getItem("sound")).toBe("off");
    setSoundOn(true, 2000);
    expect(p.resume).toHaveBeenCalledOnce();
    expect(isSoundOn()).toBe(true);
  });

  it("tidak memutar lagu yang memang sedang dijeda pengguna", () => {
    const p = fakePlayer(false);
    registerPlayer(p);
    setSoundOn(false, 1000);
    setSoundOn(true, 2000);
    expect(p.pause).not.toHaveBeenCalled();
    expect(p.resume).not.toHaveBeenCalled();
  });

  it("menyala lagi bila pengguna menekan play di pemutar, tapi mengabaikan laporan yang terlambat", () => {
    const p = fakePlayer(true);
    registerPlayer(p);
    const seen: boolean[] = [];
    subscribeSound((v) => seen.push(v));
    setSoundOn(false, 1000);
    reportPlaying(p, true, 1500);
    expect(isSoundOn()).toBe(false);
    reportPlaying(p, true, 5000);
    expect(isSoundOn()).toBe(true);
    expect(seen).toEqual([false, true]);
  });
});
