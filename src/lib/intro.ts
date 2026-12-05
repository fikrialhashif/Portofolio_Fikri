/** Status preloader: kelas `preloading` dipasang skrip di <head> sebelum halaman tampil. */
export const PRELOAD_CLASS = "preloading";
export const INTRO_DONE_EVENT = "intro:done";
export const INTRO_SEEN_KEY = "intro-seen";

/** Skrip kecil di <head>: tampilkan preloader hanya pada kunjungan pertama di sesi ini. */
export const PRELOAD_SCRIPT = `try{if(!sessionStorage.getItem("${INTRO_SEEN_KEY}"))document.documentElement.classList.add("${PRELOAD_CLASS}")}catch(e){}`;

export function isPreloading(): boolean {
  return typeof document !== "undefined" && document.documentElement.classList.contains(PRELOAD_CLASS);
}

/** Jalankan `cb` setelah preloader selesai (langsung jika tidak ada preloader). Mengembalikan fungsi batal. */
export function afterIntro(cb: () => void): () => void {
  if (!isPreloading()) {
    cb();
    return () => {};
  }
  const on = () => cb();
  window.addEventListener(INTRO_DONE_EVENT, on, { once: true });
  return () => window.removeEventListener(INTRO_DONE_EVENT, on);
}

export function finishIntro() {
  try {
    sessionStorage.setItem(INTRO_SEEN_KEY, "1");
  } catch {}
  document.documentElement.classList.remove(PRELOAD_CLASS);
  window.dispatchEvent(new Event(INTRO_DONE_EVENT));
}

/** Angka yang tampil mengejar target secara halus, tidak pernah turun, dan berhenti di 100. */
export function approach(shown: number, target: number, dtMs: number): number {
  const next = shown + (target - shown) * (1 - Math.exp(-dtMs / 180));
  return Math.min(100, Math.max(shown, target - next < 0.5 ? target : next));
}

/** Progres gabungan: tugas yang selesai + waktu minimum, supaya angka tidak melompat ke 100. */
export function loadProgress(done: number, total: number, elapsedMs: number, minMs: number): number {
  const tasks = total === 0 ? 1 : done / total;
  const time = Math.min(1, elapsedMs / minMs);
  return Math.round(Math.min(tasks, time) * 100);
}
