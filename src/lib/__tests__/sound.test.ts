import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  getPlayback,
  isSoundOn,
  registerPlayer,
  reportPlaying,
  resetSoundForTests,
  setSoundOn,
  subscribeSound,
  togglePlaylist,
} from "../sound";

function fakePlayer(playing: boolean) {
  const p = {
    playing,
    pause: vi.fn(() => (p.playing = false)),
    resume: vi.fn(() => (p.playing = true)),
    toggle: vi.fn(() => (p.playing = !p.playing)),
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

  it("tombol musik: memutar, menjeda, dan menyalakan suara bila sedang mati", () => {
    expect(togglePlaylist()).toBe(false);
    const p = fakePlayer(false);
    registerPlayer(p);
    expect(getPlayback().ready).toBe(true);
    togglePlaylist();
    expect(p.toggle).toHaveBeenCalledOnce();
    reportPlaying(p, true, 100);
    expect(getPlayback().playing).toBe(true);
    togglePlaylist();
    expect(p.pause).toHaveBeenCalledOnce();
    setSoundOn(false, 1000);
    togglePlaylist();
    expect(isSoundOn()).toBe(true);
    expect(p.toggle).toHaveBeenCalledTimes(2);
  });

  it("tombol musik saat suara dimatikan di tengah lagu: melanjutkan, tidak memulai ulang", () => {
    const p = fakePlayer(true);
    registerPlayer(p);
    setSoundOn(false, 1000);
    togglePlaylist();
    expect(p.resume).toHaveBeenCalledOnce();
    expect(p.toggle).not.toHaveBeenCalled();
  });
});

describe("efek suara warp", () => {
  function fakeAudio() {
    const made = { osc: 0, noise: 0 };
    const param = () => ({
      value: 0,
      setValueAtTime() {},
      exponentialRampToValueAtTime() {},
      cancelScheduledValues() {},
      setTargetAtTime() {},
    });
    const node = () => ({ connect: (n: unknown) => n, gain: param(), frequency: param(), Q: param(), type: "" });
    class FakeCtx {
      state = "running";
      currentTime = 0;
      sampleRate = 8000;
      destination = {};
      resume() {
        return Promise.resolve();
      }
      createGain() {
        return node();
      }
      createBiquadFilter() {
        return node();
      }
      createOscillator() {
        made.osc++;
        return { ...node(), start() {}, stop() {} };
      }
      createBuffer(_c: number, len: number) {
        return { getChannelData: () => new Float32Array(len) };
      }
      createBufferSource() {
        made.noise++;
        return { ...node(), buffer: null, start() {}, stop() {} };
      }
    }
    vi.stubGlobal("AudioContext", FakeCtx);
    return made;
  }
  const activation = (active: boolean) =>
    Object.defineProperty(navigator, "userActivation", { value: { hasBeenActive: active }, configurable: true });

  it("tidak berbunyi sebelum pengunjung berinteraksi atau saat suara dimatikan", async () => {
    vi.resetModules();
    const made = fakeAudio();
    const s = await import("../sound");
    s.resetSoundForTests(true);
    activation(false);
    s.playWarp();
    expect(made.osc + made.noise).toBe(0);
    activation(true);
    s.setSoundOn(false);
    s.playWarp();
    expect(made.osc + made.noise).toBe(0);
  });

  it("berbunyi (desis, nada naik, dentuman, denting) saat suara menyala dan sudah diizinkan", async () => {
    vi.resetModules();
    const made = fakeAudio();
    const s = await import("../sound");
    s.resetSoundForTests(true);
    activation(true);
    s.playWarp();
    expect(made.noise).toBe(1);
    expect(made.osc).toBe(4);
    vi.unstubAllGlobals();
  });
});
