"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/canUse3D";
import { getGsap } from "@/lib/gsap";

type Props = { src: string; hoverSrc?: string; alt: string; width: number; height: number };

/**
 * Foto yang berganti saat disorot: gambar kedua terbuka melingkar dari posisi kursor sampai menutupi
 * seluruh foto, lalu menutup lagi saat kursor keluar. Di layar sentuh dan keyboard: ketuk atau Enter untuk berganti.
 */
export function PhotoReveal({ src, hoverSrc, alt, width, height }: Props) {
  const box = useRef<HTMLButtonElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const state = useRef({ r: 0, x: 50, y: 50 });
  const lastPointer = useRef<string>("");
  const [on, setOn] = useState(false);

  const apply = () => {
    const el = layer.current;
    if (!el) return;
    const { r, x, y } = state.current;
    el.style.clipPath = `circle(${r}px at ${x}px ${y}px)`;
  };

  const fullRadius = () => {
    const b = box.current?.getBoundingClientRect();
    return b ? Math.hypot(b.width, b.height) : 800;
  };

  const animate = (open: boolean, x?: number, y?: number) => {
    const s = state.current;
    const b = box.current?.getBoundingClientRect();
    if (b) {
      s.x = x ?? b.width / 2;
      s.y = y ?? b.height / 2;
    }
    setOn(open);
    const r = open ? fullRadius() : 0;
    const { gsap } = getGsap();
    gsap.killTweensOf(s);
    if (prefersReducedMotion()) {
      s.r = r;
      apply();
      return;
    }
    gsap.to(s, {
      r,
      duration: open ? 0.75 : 0.6,
      ease: open ? "power3.out" : "power3.inOut",
      onUpdate: apply,
    });
  };

  const local = (e: React.PointerEvent) => {
    const b = e.currentTarget.getBoundingClientRect();
    return [e.clientX - b.left, e.clientY - b.top] as const;
  };

  // Ukuran berubah (rotasi layar): lingkaran yang sedang terbuka tetap menutupi seluruh foto.
  useEffect(() => {
    const onResize = () => {
      if (on) {
        state.current.r = fullRadius();
        apply();
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [on]);

  return (
    <button
      ref={box}
      type="button"
      aria-pressed={on}
      aria-label={`${alt}. Tekan untuk mengganti foto.`}
      className="group relative block w-full cursor-crosshair overflow-hidden rounded-2xl border border-line bg-surface"
      onPointerEnter={(e) => {
        lastPointer.current = e.pointerType;
        if (e.pointerType === "mouse") animate(true, ...local(e));
      }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        // Saat lingkaran masih kecil, pusatnya mengikuti kursor.
        const s = state.current;
        if (s.r < fullRadius() * 0.6) {
          [s.x, s.y] = local(e);
          apply();
        }
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") animate(false, ...local(e));
      }}
      onPointerDown={(e) => (lastPointer.current = e.pointerType)}
      onClick={(e) => {
        // Mouse sudah ditangani oleh hover; klik dari sentuhan atau keyboard menukar foto.
        if (lastPointer.current === "mouse" && e.detail > 0) return;
        animate(!on);
      }}
    >
      <Image
        src={src}
        alt=""
        width={width}
        height={height}
        sizes="(min-width: 768px) 384px, 90vw"
        className="aspect-[4/5] w-full object-cover object-top"
      />
      <div ref={layer} aria-hidden className="absolute inset-0" style={{ clipPath: "circle(0px at 50% 50%)" }}>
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
