"use client";

import { useEffect, useState } from "react";
import { formatPeriod } from "@/lib/period";

/** Teks awal dihitung saat build; di browser diperbarui dengan tanggal hari ini. */
export function Period({ start, end }: { start: string; end: string }) {
  const [text, setText] = useState(() => formatPeriod(start, end, new Date()));
  useEffect(() => setText(formatPeriod(start, end, new Date())), [start, end]);
  return <span suppressHydrationWarning>{text}</span>;
}
