"use client";

import { Link } from "next-view-transitions";
import { useEffect, useId, useRef, useState } from "react";
import { MOTION_OK, canAnimate, getGsap } from "@/lib/gsap";
import type { CampusArt as ArtKey, ProjectArt as ProjectArtKey } from "@/data/types";
import { CampusArt } from "./campus/CampusArt";
import { ProjectArt } from "./project/ProjectArt";
import { CountUp } from "./CountUp";
import { requestTab } from "./Tabs";

/** Satu "dokumen" di dalam folder. `href` = halaman tujuan; tanpa href, tab portofolio yang dibuka. */
export type FolderDoc = {
  title: string;
  meta: string;
  chips?: string[];
  href?: string;
  image?: string;
  /** Ilustrasi Proyek Kampus (SVG buatan sendiri, bukan tangkapan layar). */
  art?: ArtKey;
  /** Ilustrasi proyek magang (SVG data contoh, bukan tangkapan layar). */
  projectArt?: ProjectArtKey;
};
export type Folder = {
  key: string;
  label: string;
  count: number;
  /** Kunci tab di bagian Portofolio yang dibuka oleh tombol "ooo". */
  tab: string;
  kind: "project" | "certificate" | "campus";
  docs: FolderDoc[];
};

// Bentuk folder (viewBox 400×320): panel belakang dengan tab di kiri, panel depan lebih pendek.
const BACK = "M0 24Q0 0 24 0H128C150 0 154 34 178 34H376Q400 34 400 58V296Q400 320 376 320H24Q0 320 0 296Z";
const FRONT = "M0 136Q0 112 24 112H226C250 112 254 92 278 92H376Q400 92 400 116V296Q400 320 376 320H24Q0 320 0 296Z";
/** Posisi dokumen saat folder terbuka: [xPercent, yPercent, rotasi]. */
const FAN: [number, number, number][] = [
  [-24, -58, -13],
  [-8, -66, -4],
  [8, -64, 5],
  [24, -56, 14],
]
const MAX_DOCS = 4;

/** Ilustrasi proyek kampus di dalam folder; animasinya berhenti saat folder di luar layar. */
function CampusDocArt({ art }: { art: ArtKey }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => el.toggleAttribute("data-paused", !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="campus-art pointer-events-none relative h-full bg-[#0b1226]">
      <div className="aspect-[5/3] w-full">
        <CampusArt art={art} />
      </div>
      <span className="absolute right-2 top-2 rounded-full border border-white/15 bg-bg/70 px-2 py-0.5 font-mono text-[9px] text-muted backdrop-blur">
        ilustrasi
      </span>
    </div>
  );
}

function DocFace({ kind, doc }: { kind: Folder["kind"]; doc: FolderDoc }) {
  if (kind === "certificate" && doc.image)
    return (
      <div className="relative h-full bg-[#eef1f7]">
        {/* eslint-disable-next-line @next/next/no-img-element -- pratinjau kecil di dalam folder */}
        <img src={doc.image} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
      </div>
    );
  if (kind === "campus" && doc.art) return <CampusDocArt art={doc.art} />;
  if (kind === "project" && doc.projectArt)
    return (
      <div className="relative flex h-full flex-col bg-[#0b1226]">
        <div className="px-3 pt-3 md:px-4 md:pt-4">
          <span className="font-mono text-[9px] uppercase tracking-widest text-accent-soft md:text-[10px]">{doc.meta}</span>
          <span className="mt-1 line-clamp-1 block font-display text-sm font-bold leading-tight text-white md:text-base">
            {doc.title}
          </span>
        </div>
        <div className="pointer-events-none relative mt-1 min-h-0 flex-1">
          <ProjectArt art={doc.projectArt} className="mx-auto aspect-[5/3] h-full" />
        </div>
        <span className="absolute bottom-2 right-2 rounded-full border border-white/15 bg-bg/70 px-2 py-0.5 font-mono text-[9px] text-muted backdrop-blur">
          ilustrasi
        </span>
      </div>
    );
  if (kind === "certificate")
    return (
      <div className="flex h-full flex-col items-center justify-start bg-[#eef1f7] px-4 pt-[9%] text-center text-[#0b1640]">
        <span className="font-display text-[10px] font-bold tracking-[0.35em]">CERTIFICATION</span>
        <span className="mt-2 h-px w-16 bg-[#0b1640]/30" />
        <span className="mt-2 line-clamp-2 text-xs font-semibold leading-snug md:text-sm">{doc.title}</span>
        <span className="mt-1 font-mono text-[10px] text-[#0b1640]/60">{doc.meta}</span>
      </div>
    );
  return (
    <div
      className={`card-art flex h-full flex-col justify-start bg-[#0f1730] p-3 md:p-4 ${kind === "campus" ? "hue-rotate-[35deg]" : ""}`}
    >
      <span className="font-mono text-[9px] uppercase tracking-widest text-accent-soft md:text-[10px]">{doc.meta}</span>
      <span className="mt-1 line-clamp-2 font-display text-sm font-bold leading-tight text-white md:text-base">
        {doc.title}
      </span>
      {doc.chips && (
        <span className="mt-2 flex flex-wrap gap-1">
          {doc.chips.slice(0, 3).map((c) => (
            <span key={c} className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] text-white/80">
              {c}
            </span>
          ))}
        </span>
      )}
    </div>
  );
}

