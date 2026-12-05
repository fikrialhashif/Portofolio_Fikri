/**
 * Satu saklar suara untuk seluruh situs (tombol bulat di navbar):
 * - suara klik/tekan saat pengguna mengetuk layar (disintesis dengan Web Audio, tanpa berkas audio);
 * - pemutar playlist Spotify: saat suara dimatikan, lagu yang sedang berputar dijeda,
 *   dan saat dinyalakan lagi, lagu itu dilanjutkan.
 * Pilihan disimpan di localStorage. Bawaannya menyala.
 */
export const SOUND_STORAGE_KEY = "sound";

export type Player = {
  pause: () => void;
  resume: () => void;
  isPlaying: () => boolean;
};

type Listener = (on: boolean) => void;

let on = true;
let loaded = false;
const listeners = new Set<Listener>();
const players = new Set<Player>();
/** Pemutar yang kita jeda karena suara dimatikan; hanya ini yang dilanjutkan saat suara menyala. */
const pausedByMute = new Set<Player>();
/** Waktu jeda terakhir oleh saklar; laporan "sedang main" yang terlambat dari pemutar diabaikan. */
let mutedAt = 0;
const STALE_MS = 1500;

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    on = window.localStorage.getItem(SOUND_STORAGE_KEY) !== "off";
  } catch {
    on = true;
  }
}

export function isSoundOn() {
  load();
  return on;
}

export function subscribeSound(fn: Listener) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function setSoundOn(next: boolean, now = Date.now()) {
  load();
  if (next === on) return;
  on = next;
  try {
    window.localStorage.setItem(SOUND_STORAGE_KEY, next ? "on" : "off");
  } catch {
    /* penyimpanan diblokir: pilihan berlaku sampai halaman ditutup */
  }
  if (!next) {
    mutedAt = now;
    players.forEach((p) => {
      if (p.isPlaying()) {
        pausedByMute.add(p);
        p.pause();
      }
    });
  } else {
    pausedByMute.forEach((p) => p.resume());
    pausedByMute.clear();
  }
  listeners.forEach((fn) => fn(on));
}

export function registerPlayer(p: Player) {
  players.add(p);
  return () => {
    players.delete(p);
    pausedByMute.delete(p);
  };
}

/**
 * Dipanggil pemutar saat statusnya berubah. Bila pengguna sendiri menekan play di pemutar
 * ketika suara mati, saklar ikut menyala agar tombol di navbar sesuai kenyataan.
 */
export function reportPlaying(p: Player, playing: boolean, now = Date.now()) {
  load();
  if (!playing) return;
  pausedByMute.delete(p);
  if (!on && now - mutedAt > STALE_MS) setSoundOn(true, now);
}

/** Hanya untuk tes. */
export function resetSoundForTests(initial = true) {
  on = initial;
  loaded = true;
  mutedAt = 0;
  listeners.clear();
  players.clear();
  pausedByMute.clear();
}

let ctx: AudioContext | null = null;
let lastClick = 0;

/** Bunyi "tik" pendek dan lembut. Tidak berbunyi bila suara dimatikan atau browser tak mendukung. */
export function playClick() {
  if (!isSoundOn() || typeof window === "undefined") return;
  const C =
    window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!C) return;
  const t = performance.now();
  if (t - lastClick < 40) return;
  lastClick = t;
  try {
    ctx ??= new C();
    if (ctx.state === "suspended") void ctx.resume();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(1500, now);
    osc.frequency.exponentialRampToValueAtTime(620, now + 0.06);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.09, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  } catch {
    /* audio gagal dibuat: abaikan, klik tetap berfungsi */
  }
}
