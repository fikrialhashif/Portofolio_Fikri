"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { formatPeriod, isOngoing } from "@/lib/period";

const internship = profile.experiences[0];

function statusText(today: Date): string {
  if (isOngoing(internship.end, today)) return `Magang @ ${internship.company}`;
  const period = formatPeriod(internship.start, internship.end, today).replace(" – ", "–");
  return `Software Engineer Intern @ ${internship.company} (${period})`;
}

/** Baris status di Pembuka; berganti otomatis setelah magang selesai tanpa deploy ulang. */
export function InternStatus() {
  const [text, setText] = useState(() => statusText(new Date()));
  useEffect(() => setText(statusText(new Date())), []);
  return <span suppressHydrationWarning>{text}</span>;
}
