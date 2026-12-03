"use client";

import { useEffect, useRef } from "react";
import { canAnimate, getGsap, MOTION_OK } from "@/lib/gsap";

/** Paragraf yang muncul per baris dari balik topeng (GSAP SplitText) saat masuk layar. */
export function LineReveal({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !canAnimate()) return;
    const { gsap, SplitText } = getGsap();
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      // Sudah terlihat saat dimuat: jangan disembunyikan (hindari kedipan).
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      const split = SplitText.create(el, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 100,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.09,
            scrollTrigger: { trigger: el, start: "top 82%", once: true },
          }),
      });
      return () => split.revert();
    });
    return () => mm.revert();
  }, [text]);

  return (
    <p ref={ref} className={className}>
      {text}
    </p>
  );
}
