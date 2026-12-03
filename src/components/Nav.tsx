"use client";

import { Link } from "next-view-transitions";
import { useEffect, useState } from "react";
import { ScrollProgress } from "./ScrollProgress";

const links = [
  { href: "/#proyek", label: "Proyek" },
  { href: "/#pengalaman", label: "Pengalaman" },
  { href: "/#keahlian", label: "Keahlian" },
  { href: "/#tentang", label: "Tentang" },
  { href: "/#kontak", label: "Kontak" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header intro-nav sticky top-0 z-40 border-b border-line/60 bg-bg/85 backdrop-blur">
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8"
      >
        <Link href="/" className="font-display text-lg font-bold tracking-tight">
          FIKRI<span className="text-accent">.</span>
        </Link>
        <ul className="hidden gap-7 text-sm text-muted md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-fg">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="inline-flex min-h-11 items-center rounded-full border border-line px-4 font-mono text-xs text-fg md:hidden"
          aria-expanded={open}
          aria-controls="menu-hp"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Tutup" : "Menu"}
        </button>
      </nav>
      <ScrollProgress />
      {open && (
        <ul id="menu-hp" className="border-t border-line px-5 pb-4 md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block py-3 text-base text-fg">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
