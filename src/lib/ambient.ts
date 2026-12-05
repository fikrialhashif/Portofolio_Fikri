/**
 * Musik latar ambient yang disintesis langsung di browser (Web Audio), jadi tidak butuh berkas
 * audio dan tidak ada masalah hak cipta. Akor lembut berganti pelan setiap beberapa detik.
 * Hanya berbunyi setelah pengguna menekan tombol suara (kebijakan autoplay browser).
 */

/** Akor (frekuensi Hz) yang dimainkan bergantian: Cmaj7, Am9, Fmaj7, G6 dalam register rendah-tengah. */
export const CHORDS: number[][] = [
  [130.81, 196.0, 246.94, 329.63],
  [110.0, 164.81, 246.94, 261.63],
  [87.31, 174.61, 220.0, 329.63],
  [98.0, 146.83, 246.94, 329.63],
];
export const CHORD_SECONDS = 6;
const VOLUME = 0.06;

type Ctx = AudioContext;
let ctx: Ctx | null = null;
let master: GainNode | null = null;
let voices: OscillatorNode[] = [];
let timer: ReturnType<typeof setInterval> | null = null;

export function audioSupported() {
  return typeof window !== "undefined" && ("AudioContext" in window || "webkitAudioContext" in window);
}

function setup(): Ctx | null {
  if (ctx) return ctx;
  if (!audioSupported()) return null;
  const C = (window.AudioContext ??
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext) as typeof AudioContext;
  ctx = new C();
  master = ctx.createGain();
  master.gain.value = 0;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 900;
  master.connect(filter).connect(ctx.destination);
  voices = CHORDS[0].map((f, i) => {
    const o = ctx!.createOscillator();
    o.type = i % 2 ? "triangle" : "sine";
    o.frequency.value = f;
    o.detune.value = (i - 1.5) * 4;
    const g = ctx!.createGain();
    g.gain.value = i === 0 ? 0.5 : 0.3;
    o.connect(g).connect(master!);
    o.start();
    return o;
  });
  return ctx;
}

function nextChord(step: number) {
  if (!ctx) return;
  const chord = CHORDS[step % CHORDS.length];
  voices.forEach((o, i) => o.frequency.setTargetAtTime(chord[i], ctx!.currentTime, 1.2));
}

export function startAmbient() {
  const c = setup();
  if (!c || !master) return false;
  void c.resume();
  master.gain.cancelScheduledValues(c.currentTime);
  master.gain.setTargetAtTime(VOLUME, c.currentTime, 0.8);
  let step = 0;
  if (timer) clearInterval(timer);
  timer = setInterval(() => nextChord(++step), CHORD_SECONDS * 1000);
  return true;
}

export function stopAmbient() {
  if (timer) clearInterval(timer);
  timer = null;
  if (!ctx || !master) return;
  const c = ctx;
  master.gain.cancelScheduledValues(c.currentTime);
  master.gain.setTargetAtTime(0, c.currentTime, 0.3);
  setTimeout(() => {
    if (!timer) void c.suspend();
  }, 1500);
}
