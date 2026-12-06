"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/canUse3D";
import { getGsap } from "@/lib/gsap";
import { afterIntro, isPreloading } from "@/lib/intro";

let active: Lenis | null = null;
/** true = perpindahan halaman berikutnya berasal dari tombol Back/Forward browser. */
let fromHistory = false;
/** Posisi gulir terakhir per halaman, dipulihkan saat kembali lewat Back/Forward. */
const saved = new Map<string, number>();
let currentPath = "";

/** Tautan ke halaman lain di situs ini (bukan tab baru, bukan tombol pengubah)? */
function internalNavLink(e: MouseEvent) {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
  const a = (e.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
  if (!a || a.target === "_blank" || a.origin !== location.origin || a.pathname === location.pathname) return null;
  return a;
}

/** Gulir ke posisi y (px): halus lewat Lenis bila aktif, selain itu scroll biasa. */
export function smoothScrollTo(y: number) {
  if (active) active.scrollTo(y);
  else window.scrollTo({ top: y });
}

/**
 * Scroll halus (Lenis). Mati di reduced motion. Tautan anchor tetap memindahkan fokus.
 * Lenis hidup di layout, jadi ia tidak ikut di-reset saat pindah halaman: tanpa penanganan di bawah,
 * animasi gulir dari halaman sebelumnya terus berjalan dan halaman baru tampil dari bawah.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  const firstPath = useRef(true);

  // Pindah halaman: hentikan animasi gulir lama, lalu mulai dari atas (atau dari #anchor bila ada).
  // Back/Forward memulihkan posisi terakhir halaman itu.
  useEffect(() => {
    currentPath = pathname;
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }
    const lenis = active;
    lenis?.start();
    if (fromHistory) {
      fromHistory = false;
      lenis?.stop(); // buang sisa animasi gulir halaman sebelumnya
      lenis?.start();
      const y = saved.get(pathname);
      if (y === undefined) return;
      // Tunggu satu frame agar tinggi halaman baru sudah terhitung.
      const raf = requestAnimationFrame(() => {
        if (lenis) {
          lenis.resize();
          lenis.scrollTo(y, { immediate: true, force: true });
        } else window.scrollTo(0, y);
      });
      return () => cancelAnimationFrame(raf);
    }
    const id = decodeURIComponent(location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (lenis) {
      lenis.resize();
      lenis.scrollTo(target ?? 0, { immediate: true, force: true });
    } else if (!target) {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  useEffect(() => {
    // Simpan posisi halaman yang ditinggalkan: lewat tautan, atau lewat Back/Forward
    // (saat popstate, DOM dan scrollY masih milik halaman lama).
    const onPop = () => {
      fromHistory = true;
      if (currentPath) saved.set(currentPath, window.scrollY);
    };
    const onLeaveClick = (e: MouseEvent) => {
      if (internalNavLink(e)) saved.set(location.pathname, window.scrollY);
    };
    document.addEventListener("click", onLeaveClick, true);
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      document.removeEventListener("click", onLeaveClick, true);
    };
  }, []);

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
    // Klik tautan ke halaman lain: hentikan sisa animasi gulir sekarang juga (fase capture, sebelum
    // komponen Link membatalkan event), supaya tidak terbawa ke halaman berikutnya. Lenis dinyalakan
    // lagi saat halaman baru tampil (efek pathname di atas).
    const onNavClick = (e: MouseEvent) => {
      if (internalNavLink(e)) lenis.stop();
    };
    document.addEventListener("click", onNavClick, true);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("click", onNavClick, true);
      cancelIntro();
      lenis.destroy();
      if (active === lenis) active = null;
    };
  }, []);
  return null;
}
