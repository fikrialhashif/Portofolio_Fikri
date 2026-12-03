"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { canAnimate, getGsap, MOTION_OK } from "@/lib/gsap";

/**
 * Daftar dengan garis linimasa di kiri. Garis oranye "tergambar" mengikuti scroll dan
 * titik (elemen ber-atribut data-timeline-dot) menyala saat dicapai.
 * Tanpa animasi: garis dan titik tampil penuh.
 */
export function Timeline({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !canAnimate()) return;
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const fill = el.querySelector("[data-timeline-fill]");
      gsap.fromTo(
        fill,
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 55%", scrub: 0.6 } },
      );
      el.querySelectorAll("[data-timeline-dot]").forEach((dot) => {
        gsap.fromTo(
          dot,
          { backgroundColor: "#0e0e10", scale: 0.6 },
          {
            backgroundColor: "#ff7a1a",
            scale: 1,
            duration: 0.35,
            ease: "back.out(3)",
            scrollTrigger: { trigger: dot, start: "top 62%", toggleActions: "play none none reverse" },
          },
        );
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <ol ref={ref} className={`relative ${className}`.trim()}>
      <span aria-hidden className="absolute bottom-2 left-0 top-2 w-px bg-line" />
      <span aria-hidden data-timeline-fill className="absolute bottom-2 left-0 top-2 w-px origin-top bg-accent" />
      {children}
    </ol>
  );
}
