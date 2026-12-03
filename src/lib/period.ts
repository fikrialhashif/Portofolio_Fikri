const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

/** Tanggal hari ini (yyyy-mm-dd) menurut zona Asia/Jakarta. */
function jakartaDay(today: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(today);
}

function parts(iso: string): { month: string; year: string } {
  const [year, month] = iso.split("-");
  return { month: MONTHS[Number(month) - 1], year };
}

export function isOngoing(end: string, today: Date): boolean {
  return jakartaDay(today) <= end;
}

export function formatPeriod(start: string, end: string, today: Date): string {
  const s = parts(start);
  if (isOngoing(end, today)) return `${s.month} ${s.year} – Sekarang`;
  const e = parts(end);
  if (s.year === e.year) return `${s.month} – ${e.month} ${e.year}`;
  return `${s.month} ${s.year} – ${e.month} ${e.year}`;
}
