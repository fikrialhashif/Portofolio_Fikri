"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { MOTION_OK, canAnimate, getGsap } from "@/lib/gsap";
import { isSoundOn, playClick, setSoundOn, subscribeSound } from "@/lib/sound";

const getServer = () => true;

/**
 * Tombol suara bulat di navbar. Satu saklar untuk semua suara situs:
 * bunyi klik saat layar diketuk dan pemutar playlist Spotify (dijeda/dilanjutkan).
 */
export function SoundToggle() {
  const on = useSyncExternalStore(subscribeSound, isSoundOn, getServer);
  const btn = useRef<HTMLButtonElement>(null);
  const waves = useRef<SVGGElement>(null);
  const cross = useRef<SVGGElement>(null);
  const first = useRef(true);

  // Bunyi klik untuk setiap ketukan/klik di halaman (tombol utama saja).
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      // Keycap di Tech Stack punya bunyi sendiri.
      if (e.button === 0 && !(e.target as Element | null)?.closest?.("[data-keycap]")) playClick();
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as Element | null)?.closest?.("[data-keycap]")) return;
      if ((e.key === "Enter" || e.key === " ") && !e.repeat) playClick();
    };
    document.addEventListener("pointerdown", onDown, { capture: true, passive: true });
    document.addEventListener("keydown", onKey, { capture: true });
    return () => {
      document.removeEventListener("pointerdown", onDown, { capture: true });
      document.removeEventListener("keydown", onKey, { capture: true });
    };
  }, []);

  // Ikon: gelombang suara muncul bergantian saat menyala, tanda silang saat mati (GSAP).
  useEffect(() => {
    const w = waves.current?.children;
    const x = cross.current;
    if (!w || !x) return;
    const instant = first.current || !canAnimate() || !window.matchMedia(MOTION_OK).matches;
    first.current = false;
    if (!canAnimate()) return;
    const { gsap } = getGsap();
    const d = instant ? 0 : 1;
    const tl = gsap.timeline();
    if (on) {
      tl.to(x, { autoAlpha: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.2 * d })
        .fromTo(
          w,
          { autoAlpha: 0, x: -3 },
          { autoAlpha: 1, x: 0, duration: 0.35 * d, stagger: 0.08 * d, ease: "power2.out" },
          "<0.05",
        );
      if (!instant) gsap.fromTo(btn.current, { scale: 0.86 }, { scale: 1, duration: 0.5, ease: "back.out(3)" });
    } else {
      tl.to(w, { autoAlpha: 0, x: -3, duration: 0.2 * d, stagger: -0.05 * d }).fromTo(
        x,
        { autoAlpha: 0, scale: 0.4, transformOrigin: "50% 50%" },
        { autoAlpha: 1, scale: 1, duration: 0.3 * d, ease: "back.out(2.5)" },
        "<0.1",
      );
      if (!instant) gsap.fromTo(btn.current, { scale: 0.9 }, { scale: 1, duration: 0.4, ease: "power3.out" });
    }
    return () => {
      tl.kill();
    };
  }, [on]);

  const toggle = () => {
    setSoundOn(!on);
    // Saat menyala, beri bunyi klik sebagai tanda suara aktif kembali.
    if (!on) playClick();
  };

  const label = on ? "Matikan suara" : "Nyalakan suara";
  return (
    <button
      ref={btn}
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label={label}
      title={label}
      className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-[background-color,border-color,box-shadow,color] duration-300 md:h-11 md:w-11 ${
        on
          ? "border-accent/60 bg-accent-strong/25 text-white shadow-[0_0_18px_rgba(59,130,246,0.45)]"
          : "border-white/15 bg-white/[0.04] text-fg/80 hover:bg-white/10 hover:text-white"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        className="h-[18px] w-[18px] overflow-visible"
      >
        <path d="M11 4.7a.7.7 0 0 0-1.2-.5L6.4 7.6A1.4 1.4 0 0 1 5.4 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.4a1.4 1.4 0 0 1 1 .4l3.4 3.4a.7.7 0 0 0 1.2-.5z" />
        <g ref={waves}>
          <path d="M16 9a5 5 0 0 1 0 6" />
          <path d="M19.4 18.4a9 9 0 0 0 0-12.8" />
        </g>
        {/* Tanpa JavaScript suara dianggap menyala, jadi tanda silang disembunyikan; GSAP mengatur sisanya. */}
        <g ref={cross} className="opacity-0">
          <line x1="22" x2="16" y1="9" y2="15" />
          <line x1="16" x2="22" y1="9" y2="15" />
        </g>
      </svg>
    </button>
  );
}
