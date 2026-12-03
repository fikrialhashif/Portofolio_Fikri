"use client";

import { useEffect, useState } from "react";
import { buildDate } from "./buildDate";

/** Tanggal build saat render pertama (cocok dengan HTML statis), lalu tanggal hari ini. */
export function useToday(): Date {
  const [today, setToday] = useState<Date>(buildDate);
  useEffect(() => setToday(new Date()), []);
  return today;
}
