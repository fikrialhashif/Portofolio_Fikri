"use client";

import { profile } from "@/data/profile";
import { formatPeriod, isOngoing } from "@/lib/period";
import { useToday } from "@/lib/useToday";

const internship = profile.experiences[0];

function statusText(today: Date): string {
  if (isOngoing(internship.end, today)) return `Magang @ ${internship.company}`;
  const period = formatPeriod(internship.start, internship.end, today).replace(" – ", "–");
  return `Software Engineer Intern @ ${internship.company} (${period})`;
}

/** Baris status di Pembuka; berganti otomatis setelah magang selesai tanpa deploy ulang. */
export function InternStatus() {
  return <span>{statusText(useToday())}</span>;
}
