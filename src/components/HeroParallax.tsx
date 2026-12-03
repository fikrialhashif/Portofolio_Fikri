"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/canUse3D";
import { heroParallax } from "@/lib/motionMath";

export const BADGE_NUDGE_EVENT = "badge-nudge";

/**
 * Nama di Pembuka mengecil dan memudar saat di-scroll. Kecepatan scroll juga dikirim
 * sebagai event agar badge 3D ikut bergoyang.
 */
export function HeroParallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const section = el.closest("section");
    let lastY = window.scrollY;
    let raf = 0;
    const tick = () => {
      const y = window.scrollY;
      const h = section?.offsetHeight ?? window.innerHeight;
      const { y: ty, scale, opacity } = heroParallax(y, h);
      if (y < h * 1.2) {
        el.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
      }
      const v = y - lastY;
      if (Math.abs(v) > 0.5 && y < h * 1.5) window.dispatchEvent(new CustomEvent(BADGE_NUDGE_EVENT, { detail: v }));
      lastY = y;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div ref={ref} className="origin-left will-change-transform">
      {children}
    </div>
  );
}
