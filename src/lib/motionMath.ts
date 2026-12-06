const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

export const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>_#*+=";
const KEEP = new Set([" ", "/", "·", ".", "&"]);

/**
 * Efek "decode": karakter di kiri sudah terbaca sesuai progress (0..1),
 * sisanya diacak. Spasi dan tanda baca tertentu tidak pernah diacak.
 */
export function scrambleText(target: string, progress: number, rng: () => number = Math.random): string {
  const revealed = Math.floor(clamp(progress, 0, 1) * target.length);
  let out = "";
  for (let i = 0; i < target.length; i++) {
    const ch = target[i];
    out += i < revealed || KEEP.has(ch) ? ch : GLYPHS[Math.floor(rng() * GLYPHS.length) % GLYPHS.length];
  }
  return out;
}

/** Progres scroll halaman 0..1. */
export function scrollProgress(scrollY: number, docHeight: number, viewport: number): number {
  const max = docHeight - viewport;
  return max <= 0 ? 0 : clamp(scrollY / max, 0, 1);
}

/** Transform nama di Pembuka saat bagian itu di-scroll keluar layar. */
export function heroParallax(scrollY: number, heroHeight: number): { y: number; scale: number; opacity: number } {
  const p = heroHeight > 0 ? clamp(scrollY / heroHeight, 0, 1) : 0;
  return { y: p * 120, scale: 1 - p * 0.18, opacity: Math.max(0.2, 1 - p * 0.8) };
}

/** Laju marquee dari kecepatan scroll (piksel per frame). Negatif = berbalik arah. */
export function marqueeRate(scrollVelocity: number): number {
  const sign = scrollVelocity < 0 ? -1 : 1;
  return sign * Math.min(5, 1 + Math.abs(scrollVelocity) * 0.15);
}
