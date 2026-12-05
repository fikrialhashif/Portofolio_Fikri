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
  /** Mulai/jeda; dipakai untuk memulai playlist dari awal bila belum pernah diputar. */
  toggle: () => void;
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

/** Status pemutar untuk tombol musik melayang: ada pemutar siap, dan apakah sedang berputar. */
export type Playback = { ready: boolean; playing: boolean };
let playback: Playback = { ready: false, playing: false };
const playbackListeners = new Set<() => void>();
function setPlayback(next: Partial<Playback>) {
  const merged = { ...playback, ...next };
  if (merged.ready === playback.ready && merged.playing === playback.playing) return;
  playback = merged;
  playbackListeners.forEach((fn) => fn());
}
export const getPlayback = () => playback;
export const SERVER_PLAYBACK: Playback = { ready: false, playing: false };
export function subscribePlayback(fn: () => void) {
  playbackListeners.add(fn);
  return () => {
    playbackListeners.delete(fn);
  };
}

export function registerPlayer(p: Player) {
  players.add(p);
  setPlayback({ ready: true });
  return () => {
    players.delete(p);
    pausedByMute.delete(p);
    setPlayback({ ready: players.size > 0, playing: [...players].some((x) => x.isPlaying()) });
  };
}

/**
 * Tombol putar/jeda playlist. Bila suara sedang dimatikan, menekan putar juga menyalakan suara
 * (dan melanjutkan lagu yang tadi dijeda oleh saklar, tanpa memulai ulang). Mengembalikan false bila belum ada pemutar.
 */
export function togglePlaylist() {
  const p = players.values().next().value as Player | undefined;
  if (!p) return false;
  if (p.isPlaying()) {
    p.pause();
    return true;
  }
  if (!isSoundOn()) {
    const wasMuted = pausedByMute.has(p);
    setSoundOn(true);
    if (wasMuted) return true;
  }
  p.toggle();
  return true;
}

/**
 * Dipanggil pemutar saat statusnya berubah. Bila pengguna sendiri menekan play di pemutar
 * ketika suara mati, saklar ikut menyala agar tombol di navbar sesuai kenyataan.
 */
export function reportPlaying(p: Player, playing: boolean, now = Date.now()) {
  load();
  setPlayback({ playing: [...players].some((x) => (x === p ? playing : x.isPlaying())) });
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
  playback = { ready: false, playing: false };
  playbackListeners.clear();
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
