"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/canUse3D";
import { afterIntro } from "@/lib/intro";
import { scrambleText } from "@/lib/motionMath";

const DURATION = 700;

/** Label mono yang "ter-decode" saat masuk layar. Pembaca layar mendapat teks asli lewat aria-label. */
export function Scramble({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(text);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined" || prefersReducedMotion()) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = (now - start) / DURATION;
          setShown(p >= 1 ? text : scrambleText(text, p));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const cancelIntro = afterIntro(() => io.observe(el));
    return () => {
      cancelIntro();
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [text]);

  return (
    <span ref={ref} aria-label={text} className="whitespace-pre">
      <span aria-hidden>{shown}</span>
    </span>
  );
}
