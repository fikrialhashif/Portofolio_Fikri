"use client";

import { Link } from "next-view-transitions";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { activeSection } from "@/lib/scrollspy";
import { ScrollProgress } from "./ScrollProgress";

/** `sections`: id bagian di halaman utama yang membuat tautan ini menyala. */
const links = [
  { href: "/#beranda", label: "Beranda", sections: ["beranda"], mobile: false },
  { href: "/#tentang", label: "Tentang", sections: ["tentang"], mobile: true },
  { href: "/#pengalaman", label: "Pengalaman", sections: ["pengalaman"], mobile: true },
  { href: "/#proyek", label: "Proyek", sections: ["proyek", "portofolio", "musik"], mobile: true },
  { href: "/#kontak", label: "Kontak", sections: ["kontak"], mobile: true },
];
const SPY_IDS = links.flatMap((l) => l.sections);

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Navbar kapsul melayang di tengah atas. Penanda biru bergeser ke bagian yang sedang dibaca. */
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

  // Penanda mengikuti posisi dan lebar tautan aktif.
  useIsoLayoutEffect(() => {
    const p = pill.current;
    const a = active ? list.current?.querySelector<HTMLAnchorElement>(`a[href="${active}"]`) : null;
    if (!p) return;
    if (!a || a.offsetParent === null) {
      p.style.opacity = "0";
      return;
    }
    p.style.opacity = "1";
    p.style.width = `${a.offsetWidth}px`;
    p.style.transform = `translateX(${a.offsetLeft}px)`;
  }, [active]);

  return (
    <>
      <header className="site-header intro-nav pointer-events-none fixed inset-x-0 top-3 z-40 flex justify-center px-3">
        <nav
          aria-label="Navigasi utama"
          className="glass pointer-events-auto rounded-full border border-white/10 p-1 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)]"
        >
          <ul ref={list} className="relative flex items-center text-[13px] font-medium md:text-sm">
            <span
              ref={pill}
              aria-hidden
              className="absolute left-0 top-0 h-full rounded-full bg-accent-strong opacity-0 shadow-[0_0_20px_rgba(37,99,235,0.55)] transition-[transform,width,opacity] duration-500 ease-[cubic-bezier(0.2,0.75,0.2,1)] motion-reduce:transition-none"
            />
            {links.map((l) => (
              <li key={l.href} className={l.mobile ? "" : "hidden sm:block"}>
                <Link
                  href={l.href}
                  aria-current={active === l.href ? "true" : undefined}
                  className={`relative inline-flex min-h-10 items-center rounded-full px-3 transition-colors md:px-4 ${
                    active === l.href ? "text-white" : "text-muted hover:text-fg"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <ScrollProgress />
      {/* Navbar melayang tidak memakan tempat; ruang ini menjaga isi halaman tetap di bawahnya. */}
      <div aria-hidden className="h-16" />
    </>
  );
}
