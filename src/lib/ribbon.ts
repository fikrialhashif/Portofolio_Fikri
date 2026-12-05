/**
 * Geometri pita (tali lanyard) dari titik-titik di sepanjang tali: tiap titik menjadi dua verteks
 * (kiri dan kanan), lebarnya tegak lurus arah tali di bidang layar. Koordinat v naik sesuai panjang
 * tali sehingga tekstur tulisan berulang tanpa melar.
 */
export type P3 = { x: number; y: number; z: number };

export function ribbonVertices(points: P3[], width: number, tileLength: number) {
  const n = points.length;
  const positions = new Float32Array(n * 2 * 3);
  const uvs = new Float32Array(n * 2 * 2);
  let s = 0;
  for (let i = 0; i < n; i++) {
    const a = points[Math.max(0, i - 1)];
    const b = points[Math.min(n - 1, i + 1)];
    let tx = b.x - a.x;
    let ty = b.y - a.y;
    const len = Math.hypot(tx, ty) || 1;
    tx /= len;
    ty /= len;
    // Tegak lurus arah tali, di bidang xy (menghadap kamera).
    const sx = -ty * (width / 2);
    const sy = tx * (width / 2);
    if (i > 0) {
      const p = points[i - 1];
      s += Math.hypot(points[i].x - p.x, points[i].y - p.y, points[i].z - p.z);
    }
    const p = points[i];
    positions.set([p.x + sx, p.y + sy, p.z, p.x - sx, p.y - sy, p.z], i * 6);
    const v = -s / tileLength;
    // u=1 di sisi +lebar supaya tulisan tidak terbalik seperti cermin saat dilihat dari depan.
    uvs.set([1, v, 0, v], i * 4);
  }
  return { positions, uvs };
}

/** Indeks segitiga untuk pita dengan `n` titik (dua segitiga per ruas). */
export function ribbonIndices(n: number): number[] {
  const idx: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    const a = i * 2;
    idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  return idx;
}
