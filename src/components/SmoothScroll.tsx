"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/canUse3D";
import { getGsap } from "@/lib/gsap";
import { afterIntro, isPreloading } from "@/lib/intro";

let active: Lenis | null = null;

/** Gulir ke posisi y (px): halus lewat Lenis bila aktif, selain itu scroll biasa. */
export function smoothScrollTo(y: number) {
  if (active) active.scrollTo(y);
  else window.scrollTo({ top: y });
}

/** Scroll halus (Lenis). Mati di reduced motion. Tautan anchor tetap memindahkan fokus. */
export function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.1 });
    active = lenis;
    // ScrollTrigger membaca posisi scroll Lenis setiap frame (pin dan scrub tetap mulus).
    const { ScrollTrigger } = getGsap();
    lenis.on("scroll", ScrollTrigger.update);
    // Selama layar pembuka tampil, halaman tidak bisa di-scroll.
    let cancelIntro = () => {};
    if (isPreloading()) {
      lenis.stop();
      cancelIntro = afterIntro(() => {
        lenis.start();
        ScrollTrigger.refresh();
      });
    }

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as Element).closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!a || a.origin !== location.origin || a.pathname !== location.pathname) return;
      const id = decodeURIComponent(a.hash.slice(1));
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      e.preventDefault();
      history.pushState(null, "", `#${id}`);
      // Jarak navbar diambil Lenis dari scroll-padding-top di globals.css.
      lenis.scrollTo(target);
      if (target.tabIndex >= 0 || target.hasAttribute("tabindex")) target.focus({ preventScroll: true });
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      cancelIntro();
      lenis.destroy();
      if (active === lenis) active = null;
    };
  }, []);
  return null;
}
