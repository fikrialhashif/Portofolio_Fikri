"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/canUse3D";
import { marqueeRate } from "@/lib/motionMath";

/** Pita berjalan dekoratif. Kecepatan dan arah mengikuti scroll. */
export function Marquee({ items }: { items: string[] }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el || prefersReducedMotion() || !el.getAnimations) return;
    let lastY = window.scrollY;
    let velocity = 0;
    let raf = 0;
    const tick = () => {
      const y = window.scrollY;
      velocity = velocity * 0.85 + (y - lastY) * 0.15;
      lastY = y;
      const rate = marqueeRate(velocity);
      for (const a of el.getAnimations()) a.playbackRate = rate;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const row = (key: string) => (
    <div key={key} className="flex shrink-0 items-center">
      {items.map((it) => (
        <span key={it} className="flex items-center">
          <span className="px-6 font-display text-3xl font-bold uppercase tracking-tight md:px-10 md:text-5xl">
            {it}
          </span>
          <span className="text-accent md:text-2xl">✦</span>
        </span>
      ))}
    </div>
  );

  return (
    <div aria-hidden="true" className="intro-late overflow-hidden border-y border-line bg-surface/40 py-5 md:py-7">
      <div ref={track} className="marquee flex w-max">
        {row("a")}
        {row("b")}
      </div>
    </div>
  );
}
