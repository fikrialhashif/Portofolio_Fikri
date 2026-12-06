"use client";

import { useEffect, useState } from "react";
import { smoothScrollTo } from "../SmoothScroll";

export type TocItem = { id: string; label: string };

/** Daftar isi menempel di samping (desktop); menandai bagian yang sedang dibaca. */
export function ProjectToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState<string | undefined>(items[0]?.id);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((e) => io.observe(e));
    // Bagian terakhir sering terlalu pendek untuk mencapai tengah layar: tandai saat sudah di dasar halaman.
    const onScroll = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) setActive(items.at(-1)?.id);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [items]);

  return (
    <nav aria-label="On this page" className="sticky top-28">
      <p lang="en" className="font-mono text-xs text-muted">
        on this page
      </p>
      <ol className="mt-3 space-y-1 border-l border-line">
        {items.map((item, i) => {
          const on = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={on ? "location" : undefined}
                onClick={(e) => {
                  const el = document.getElementById(item.id);
                  if (!el) return;
                  e.preventDefault();
                  smoothScrollTo(el.getBoundingClientRect().top + window.scrollY - 96);
                  setActive(item.id);
                  history.replaceState(null, "", `#${item.id}`);
                }}
                className={`-ml-px flex gap-2 border-l-2 py-1.5 pl-3 text-sm transition-colors ${
                  on ? "border-accent text-fg" : "border-transparent text-muted hover:text-fg"
                }`}
              >
                <span className="font-mono text-xs text-accent/70">{String(i + 1).padStart(2, "0")}</span>
                {item.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
