"use client";

import { Link } from "next-view-transitions";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { MOTION_OK, canAnimate, getGsap } from "@/lib/gsap";
import { activeSection } from "@/lib/scrollspy";
import { ScrollProgress } from "./ScrollProgress";
import { SoundToggle } from "./SoundToggle";

/** `sections`: id bagian di halaman utama yang membuat tautan ini menyala. */
const links = [
  { href: "/#beranda", label: "Home", sections: ["beranda"], mobile: false },
  { href: "/#tentang", label: "About", sections: ["tentang"], mobile: true },
  { href: "/#pengalaman", label: "Experience", sections: ["pengalaman"], mobile: true },
  { href: "/#proyek", label: "Projects", sections: ["proyek", "portofolio", "musik"], mobile: true },
  { href: "/#kontak", label: "Contact", sections: ["kontak"], mobile: true },
];
const SPY_IDS = links.flatMap((l) => l.sections);

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Navbar kapsul melayang di tengah atas. Penanda kapsul gelap berbingkai bergeser ke bagian yang
 * sedang dibaca; di ujung kanan ada pemisah tipis dan tombol suara bulat.
 */
export function Nav() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [active, setActive] = useState<string | null>(null);
  const list = useRef<HTMLUListElement>(null);
  const pill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!onHome) {
      setActive(null);
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const tops = SPY_IDS.map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => !!el)
        .map((el) => ({ id: el.id, top: el.getBoundingClientRect().top }))
        .sort((a, b) => a.top - b.top);
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const id = activeSection(tops, window.innerHeight, atBottom);
      setActive(links.find((l) => id && l.sections.includes(id))?.href ?? null);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [onHome]);

  // Penanda mengikuti posisi dan lebar tautan aktif, digeser dengan GSAP.
  const placed = useRef(false);
  useIsoLayoutEffect(() => {
    const p = pill.current;
    const a = active ? list.current?.querySelector<HTMLAnchorElement>(`a[href="${active}"]`) : null;
    if (!p) return;
    const target = !a || a.offsetParent === null ? { opacity: 0 } : { opacity: 1, width: a.offsetWidth, x: a.offsetLeft };
    if (!canAnimate()) {
      p.style.opacity = String(target.opacity);
      if ("x" in target) {
        p.style.width = `${target.width}px`;
        p.style.transform = `translateX(${target.x}px)`;
      }
      return;
    }
    const { gsap } = getGsap();
    const smooth = placed.current && window.matchMedia(MOTION_OK).matches;
    if ("x" in target) placed.current = true;
    if (!smooth) {
      gsap.set(p, target);
      return;
    }
    gsap.to(p, { ...target, duration: 0.6, ease: "elastic.out(1, 0.85)", overwrite: true });
    // Tautan yang baru aktif sedikit "memantul" saat penanda tiba.
    if (a) gsap.fromTo(a, { scale: 0.94 }, { scale: 1, duration: 0.45, ease: "back.out(3)", overwrite: "auto" });
  }, [active]);

  // Saat ukuran layar berubah, penanda diletakkan ulang tanpa animasi.
  useEffect(() => {
    const onResize = () => {
      const p = pill.current;
      const a = active ? list.current?.querySelector<HTMLAnchorElement>(`a[href="${active}"]`) : null;
      if (!p || !a || a.offsetParent === null || !canAnimate()) return;
      getGsap().gsap.set(p, { width: a.offsetWidth, x: a.offsetLeft });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [active]);

  return (
    <>
      <header className="site-header intro-nav pointer-events-none fixed inset-x-0 top-3 z-40 flex justify-center px-3">
        <nav
          aria-label="Navigasi utama"
          className="pointer-events-auto flex items-center gap-1 rounded-full border border-white/15 bg-[rgba(8,10,20,0.72)] p-1.5 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md"
        >
          <ul ref={list} lang="en" className="relative flex items-center text-[13px] font-semibold md:text-[15px]">
            <span
              ref={pill}
              aria-hidden
              className="absolute left-0 top-0 h-full rounded-full border border-white/15 bg-gradient-to-b from-[#1f2a44] to-[#0e1424] opacity-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_4px_14px_rgba(0,0,0,0.5)]"
            />
            {links.map((l) => (
              <li key={l.href} className={l.mobile ? "" : "hidden sm:block"}>
                <Link
                  href={l.href}
                  aria-current={active === l.href ? "true" : undefined}
                  className={`relative inline-flex min-h-10 items-center rounded-full px-2.5 transition-colors sm:px-3.5 md:min-h-11 md:px-5 ${
                    active === l.href ? "text-white" : "text-fg/75 hover:text-white"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <span aria-hidden className="mx-1 h-6 w-px bg-white/20 md:mx-2" />
          <SoundToggle />
        </nav>
      </header>
      <ScrollProgress />
      {/* Navbar melayang tidak memakan tempat; ruang ini menjaga isi halaman tetap di bawahnya. */}
      <div aria-hidden className="h-16" />
    </>
  );
}