function FolderCard({ folder, index }: { folder: Folder; index: number }) {
  const [open, setOpen] = useState(false);
  const gradId = `folder-front-${useId().replace(/:/g, "")}`;
  const root = useRef<HTMLDivElement>(null);
  const docs = useRef<(HTMLElement | null)[]>([]);
  const glow = useRef<SVGPathElement>(null);
  const glowTween = useRef<{ timeScale: (n: number) => unknown } | null>(null);
  const hovered = useRef(false);
  const list = folder.docs.slice(0, MAX_DOCS);

  const motionOk = () => canAnimate() && window.matchMedia(MOTION_OK).matches;

  // Posisi dokumen: tertutup, terangkat sedikit saat disorot, atau menyebar saat terbuka.
  const place = (state: "rest" | "peek" | "open", instant = false) => {
    if (!canAnimate()) return;
    const { gsap } = getGsap();
    const els = docs.current.filter(Boolean);
    els.forEach((el, i) => {
      const [x, y, r] = FAN[i] ?? FAN[FAN.length - 1];
      const to =
        state === "open"
          ? { xPercent: x, yPercent: y, rotation: r, y: 0, scale: 0.8 }
          : state === "peek"
            ? { xPercent: i * 1.5, yPercent: 0, rotation: 0, y: -16 - i * 6, scale: 1 }
            : { xPercent: i * 1.5, yPercent: 0, rotation: 0, y: -i * 4, scale: 1 };
      if (instant || !motionOk()) gsap.set(el, to);
      else
        gsap.to(el, {
          ...to,
          duration: state === "open" ? 0.7 : 0.45,
          delay: state === "open" ? i * 0.05 : 0,
          ease: state === "open" ? "back.out(1.4)" : "power3.out",
          overwrite: true,
        });
    });
    glowTween.current?.timeScale(state === "rest" ? 1 : 2.5);
  };

  useEffect(() => {
    place("rest", true);
    if (!motionOk() || !glow.current) return;
    const { gsap } = getGsap();
    // Cahaya yang berlari mengelilingi tepi folder.
    const t = gsap.fromTo(
      glow.current,
      { strokeDashoffset: 100 - index * 33 },
      { strokeDashoffset: -index * 33, duration: 6, ease: "none", repeat: -1 },
    );
    glowTween.current = t;
    return () => {
      t.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    place(open ? "open" : hovered.current ? "peek" : "rest");
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const goToTab = () => {
    requestTab("portofolio", folder.tab);
    document.getElementById("portofolio")?.scrollIntoView?.({ behavior: motionOk() ? "smooth" : "auto" });
  };

  const docClass =
    "absolute inset-x-[7%] top-[6%] block h-[58%] overflow-hidden rounded-xl border border-white/10 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)] outline-none focus-visible:ring-2 focus-visible:ring-accent";

  return (
    <div
      ref={root}
      className="relative mx-auto aspect-[400/320] w-full max-w-[26rem]"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        hovered.current = true;
        if (!open) place("peek");
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        hovered.current = false;
        if (!open) place("rest");
      }}
    >
      <svg viewBox="0 0 400 320" preserveAspectRatio="none" aria-hidden className="absolute inset-0 h-full w-full">
        <path
          d={BACK}
          fill="rgba(20,27,52,0.85)"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Tombol pembuka folder ada di bawah dokumen, jadi dokumen yang menyebar tetap bisa diklik. */}
      <button
        type="button"
        aria-expanded={open}
        aria-label={`${folder.label}: ${folder.count}. ${open ? "Close" : "Open"} folder`}
        onClick={() => setOpen((o) => !o)}
        className="absolute inset-0 z-0 cursor-pointer rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-bg"
      />

      <div className={`absolute inset-0 ${open ? "z-20" : "pointer-events-none z-[1]"}`}>
        {list.map((d, i) => {
          const face = <DocFace kind={folder.kind} doc={d} />;
          const common = {
            ref: (el: HTMLElement | null) => {
              docs.current[i] = el;
            },
            tabIndex: open ? 0 : -1,
            "aria-hidden": open ? undefined : true,
            title: d.title,
            className: docClass,
            style: { zIndex: list.length - i },
          };
          return d.href ? (
            <Link key={d.title} href={d.href} {...common}>
              {face}
            </Link>
          ) : (
            <button key={d.title} type="button" onClick={goToTab} {...common}>
              {face}
            </button>
          );
        })}
      </div>

      <svg
        viewBox="0 0 400 320"
        preserveAspectRatio="none"
        aria-hidden
        className="pointer-events-none absolute inset-0 z-30 h-full w-full"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1a2340" />
            <stop offset="1" stopColor="#0c1124" />
          </linearGradient>
        </defs>
        <path
          d={FRONT}
          fill={`url(#${gradId})`}
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
        <path
          ref={glow}
          d={BACK}
          pathLength={100}
          fill="none"
          stroke="#60a5fa"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="22 78"
          strokeDashoffset={100 - index * 33}
          vectorEffect="non-scaling-stroke"
          className="opacity-80 [filter:drop-shadow(0_0_6px_rgba(96,165,250,0.9))]"
        />
      </svg>

      <div className="pointer-events-none absolute inset-x-[6%] bottom-[8%] z-40 flex items-end justify-between gap-3">
        <p>
          <span className="block font-display text-4xl font-bold leading-none md:text-5xl">
            <CountUp value={folder.count} />
          </span>
          <span className="mt-2 block font-display text-lg font-semibold md:text-xl">{folder.label}</span>
        </p>
        <a
          href="#portofolio"
          onClick={(e) => {
            e.preventDefault();
            goToTab();
          }}
          aria-label={`Open ${folder.label} in Portfolio`}
          className="pointer-events-auto grid h-12 w-14 place-items-center rounded-2xl border border-white/15 bg-white/[0.06] text-fg transition-colors hover:border-accent hover:bg-accent/15 hover:text-white"
        >
          <svg viewBox="0 0 40 16" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden className="w-7">
            <circle cx="7" cy="8" r="5" />
            <circle cx="20" cy="8" r="5" />
            <circle cx="33" cy="8" r="5" />
          </svg>
        </a>
      </div>
    </div>
  );
}

/**
 * Folder statistik di "Tentang saya". Disorot: isi folder terangkat sedikit. Diklik: isinya menyebar
 * dan tiap dokumen bisa dibuka (proyek → halaman detail, lainnya → tab Portofolio). Klik di luar atau
 * Escape menutup. Tombol "ooo" membuka tab yang sesuai di bagian Portofolio. Animasi memakai GSAP.
 */
export function FolderCards({ folders }: { folders: Folder[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-16 pt-16 sm:grid-cols-2 lg:grid-cols-3">
      {folders.map((f, i) => (
        <li key={f.key}>
          <FolderCard folder={f} index={i} />
        </li>
      ))}
    </ul>
  );
}
