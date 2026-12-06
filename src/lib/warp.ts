/**
 * Bintang 3D untuk layar pembuka: tiap bintang bergerak mendekati penonton (z mengecil) dan
 * diproyeksikan dari titik hilang di tengah layar. Kecepatan tinggi = efek "warp" (garis cahaya).
 */
export type WarpStar = { x: number; y: number; z: number; pz: number; blue: boolean };

const NEAR = 0.02;

export function warpStarCount(w: number, h: number): number {
  return Math.max(80, Math.min(520, Math.floor((w * h) / 2600)));
}

export function makeWarpStars(n: number, rand: () => number = Math.random): WarpStar[] {
  return Array.from({ length: n }, () => {
    const z = NEAR + rand() * (1 - NEAR);
    return { x: rand() * 2 - 1, y: rand() * 2 - 1, z, pz: z, blue: rand() < 0.35 };
  });
}

/** Majukan bintang sejauh `dz`. Bintang yang lewat di depan kamera muncul lagi di kejauhan. */
export function stepWarpStar(s: WarpStar, dz: number, rand: () => number = Math.random) {
  s.pz = s.z;
  s.z -= dz;
  if (s.z <= NEAR) {
    s.x = rand() * 2 - 1;
    s.y = rand() * 2 - 1;
    s.z = 1;
    s.pz = 1;
  }
}

/** Posisi layar dari koordinat 3D, dengan titik hilang (cx, cy) dan skala sebesar sisi terpanjang. */
export function projectWarp(x: number, y: number, z: number, cx: number, cy: number, scale: number) {
  return { sx: cx + (x / z) * scale, sy: cy + (y / z) * scale };
}

/** Digit untuk penghitung odometer: [ratusan, puluhan, satuan] dari 0..100. */
export function odometerDigits(value: number): [number, number, number] {
  const v = Math.max(0, Math.min(100, Math.floor(value)));
  return [Math.floor(v / 100), Math.floor(v / 10) % 10, v % 10];
}
