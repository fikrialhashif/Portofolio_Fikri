"use client";

import { formatPeriod } from "@/lib/period";
import { useToday } from "@/lib/useToday";

/** Teks awal dihitung dari tanggal build; di browser diperbarui dengan tanggal hari ini. */
export function Period({ start, end }: { start: string; end: string }) {
  return <span>{formatPeriod(start, end, useToday())}</span>;
}
