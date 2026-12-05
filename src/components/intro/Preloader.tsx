"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { prefersReducedMotion } from "@/lib/canUse3D";
import { getGsap } from "@/lib/gsap";
import { approach, finishIntro, isPreloading, loadProgress } from "@/lib/intro";

const MIN_MS = 1300;
const MIN_MS_REDUCED = 300;
const MAX_MS = 5000;

/** Tugas yang ditunggu: font, foto utama, dan seluruh halaman selesai dimuat. */
function loadTasks(): Promise<unknown>[] {
  const fonts = document.fonts?.ready ?? Promise.resolve();
  const images = Array.from(document.querySelectorAll<HTMLImageElement>('img[fetchpriority="high"]')).map((img) =>
    img.complete ? Promise.resolve() : new Promise((r) => img.addEventListener("load", r, { once: true })),
  );
  const page =
    document.readyState === "complete"
      ? Promise.resolve()
      : new Promise((r) => window.addEventListener("load", r, { once: true }));
  return [fonts, page, ...images];
}

/**
 * Layar pembuka sebelum portofolio tampil. Hanya muncul pada kunjungan pertama di sesi ini
 * (lihat PRELOAD_SCRIPT). Tanpa JavaScript kelas `preloading` tidak pernah dipasang, jadi layar ini tidak tampil.
 */
export function Preloader() {
  const [gone, setGone] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isPreloading()) {
      setGone(true);
      return;
    }
    const reduced = prefersReducedMotion();
    const minMs = reduced ? MIN_MS_REDUCED : MIN_MS;
    const tasks = loadTasks();
    let done = 0;
    tasks.forEach((t) =>
      t.then(
        () => done++,
        () => done++,
      ),
    );

    const start = performance.now();
    let last = start;
    let shown = 0;
    let raf = 0;
    let finished = false;

    const exit = () => {
      if (finished) return;
      finished = true;
      const el = root.current;
      if (!el || reduced) {
        finishIntro();
        setGone(true);
        return;
      }
      const { gsap } = getGsap();
      const words = el.querySelectorAll("[data-pre-word]");
      // Animasi CSS masuk harus dilepas dulu, kalau tidak ia menimpa transform dari GSAP.
      gsap.set(words, { animation: "none" });
      gsap
        .timeline({ onComplete: () => setGone(true) })
        .to(words, { yPercent: -110, duration: 0.4, ease: "power3.in", stagger: 0.05 })
        .to(el.querySelectorAll("[data-pre-fade]"), { opacity: 0, duration: 0.3 }, "<")
        .to(el, { yPercent: -100, duration: 0.8, ease: "power4.inOut" }, "-=0.1")
        // Animasi hero mulai saat tirai baru setengah terangkat, supaya terasa menyambung.
        .call(finishIntro, [], "-=0.55");
    };

    const tick = (now: number) => {
      const target = loadProgress(done, tasks.length, now - start, minMs);
      const goal = now - start > MAX_MS ? 100 : target;
      shown = reduced ? goal : approach(shown, goal, now - last);
      last = now;
      const v = Math.floor(shown);
      if (count.current) count.current.textContent = String(v);
      if (bar.current) bar.current.style.transform = `scaleX(${shown / 100})`;
      if (shown >= 100) {
        setTimeout(exit, reduced ? 0 : 250);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (gone) return null;

  const words = profile.name.split(" ");
  return (
    <div ref={root} aria-hidden="true" className="preloader fixed inset-0 z-[100] flex-col justify-between bg-bg">
      <div data-pre-fade className="flex items-center justify-between px-5 pt-6 font-mono text-xs text-muted md:px-10">
        <span className="font-display text-base font-bold text-fg">
          FIKRI<span className="text-accent">.</span>
        </span>
        <span>{"// memuat portofolio"}</span>
      </div>

      <div className="px-5 md:px-10">
        <p className="font-display text-[clamp(2.6rem,10vw,8.5rem)] font-bold uppercase leading-[0.92]">
          {words.map((w, i) => (
            <span key={i} className="mr-[0.25em] inline-block overflow-hidden pb-[0.06em] align-bottom">
              <span
                data-pre-word
                data-gradient={i > 0 ? "" : undefined}
                className="pre-word inline-block"
                style={{ "--i": i } as React.CSSProperties}
              >
                {w}
              </span>
            </span>
          ))}
        </p>
        <p data-pre-fade className="pre-sub mt-4 font-mono text-sm text-muted">
          {"// fullstack software engineer"}
        </p>
      </div>

      <div className="px-5 pb-6 md:px-10">
        <div className="flex items-end justify-end">
          <span
            ref={count}
            data-pre-fade
            className="font-display text-[clamp(3.5rem,12vw,9rem)] font-bold leading-none tabular-nums"
          >
            0
          </span>
          <span data-pre-fade className="mb-2 ml-1 font-display text-[clamp(1.5rem,4vw,3rem)] font-bold text-accent">
            %
          </span>
        </div>
        <div className="mt-4 h-px w-full bg-line">
          <div ref={bar} className="h-full origin-left scale-x-0 bg-accent" />
        </div>
      </div>
    </div>
  );
}
