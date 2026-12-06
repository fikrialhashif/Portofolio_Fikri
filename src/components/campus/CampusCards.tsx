"use client";

import { useEffect, useRef } from "react";
import type { CampusProject } from "@/data/types";
import { Tilt } from "../Tilt";
import { CampusArt } from "./CampusArt";

/**
 * Kartu Proyek Kampus dengan ilustrasi animasi sesuai judul (label "ilustrasi": bukan tangkapan
 * layar asli). Animasi hanya berjalan saat kartu terlihat; disorot = ilustrasi bereaksi.
 */
export function CampusCards({ items }: { items: CampusProject[] }) {
  return (
    <ul data-testid="campus-projects" className="grid gap-5 md:grid-cols-2">
      {items.map((c) => (
        <li key={c.title}>
          <CampusCard project={c} />
        </li>
      ))}
    </ul>
  );
}

function CampusCard({ project: c }: { project: CampusProject }) {
  const art = useRef<HTMLDivElement>(null);

  // Hentikan animasi saat kartu di luar layar (hemat baterai).
  useEffect(() => {
    const el = art.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => el.toggleAttribute("data-paused", !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tilt>
      <article className="campus-card glass group overflow-hidden rounded-2xl border border-line">
        <div ref={art} className="campus-art relative aspect-[5/3] overflow-hidden border-b border-line">
          <CampusArt art={c.art} />
          <span
            title="Ilustrasi, bukan tangkapan layar asli"
            className="absolute right-3 top-3 rounded-full border border-white/15 bg-bg/70 px-2.5 py-0.5 font-mono text-[10px] text-muted backdrop-blur"
          >
            ilustrasi
          </span>
        </div>
        <div className="p-5">
          <p className="flex items-center gap-2 font-mono text-[11px] uppercase text-muted">
            <span className="text-accent-soft">{c.year}</span>
            <span aria-hidden>·</span>
            <span lang="en" className="rounded-md bg-accent/10 px-1.5 py-0.5 text-accent-soft">
              {c.category}
            </span>
          </p>
          <h3 className="mt-2 font-display text-lg font-bold leading-snug">{c.title}</h3>
          <p className="mt-1 text-sm text-muted">{c.description}</p>
        </div>
      </article>
    </Tilt>
  );
}
