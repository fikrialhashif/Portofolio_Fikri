"use client";

import { useEffect, useRef } from "react";
import { scrollProgress } from "@/lib/motionMath";

/** Garis progres scroll tipis di bawah navbar. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const el = ref.current;
      if (el) {
        const p = scrollProgress(window.scrollY, document.documentElement.scrollHeight, window.innerHeight);
        el.style.transform = `scaleX(${p.toFixed(4)})`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div aria-hidden className="absolute inset-x-0 bottom-0 h-0.5">
      <div ref={ref} className="h-full origin-left bg-accent" style={{ transform: "scaleX(0)" }} />
    </div>
  );
}
