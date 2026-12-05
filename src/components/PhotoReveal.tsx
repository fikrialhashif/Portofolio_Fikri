"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/canUse3D";
import { canAnimate, getGsap } from "@/lib/gsap";

/** `bare`: untuk foto tanpa latar (PNG transparan): tanpa bingkai, latar, dan potongan rasio 4:5. */
type Props = { src: string; hoverSrc?: string; alt: string; width: number; height: number; bare?: boolean };

/** Lingkaran sorot sekitar 30% lebar foto. */
const SPOT = 0.3;
const HIDDEN_MASK = "radial-gradient(circle at 50% 50%, #000 0px, transparent 0px)";

/**
 * Foto dengan "senter": saat kursor di atas foto, gambar kedua terlihat di dalam lingkaran bertepi lembut
 * yang mengikuti kursor dengan halus. Klik (atau ketuk di HP, Enter di keyboard) membuka gambar kedua penuh.
 */
export function PhotoReveal({ src, hoverSrc, alt, width, height, bare = false }: Props) {
  const box = useRef<HTMLButtonElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const state = useRef({ r: 0, x: 0, y: 0 });
  const movers = useRef<{ x: (v: number, start?: number) => void; y: (v: number, start?: number) => void } | null>(
    null,
  );
  const lastPointer = useRef("");
  const [full, setFull] = useState(false);

  const apply = () => {
    const el = layer.current;
    if (!el) return;
    const { r, x, y } = state.current;
    const m = `radial-gradient(circle at ${x}px ${y}px, #000 ${r * 0.55}px, transparent ${r}px)`;
    el.style.maskImage = m;
    el.style.webkitMaskImage = m;
  };

  const size = () => box.current?.getBoundingClientRect() ?? { width: 384, height: 480 };
  const spot = () => size().width * SPOT;
  const cover = () => {
    const b = size();
    return Math.hypot(b.width, b.height) * 1.2;
  };

  const radiusTo = (r: number, duration: number) => {
    const s = state.current;
    if (!canAnimate() || prefersReducedMotion()) {
      s.r = r;
      apply();
      return;
    }
    const { gsap } = getGsap();
    gsap.killTweensOf(s, "r");
    gsap.to(s, { r, duration, ease: "power3.out", onUpdate: apply });
  };

  const moveTo = (x: number, y: number, instant = false) => {
    const s = state.current;
    const m = movers.current;
    if (!m) {
      s.x = x;
      s.y = y;
      apply();
      return;
    }
    // Nilai awal = nilai akhir berarti lompat langsung, tanpa menghentikan penggerak halusnya.
    const jump = instant || prefersReducedMotion();
    m.x(x, jump ? x : undefined);
    m.y(y, jump ? y : undefined);
  };

  useEffect(() => {
    if (!canAnimate()) return;
    const { gsap } = getGsap();
    const s = state.current;
    // Pusat lingkaran mengejar kursor sedikit terlambat, supaya geraknya terasa halus.
    movers.current = {
      x: gsap.quickTo(s, "x", { duration: 0.35, ease: "power3.out", onUpdate: apply }),
      y: gsap.quickTo(s, "y", { duration: 0.35, ease: "power3.out", onUpdate: apply }),
    };
    return () => {
      gsap.killTweensOf(s);
    };
  }, []);

  // Ukuran berubah (rotasi layar): mode penuh tetap menutupi seluruh foto.
  useEffect(() => {
    if (!full) return;
    const onResize = () => {
      const b = box.current?.getBoundingClientRect();
      if (b) state.current.r = Math.hypot(b.width, b.height) * 1.2;
      apply();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [full]);

  const local = (e: React.PointerEvent) => {
    const b = e.currentTarget.getBoundingClientRect();
    return [e.clientX - b.left, e.clientY - b.top] as const;
  };

  return (
    <button
      ref={box}
      type="button"
      aria-pressed={full}
      aria-label={`${alt}. Tekan untuk mengganti foto.`}
      className={`group relative block w-full cursor-pointer overflow-hidden ${bare ? "" : "rounded-2xl border border-line bg-surface"}`}
      onPointerEnter={(e) => {
        lastPointer.current = e.pointerType;
        if (e.pointerType !== "mouse") return;
        const [x, y] = local(e);
        moveTo(x, y, true);
        if (!full) radiusTo(spot(), 0.5);
      }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const [x, y] = local(e);
        moveTo(x, y);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        setFull(false);
        radiusTo(0, 0.45);
      }}
      onPointerDown={(e) => (lastPointer.current = e.pointerType)}
      onClick={(e) => {
        const next = !full;
        setFull(next);
        if (lastPointer.current === "mouse" && e.detail > 0) {
          // Mouse: klik membuka penuh dari posisi kursor, klik lagi kembali ke lingkaran sorot.
          radiusTo(next ? cover() : spot(), next ? 0.8 : 0.5);
          return;
        }
        // Sentuhan atau keyboard: membuka penuh dari tengah foto.
        const b = size();
        moveTo(b.width / 2, b.height * 0.35, true);
        radiusTo(next ? cover() : 0, next ? 0.8 : 0.5);
      }}
    >
      <Image
        src={src}
        alt=""
        width={width}
        height={height}
        sizes="(min-width: 768px) 384px, 90vw"
        className={bare ? "h-auto w-full" : "aspect-[4/5] w-full object-cover object-top"}
      />
      <div
        ref={layer}
        aria-hidden
        className="absolute inset-0"
        style={{ maskImage: HIDDEN_MASK, WebkitMaskImage: HIDDEN_MASK }}
      >
        {hoverSrc ? (
          <Image
            src={hoverSrc}
            alt=""
            width={width}
            height={height}
            sizes="(min-width: 768px) 384px, 90vw"
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="relative h-full w-full bg-accent">
            <Image
              src={src}
              alt=""
              width={width}
              height={height}
              sizes="(min-width: 768px) 384px, 90vw"
              className="h-full w-full object-cover object-top contrast-150 grayscale mix-blend-multiply"
            />
            <div className="halftone absolute inset-0" />
          </div>
        )}
      </div>
    </button>
  );
}
