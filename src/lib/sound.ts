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

/**
 * Hentakan klik: noise sangat pendek dengan peluruhan eksponensial cepat, dibuang frekuensi
 * rendahnya (high-pass) dan desis tingginya (low-pass), lalu ditonjolkan di `peak` Hz. Inilah yang membuat bunyi terdengar "clicky".
 */
function clickBurst(c: AudioContext, dest: AudioNode, at: number, cut: number, peak: number, decay: number, gain: number) {
  const len = Math.max(1, Math.floor(c.sampleRate * decay * 6));
  const buf = c.createBuffer(1, len, c.sampleRate);
  const data = buf.getChannelData(0);
  const k = 1 / (c.sampleRate * decay);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i * k);
  const src = c.createBufferSource();
  src.buffer = buf;
  const hp = c.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = cut;
  hp.Q.value = 0.7;
  const pk = c.createBiquadFilter();
  pk.type = "peaking";
  pk.frequency.value = peak;
  pk.Q.value = 1.4;
  pk.gain.value = 12;
  // Buang desis di atas ~8 kHz supaya terdengar "klik", bukan "tss".
  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 7500;
  lp.Q.value = 0.7;
  const g = c.createGain();
  g.gain.value = gain;
  src.connect(hp).connect(pk).connect(lp).connect(g).connect(dest);
  src.start(at);
}

/** Dentingan logam sangat singkat (jaket klik switch), memberi warna nada pada klik. */
function ping(c: AudioContext, dest: AudioNode, at: number, freq: number, gain: number, dur: number) {
  const o = c.createOscillator();
  o.type = "sine";
  o.frequency.setValueAtTime(freq, at);
  o.frequency.exponentialRampToValueAtTime(freq * 0.85, at + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(gain, at);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  o.connect(g).connect(dest);
  o.start(at);
  o.stop(at + dur + 0.01);
}

/**
 * Bunyi switch keyboard mechanical bergaya blue switch, disintesis dengan Web Audio.
 * "down": klik tajam bernada tinggi (jaket klik) lalu "klak" kecil saat keycap menyentuh dasar;
 * "up": klik kedua yang lebih ringan saat dilepas. Tanpa compressor dan tanpa nada rendah besar,
 * supaya hentakannya tetap tajam (tidak teredam). Nada diacak sedikit agar alami.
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
    const j = 0.94 + Math.random() * 0.12;
    const out = c.createGain();
    out.gain.value = 0.9;
    out.connect(c.destination);

    if (phase === "down") {
      // 1. Klik jaket: hentakan tajam di ~4,5 kHz + denting 4,2 kHz.
      clickBurst(c, out, now, 2200, 4500 * j, 0.0012, 0.9);
      ping(c, out, now, 4200 * j, 0.22, 0.018);
      // 2. Klak: keycap menyentuh dasar ~9 ms kemudian, sedikit lebih rendah.
      clickBurst(c, out, now + 0.009, 1300, 2800 * j, 0.0018, 0.55);
      // 3. Sedikit badan agar tidak terdengar tipis.
      const body = c.createOscillator();
      body.type = "sine";
      body.frequency.setValueAtTime(220 * j, now + 0.009);
      body.frequency.exponentialRampToValueAtTime(120, now + 0.04);
      const bg = c.createGain();
      bg.gain.setValueAtTime(0.12, now + 0.009);
      bg.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
      body.connect(bg).connect(out);
      body.start(now + 0.009);
      body.stop(now + 0.06);
    } else {
      // Klik saat dilepas: jaket kembali ke atas.
      clickBurst(c, out, now, 2600, 5000 * j, 0.001, 0.6);
      ping(c, out, now, 3800 * j, 0.12, 0.012);
    }
  } catch {
    /* audio gagal dibuat: keycap tetap beranimasi tanpa suara */
  }
}
