"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { MOTION_OK, canAnimate, getGsap } from "@/lib/gsap";

/**
 * Efek magnet: isi bergeser mengikuti kursor saat didekati, lalu memantul kembali saat ditinggal.
 * Hanya untuk mouse dan tanpa reduced motion. `strength` = seberapa jauh ikut kursor (0–1).
 */
export function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !canAnimate()) return;
    if (!window.matchMedia(`${MOTION_OK} and (pointer: fine)`).matches) return;
    const { gsap } = getGsap();
    const x = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - (r.left + r.width / 2)) * strength);
      y((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.35)" });
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [strength]);

  return (
    <span ref={ref} className="inline-block p-3 -m-3">
      {children}
    </span>
  );
}
