"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/canUse3D";

/**
 * Teks muncul per kata dari balik "topeng" saat masuk layar.
 * Terlihat secara default; disembunyikan hanya di browser yang mendukung dan bila di bawah layar.
 */
export function SplitReveal({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [state, setState] = useState<"static" | "hidden" | "shown">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined" || prefersReducedMotion()) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setState("hidden");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setState("shown");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const words = text.split(" ");
  return (
    <span ref={ref} className={state === "static" ? undefined : `split ${state === "hidden" ? "split-hidden" : ""}`}>
      {words.map((w, i) => (
        <span key={i}>
          {i > 0 && " "}
          <span className="word-mask">
            <span className="word" style={{ "--w": i } as React.CSSProperties}>
              {w}
            </span>
          </span>
        </span>
      ))}
    </span>
  );
}
