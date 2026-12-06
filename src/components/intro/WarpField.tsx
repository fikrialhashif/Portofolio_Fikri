"use client";

import { useEffect, useRef } from "react";
import { makeWarpStars, projectWarp, stepWarpStar, warpStarCount } from "@/lib/warp";

/** Kecepatan yang bisa diubah dari luar (GSAP) tanpa render ulang React. 1 = melayang pelan. */
export type WarpSpeed = { v: number };

/**
 * Langit berbintang 3D di layar pembuka. Titik hilang sedikit bergeser mengikuti kursor (parallax);
 * saat kecepatan dinaikkan, bintang memanjang menjadi garis cahaya (efek warp).
 */
export function WarpField({ speed, still = false }: { speed: WarpSpeed; still?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    let w = 0;
    let h = 0;
    let stars = makeWarpStars(0);
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = el.clientWidth;
      h = el.clientHeight;
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = makeWarpStars(warpStarCount(w, h));
    };
    resize();

    // Titik hilang: tengah layar, bergeser berlawanan arah kursor.
    const vp = { x: w / 2, y: h / 2, tx: w / 2, ty: h / 2 };
    const onMove = (e: PointerEvent) => {
      vp.tx = w / 2 - (e.clientX - w / 2) * 0.08;
      vp.ty = h / 2 - (e.clientY - h / 2) * 0.08;
    };

    let raf = 0;
    let last = performance.now();
    const draw = (now: number) => {
      const dt = Math.min(50, now - last);
      last = now;
      const k = 1 - Math.exp(-dt / 220);
      vp.x += (vp.tx - vp.x) * k;
      vp.y += (vp.ty - vp.y) * k;
      const scale = Math.max(w, h) * 0.55;
      const dz = still ? 0 : 0.00009 * speed.v * dt;
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = "round";
      for (const s of stars) {
        stepWarpStar(s, dz);
        const a = projectWarp(s.x, s.y, s.z, vp.x, vp.y, scale);
        // Ekor garis: makin cepat makin panjang (pz = posisi sebelumnya, diperpanjang menurut kecepatan).
        const tail = Math.min(1, s.z + dz * (1 + speed.v * 0.6));
        const b = projectWarp(s.x, s.y, tail, vp.x, vp.y, scale);
        if (a.sx < -50 || a.sx > w + 50 || a.sy < -50 || a.sy > h + 50) continue;
        const near = 1 - s.z;
        ctx.strokeStyle = s.blue ? `rgba(147,197,253,${0.25 + near * 0.75})` : `rgba(241,245,249,${0.2 + near * 0.8})`;
        ctx.lineWidth = 0.4 + near * 2.2;
        ctx.beginPath();
        ctx.moveTo(b.sx, b.sy);
        ctx.lineTo(a.sx + 0.01, a.sy);
        ctx.stroke();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [speed, still]);

  return <canvas ref={canvas} aria-hidden className="absolute inset-0 h-full w-full" />;
}
