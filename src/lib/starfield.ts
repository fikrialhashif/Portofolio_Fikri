export type Star = {
  x: number;
  y: number;
  r: number;
  alpha: number;
  speed: number;
  phase: number;
  depth: number;
  blue: boolean;
};
export type ShootingStar = {
  x: number;
  y: number;
  dx: number;
  dy: number;
  length: number;
  start: number;
  duration: number;
};

/** Kepadatan bintang: satu per ~5.000 px², dibatasi supaya ringan di layar besar. */
export function starCount(w: number, h: number): number {
  return Math.min(320, Math.floor((w * h) / 5000));
}

export function makeStars(w: number, h: number, rand: () => number = Math.random): Star[] {
  return Array.from({ length: starCount(w, h) }, () => {
    const near = rand() < 0.15;
    return {
      x: rand() * w,
      y: rand() * h,
      r: near ? 0.9 + rand() * 0.7 : 0.3 + rand() * 0.6,
      alpha: near ? 0.7 + rand() * 0.3 : 0.25 + rand() * 0.45,
      speed: 0.0008 + rand() * 0.0022,
      phase: rand() * Math.PI * 2,
      depth: near ? 0.08 : 0.03,
      blue: rand() < 0.3,
    };
  });
}

/** Bintang jatuh: mulai di bagian atas-kanan layar dan meluncur miring ke kiri bawah. */
export function makeShootingStar(w: number, h: number, now: number, rand: () => number = Math.random): ShootingStar {
  const dist = 260 + rand() * 260;
  const angle = (Math.PI / 180) * (140 + rand() * 20);
  return {
    x: w * (0.35 + rand() * 0.65),
    y: h * rand() * 0.45,
    dx: Math.cos(angle) * dist,
    dy: Math.sin(angle) * dist,
    length: 90 + rand() * 120,
    start: now,
    duration: 900 + rand() * 700,
  };
}
