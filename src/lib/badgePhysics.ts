/**
 * Fisika ringan untuk badge bertali: rantai titik Verlet dengan batasan jarak.
 * points[0] = titik gantung (tetap), lalu titik-titik tali, lalu dua titik kartu:
 * atas (klip) dan bawah. Kartu dianggap batang kaku sepanjang cardLength.
 * Putaran kartu (twist, radian) didorong oleh gerak menyamping dan ditarik pegas ke 0.
 */
export type Vec = { x: number; y: number; z: number };

export type BadgeState = {
  anchor: Vec;
  points: Vec[];
  prev: Vec[];
  lengths: number[];
  pinned: { index: number; target: Vec } | null;
  twist: number;
  twistVel: number;
};

const GRAVITY = 24;
const DAMPING = 0.985;
const ITERATIONS = 14;
const FIXED_DT = 1 / 120;
const MAX_FRAME = 1 / 15;
const TWIST_PUSH = 1.6;
const TWIST_SPRING = 9;
const TWIST_DAMPING = 2.2;

const copy = (v: Vec): Vec => ({ x: v.x, y: v.y, z: v.z });
export const dist = (a: Vec, b: Vec) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);

export function createBadge(opts: {
  anchor: Vec;
  ropeSegments: number;
  segmentLength: number;
  cardLength: number;
}): BadgeState {
  const lengths = [...Array(opts.ropeSegments).fill(opts.segmentLength), opts.cardLength];
  const points: Vec[] = [copy(opts.anchor)];
  let y = opts.anchor.y;
  for (const len of lengths) {
    y -= len;
    points.push({ x: opts.anchor.x, y, z: opts.anchor.z });
  }
  return {
    anchor: copy(opts.anchor),
    points,
    prev: points.map(copy),
    lengths,
    pinned: null,
    twist: 0,
    twistVel: 0,
  };
}

export function pinPoint(s: BadgeState, index: number, target: Vec) {
  s.pinned = { index, target: copy(target) };
}

export function releasePin(s: BadgeState) {
  s.pinned = null;
}

function substep(s: BadgeState, dt: number) {
  const { points, prev } = s;
  const last = points.length - 1;
  const lateralBefore = points[last].x - prev[last].x;

  for (let i = 1; i < points.length; i++) {
    const p = points[i];
    const vx = (p.x - prev[i].x) * DAMPING;
    const vy = (p.y - prev[i].y) * DAMPING;
    const vz = (p.z - prev[i].z) * DAMPING;
    prev[i] = copy(p);
    p.x += vx;
    p.y += vy - GRAVITY * dt * dt;
    p.z += vz;
  }

  for (let k = 0; k < ITERATIONS; k++) {
    points[0] = copy(s.anchor);
    if (s.pinned) points[s.pinned.index] = copy(s.pinned.target);
    for (let i = 0; i < s.lengths.length; i++) {
      const a = points[i];
      const b = points[i + 1];
      const d = dist(a, b) || 1e-9;
      const diff = (d - s.lengths[i]) / d;
      const aFixed = i === 0 || s.pinned?.index === i;
      const bFixed = s.pinned?.index === i + 1;
      if (aFixed && bFixed) continue;
      const wa = aFixed ? 0 : bFixed ? 1 : 0.5;
      const wb = 1 - wa;
      const dx = (b.x - a.x) * diff;
      const dy = (b.y - a.y) * diff;
      const dz = (b.z - a.z) * diff;
      a.x += dx * wa;
      a.y += dy * wa;
      a.z += dz * wa;
      b.x -= dx * wb;
      b.y -= dy * wb;
      b.z -= dz * wb;
    }
  }
  points[0] = copy(s.anchor);
  if (s.pinned) points[s.pinned.index] = copy(s.pinned.target);

  // Putaran kartu: gerak menyamping memberi dorongan, pegas menarik kembali.
  const lateral = (points[last].x - prev[last].x + lateralBefore) / (2 * dt);
  s.twistVel += (lateral * TWIST_PUSH - s.twist * TWIST_SPRING - s.twistVel * TWIST_DAMPING) * dt;
  s.twist += s.twistVel * dt;
}

/** Maju satu frame. dt dibatasi agar tidak meledak saat tab kembali aktif. */
export function stepBadge(s: BadgeState, frameDt: number) {
  let remaining = Math.min(Math.max(frameDt, 0), MAX_FRAME);
  while (remaining > 1e-6) {
    const dt = Math.min(FIXED_DT, remaining);
    substep(s, dt);
    remaining -= dt;
  }
}

/** Dorongan kecil ke samping (mis. dari kecepatan scroll). vx dalam unit per substep. */
export function nudgeBadge(s: BadgeState, vx: number) {
  const last = s.points.length - 1;
  s.prev[last].x -= vx;
  s.prev[last - 1].x -= vx * 0.5;
}

/**
 * Putar seluruh rantai mengelilingi titik gantung sebesar `angle` radian (sumbu z),
 * dalam keadaan diam. Panjang tali tetap; kartu lalu jatuh dan berayun ke posisi diam.
 */
export function raiseBadge(s: BadgeState, angle: number) {
  const { x: ax, y: ay } = s.anchor;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  for (let i = 1; i < s.points.length; i++) {
    const dx = s.points[i].x - ax;
    const dy = s.points[i].y - ay;
    s.points[i] = { x: ax + dx * cos - dy * sin, y: ay + dx * sin + dy * cos, z: s.points[i].z };
    s.prev[i] = { ...s.points[i] };
  }
}
