/**
 * Tanggal saat situs di-build. Nilainya ditanam ke bundle server dan browser
 * (lihat next.config.ts), jadi render awal di browser sama persis dengan HTML
 * statis; tanggal hari ini baru dipakai setelah halaman aktif (useEffect).
 */
export function buildDate(): Date {
  const v = process.env.NEXT_PUBLIC_BUILD_TIME;
  return v ? new Date(v) : new Date();
}
