"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { canAnimate, getGsap, MOTION_OK } from "@/lib/gsap";

const STEP = 140; // panjang scroll (px) per fitur saat dipin

/**
 * Desktop: kartu proyek unggulan menempel, fitur (elemen data-feature) muncul satu per satu
 * mengikuti scroll. HP: fitur muncul berurutan biasa saat masuk layar, tanpa pin.
 */
export function PinFeatures({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !canAnimate()) return;
    const { gsap } = getGsap();
    const items = el.querySelectorAll("[data-feature]");
    const mm = gsap.matchMedia();
    mm.add(`${MOTION_OK} and (min-width: 1024px) and (min-height: 700px)`, () => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: el,
            start: "top 96px",
            end: `+=${items.length * STEP}`,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
          },
        })
        .from(items, { opacity: 0.12, x: -18, stagger: 1, duration: 1, ease: "none" });
    });
    mm.add(`${MOTION_OK} and (max-width: 1023px), ${MOTION_OK} and (max-height: 699px)`, () => {
      gsap.from(items, {
        opacity: 0,
        y: 14,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.08,
        scrollTrigger: { trigger: el, start: "top 80%", once: true },
      });
    });
    return () => mm.revert();
  }, []);

  return <div ref={ref}>{children}</div>;
}
