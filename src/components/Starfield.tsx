"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/canUse3D";
import { makeStars, makeShootingStar, type ShootingStar } from "@/lib/starfield";

/**
 * Langit berbintang di belakang seluruh halaman: bintang berkelip, bergeser pelan saat scroll,
 * dan sesekali bintang jatuh. Dengan reduced motion hanya bintang diam yang digambar.
 */
export function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduced = prefersReducedMotion();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;
    let stars = makeStars(0, 0);
    let shooting: ShootingStar[] = [];
    let nextShot = performance.now() + 1500;
    let raf = 0;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = makeStars(w, h);
      if (reduced) draw(0);
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      const scroll = window.scrollY;
      for (const s of stars) {
        const twinkle = reduced ? 1 : 0.55 + 0.45 * Math.sin(now * s.speed + s.phase);
        // Bintang yang "lebih dekat" bergeser sedikit lebih jauh saat scroll (efek kedalaman).
        const y = (((s.y - scroll * s.depth) % h) + h) % h;
        ctx.globalAlpha = s.alpha * twinkle;
        ctx.fillStyle = s.blue ? "#bfdbfe" : "#ffffff";
        ctx.beginPath();
        ctx.arc(s.x, y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      for (const st of shooting) {
        const t = (now - st.start) / st.duration;
        if (t < 0 || t > 1) continue;
        const headX = st.x + st.dx * t;
        const headY = st.y + st.dy * t;
        const len = Math.hypot(st.dx, st.dy);
        const tailX = headX - (st.dx / len) * st.length;
        const tailY = headY - (st.dy / len) * st.length;
        const g = ctx.createLinearGradient(headX, headY, tailX, tailY);
        const fade = t < 0.15 ? t / 0.15 : t > 0.8 ? (1 - t) / 0.2 : 1;
        g.addColorStop(0, `rgba(191, 219, 254, ${0.9 * fade})`);
        g.addColorStop(1, "rgba(59, 130, 246, 0)");
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(headX, headY);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
      }
    };

    const tick = (now: number) => {
      if (now > nextShot) {
        shooting = [...shooting.filter((s) => now - s.start < s.duration), makeShootingStar(w, h, now)];
        nextShot = now + 2500 + Math.random() * 4500;
      }
      draw(now);
      raf = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener("resize", resize);
    const onVisible = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduced) raf = requestAnimationFrame(tick);
    };
    document.addEventListener("visibilitychange", onVisible);
    if (!reduced) raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
