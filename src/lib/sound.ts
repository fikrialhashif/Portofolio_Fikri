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

/** AudioContext bersama. Null bila browser tak mendukung atau suara belum boleh diputar. */
function audio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const C =
    window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!C) return null;
  try {
    ctx ??= new C();
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

/** Browser baru mengizinkan suara setelah pengunjung berinteraksi (klik, ketuk, atau tombol keyboard). */
export function audioAllowed() {
  if (typeof navigator === "undefined") return false;
  const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
  return ua ? ua.hasBeenActive : true;
}

/**
 * Efek suara transisi masuk dari layar pembuka (~1,6 detik), mengikuti animasinya:
 * desis yang naik saat bintang melesat, lalu dentuman lembut dan denting saat lingkaran membuka halaman.
 * Disintesis dengan Web Audio (tanpa berkas). Diam bila suara dimatikan atau browser belum mengizinkan.
 */
export function playWarp() {
  if (!isSoundOn() || !audioAllowed()) return;
  const c = audio();
  if (!c) return;
  try {
    const now = c.currentTime + 0.02;
    const out = c.createGain();
    out.gain.value = 0.9;
    out.connect(c.destination);

    // 1. Desis angin yang makin tinggi (noise lewat filter band-pass yang menyapu ke atas).
    const len = Math.floor(c.sampleRate * 1.6);
    const buf = c.createBuffer(1, len, c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const noise = c.createBufferSource();
    noise.buffer = buf;
    const band = c.createBiquadFilter();
    band.type = "bandpass";
    band.Q.value = 1.2;
    band.frequency.setValueAtTime(260, now);
    band.frequency.exponentialRampToValueAtTime(4200, now + 0.9);
    band.frequency.exponentialRampToValueAtTime(900, now + 1.5);
    const ng = c.createGain();
    ng.gain.setValueAtTime(0.0001, now);
    ng.gain.exponentialRampToValueAtTime(0.22, now + 0.8);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);
    noise.connect(band).connect(ng).connect(out);
    noise.start(now);
    noise.stop(now + 1.6);

    // 2. Nada naik pelan yang menemani percepatan bintang.
    const rise = c.createOscillator();
    rise.type = "sine";
    rise.frequency.setValueAtTime(110, now);
    rise.frequency.exponentialRampToValueAtTime(880, now + 0.9);
    const rg = c.createGain();
    rg.gain.setValueAtTime(0.0001, now);
    rg.gain.exponentialRampToValueAtTime(0.05, now + 0.7);
    rg.gain.exponentialRampToValueAtTime(0.0001, now + 1.0);
    rise.connect(rg).connect(out);
    rise.start(now);
    rise.stop(now + 1.05);

    // 3. Dentuman lembut saat lingkaran mulai membuka halaman.
    const hit = now + 0.9;
    const boom = c.createOscillator();
    boom.type = "sine";
    boom.frequency.setValueAtTime(120, hit);
    boom.frequency.exponentialRampToValueAtTime(42, hit + 0.6);
    const bg = c.createGain();
    bg.gain.setValueAtTime(0.0001, hit);
    bg.gain.exponentialRampToValueAtTime(0.32, hit + 0.02);
    bg.gain.exponentialRampToValueAtTime(0.0001, hit + 0.8);
    boom.connect(bg).connect(out);
    boom.start(hit);
    boom.stop(hit + 0.85);

    // 4. Denting tinggi yang memudar, seperti cahaya cincin yang melebar.
    [1318.5, 1975.5].forEach((f, i) => {
      const o = c.createOscillator();
      o.type = "triangle";
      o.frequency.value = f;
      const g = c.createGain();
      const t = hit + 0.04 + i * 0.07;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.045, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
      o.connect(g).connect(out);
      o.start(t);
      o.stop(t + 0.75);
    });
  } catch {
    /* audio gagal dibuat: transisi tetap berjalan tanpa suara */
  }
}

/** Bunyi "tik" pendek dan lembut. Tidak berbunyi bila suara dimatikan atau browser tak mendukung. */
export function playClick() {
  if (!isSoundOn()) return;
  const t = performance.now();
  if (t - lastClick < 40) return;
  lastClick = t;
  const c = audio();
  if (!c) return;
  try {
    ctx = c;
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

let lastKey = 0;

/** Semburan noise pendek yang disaring band-pass: bahan dasar bunyi "klik". */
function clickBurst(c: AudioContext, dest: AudioNode, at: number, freq: number, q: number, dur: number, peak: number) {
  const len = Math.max(1, Math.floor(c.sampleRate * dur));
  const buf = c.createBuffer(1, len, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
  const src = c.createBufferSource();
  src.buffer = buf;
  const bp = c.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = freq;
  bp.Q.value = q;
  const g = c.createGain();
  g.gain.value = peak;
  src.connect(bp).connect(g).connect(dest);
  src.start(at);
}

/** Dentingan logam sangat singkat (pegas/jaket klik switch). */
function ping(c: AudioContext, dest: AudioNode, at: number, freq: number, peak: number, dur: number) {
  const o = c.createOscillator();
  o.type = "square";
  o.frequency.setValueAtTime(freq, at);
  o.frequency.exponentialRampToValueAtTime(freq * 0.7, at + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(peak, at + 0.001);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  o.connect(g).connect(dest);
  o.start(at);
  o.stop(at + dur + 0.01);
}

/**
 * Bunyi switch keyboard mechanical bergaya blue switch, disintesis dengan Web Audio.
 * "down": "klik-klak" tajam (jaket klik lalu keycap menghantam dasar) + sedikit "thock";
 * "up": klik kedua yang lebih ringan saat dilepas. Nada diacak sedikit agar alami.
 * Melewati compressor supaya keras tanpa pecah. Diam bila suara dimatikan.
 */
export function playKey(phase: "down" | "up" = "down") {
  if (!isSoundOn() || !audioAllowed()) return;
  const t = performance.now();
  if (phase === "down") {
    if (t - lastKey < 25) return;
    lastKey = t;
  }
  const c = audio();
  if (!c) return;
  try {
    const now = c.currentTime + 0.005;
    const j = 0.92 + Math.random() * 0.16;
    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.ratio.value = 6;
    comp.attack.value = 0.001;
    comp.release.value = 0.05;
    const out = c.createGain();
    out.gain.value = 1.6;
    comp.connect(out).connect(c.destination);

    if (phase === "down") {
      // 1. Klik jaket: tajam dan tinggi.
      clickBurst(c, comp, now, 5200 * j, 1.8, 0.012, 1.4);
      ping(c, comp, now, 3600 * j, 0.12, 0.012);
      // 2. Klak: keycap menyentuh dasar ~10 ms kemudian.
      clickBurst(c, comp, now + 0.011, 2600 * j, 1.2, 0.02, 1.0);
      // 3. Thock pendek dari rumah keyboard.
      const body = c.createOscillator();
      body.type = "triangle";
      body.frequency.setValueAtTime(320 * j, now + 0.011);
      body.frequency.exponentialRampToValueAtTime(110 * j, now + 0.06);
      const bg = c.createGain();
      bg.gain.setValueAtTime(0.0001, now + 0.011);
      bg.gain.exponentialRampToValueAtTime(0.35, now + 0.014);
      bg.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
      body.connect(bg).connect(comp);
      body.start(now + 0.011);
      body.stop(now + 0.09);
    } else {
      // Klik saat dilepas: jaket kembali ke atas.
      clickBurst(c, comp, now, 4600 * j, 1.6, 0.01, 0.9);
      ping(c, comp, now, 3200 * j, 0.06, 0.008);
    }
  } catch {
    /* audio gagal dibuat: keycap tetap beranimasi tanpa suara */
  }
}
