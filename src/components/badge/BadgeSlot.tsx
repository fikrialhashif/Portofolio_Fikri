"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { canUse3D, detectWebGL, prefersReducedMotion } from "@/lib/canUse3D";

const BadgeScene = dynamic(() => import("./BadgeScene"), { ssr: false });

/**
 * Tempat badge di Pembuka. Selalu merender kartu foto statis (children) lebih dulu.
 * Jika perangkat mendukung, scene 3D dimuat saat browser senggang lalu menggantikannya.
 */
export function BadgeSlot({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!canUse3D({ webgl: detectWebGL(), reducedMotion: prefersReducedMotion() })) return;
    const start = () => setLoad(true);
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
    };
    if (w.requestIdleCallback) w.requestIdleCallback(start, { timeout: 1500 });
    else setTimeout(start, 300);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !load || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, [load]);

  return (
    <div
      ref={ref}
      className="relative mx-auto h-[31rem] w-full max-w-[22rem] md:mx-0 md:h-[36rem] md:w-[22rem]"
      style={{ touchAction: "pan-y" }}
    >
      <div
        className={`transition-opacity duration-500 ${ready ? "pointer-events-none opacity-0" : "opacity-100"}`}
        aria-hidden={ready || undefined}
      >
        {children}
      </div>
      {load && (
        <div
          // Area gambar lebih lebar dari slot agar kartu tidak terpotong saat berayun.
          // Pointer diterima dari slot (eventSource), jadi area tambahan tidak menghalangi klik teks.
          // Di desktop area ini naik sampai tepi atas layar supaya tali terlihat menjulur dari atas.
          className={`pointer-events-none absolute -inset-x-8 -top-6 -bottom-8 md:-top-36 transition-opacity duration-700 md:-inset-x-40 ${ready ? "opacity-100" : "opacity-0"}`}
          role="img"
          aria-label="Kartu ID 3D Fikri Al Hashif. Bisa ditarik dan diayunkan."
        >
          <BadgeScene active={visible} eventSource={ref} onReady={() => setReady(true)} />
        </div>
      )}
    </div>
  );
}
