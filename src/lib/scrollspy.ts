/**
 * Bagian yang sedang dibaca: bagian terakhir yang bagian atasnya sudah melewati garis baca
 * (35% tinggi layar). Di dasar halaman, bagian terakhir dianggap aktif.
 */
export function activeSection(
  tops: { id: string; top: number }[],
  viewportH: number,
  atBottom: boolean,
): string | null {
  if (!tops.length) return null;
  if (atBottom) return tops[tops.length - 1].id;
  const line = viewportH * 0.35;
  let current: string | null = null;
  for (const t of tops) if (t.top <= line) current = t.id;
  return current ?? tops[0].id;
}
