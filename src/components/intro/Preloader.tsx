"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { prefersReducedMotion } from "@/lib/canUse3D";
import { getGsap } from "@/lib/gsap";
import { approach, finishIntro, isPreloading, loadProgress } from "@/lib/intro";
import { GLYPHS } from "@/lib/motionMath";
import { odometerDigits } from "@/lib/warp";
import { WarpField, type WarpSpeed } from "./WarpField";

const MIN_MS = 1300;
const MIN_MS_REDUCED = 300;
const MAX_MS = 5000;
/** Detik sebelum masuk otomatis bila tombol "Masuk" tidak ditekan. */
const AUTO_ENTER_S = 3;

type Task = { label: string; promise: Promise<unknown> };

/** Proses yang benar-benar ditunggu: font, gambar utama, dan seluruh halaman. Teks log mengikuti ini. */
function loadTasks(): Task[] {
  const fonts = document.fonts?.ready ?? Promise.resolve();
  const images = Promise.all(
    Array.from(document.querySelectorAll<HTMLImageElement>('img[fetchpriority="high"]')).map((img) =>
      img.complete ? Promise.resolve() : new Promise((r) => img.addEventListener("load", r, { once: true })),
    ),
  );
  const page =
    document.readyState === "complete"
      ? Promise.resolve()
      : new Promise((r) => window.addEventListener("load", r, { once: true }));
  return [
    { label: "memuat font", promise: fonts },
    { label: "memuat foto", promise: images },
    { label: "memuat halaman", promise: page },
  ];
}

const DATA_LINE = `data: ${projects.length} proyek magang · ${profile.campusProjects.length} proyek kampus · ${profile.certifications.length} sertifikat`;

type LogLine = { label: string; ok: boolean };

/**
 * Layar pembuka sebelum portofolio tampil, hanya pada kunjungan pertama di sesi ini (lihat PRELOAD_SCRIPT).
 * Isi: langit bintang 3D yang mengikuti kursor, nama yang "ter-decode" dan menjauh dari kursor,
 * log proses yang sungguh dimuat, penghitung odometer, lalu tombol "Masuk" (atau otomatis setelah 3 detik).
 * Keluar: bintang melesat (warp) dan lingkaran membesar dari titik klik membuka halaman.
 * Tanpa JavaScript kelas `preloading` tidak pernah dipasang, jadi layar ini tidak tampil.
 */
export function Preloader() {
  const [gone, setGone] = useState(false);
  const [log, setLog] = useState<LogLine[]>([]);
  const [ready, setReady] = useState(false);
  const [countdown, setCountdown] = useState(AUTO_ENTER_S);
  const [reduced, setReduced] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const digits = useRef<(HTMLSpanElement | null)[]>([]);
  const hundreds = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLSpanElement>(null);
  const enterBtn = useRef<HTMLButtonElement>(null);
  const speed = useRef<WarpSpeed>({ v: 1 });
  const exitRef = useRef<(x?: number, y?: number) => void>(() => {});

  // Muat, hitung progres, dan siapkan cara keluar.
  useEffect(() => {
    if (!isPreloading()) {
      setGone(true);
      return;
    }
    const red = prefersReducedMotion();
    setReduced(red);
    const minMs = red ? MIN_MS_REDUCED : MIN_MS;
    const tasks = loadTasks();
    const resolved = tasks.map(() => false);
    let done = 0;
    tasks.forEach((t, i) =>
      t.promise.then(
        () => {
          resolved[i] = true;
          done++;
        },
        () => {
          resolved[i] = true;
          done++;
        },
      ),
    );

    const start = performance.now();
    let last = start;
    let shown = 0;
    let raf = 0;
    let finished = false;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const exit = (x = window.innerWidth / 2, y = window.innerHeight / 2) => {
      if (finished) return;
      finished = true;
      timers.forEach(clearTimeout);
      const el = root.current;
      if (!el || red) {
        finishIntro();
        setGone(true);
        return;
      }
      el.classList.add("pre-exiting");
      const { gsap } = getGsap();
      const cover = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) + 40;
      gsap.set(el, { "--wx": `${x}px`, "--wy": `${y}px` });
      gsap
        .timeline({ onComplete: () => setGone(true) })
        .to(speed.current, { v: 48, duration: 0.9, ease: "power2.in" }, 0)
        .to(content.current, { opacity: 0, scale: 1.06, filter: "blur(8px)", duration: 0.5, ease: "power2.in" }, 0)
        .fromTo(el, { "--wr": "0px" }, { "--wr": `${cover}px`, duration: 1, ease: "power3.inOut" }, 0.45)
        .fromTo(
          ring.current,
          { left: x, top: y, width: 0, height: 0, opacity: 1 },
          { width: cover * 2, height: cover * 2, duration: 1, ease: "power3.inOut" },
          0.45,
        )
        // Animasi Beranda mulai saat lingkaran baru setengah terbuka, supaya terasa menyambung.
        .call(finishIntro, [], 0.8);
    };
    exitRef.current = exit;

    // Baris log muncul satu per satu; "ok" hanya setelah prosesnya benar-benar selesai.
    let revealed = 0;
    const revealNext = () => {
      revealed = Math.min(tasks.length, revealed + 1);
      if (revealed < tasks.length) timers.push(setTimeout(revealNext, red ? 0 : 260));
    };
    timers.push(setTimeout(revealNext, red ? 0 : 250));

    const paintCount = (value: number) => {
      const [h, t, o] = odometerDigits(value);
      [h, t, o].forEach((d, i) => {
        const strip = digits.current[i];
        if (strip) strip.style.transform = `translateY(${-d}em)`;
      });
      if (hundreds.current) hundreds.current.style.width = h ? "0.62em" : "0em";
      if (bar.current) bar.current.style.transform = `scaleX(${value / 100})`;
      if (head.current) head.current.style.left = `${value}%`;
    };

    let lastLog = "";
    const tick = (now: number) => {
      const target = loadProgress(done, tasks.length, now - start, minMs);
      const goal = now - start > MAX_MS ? 100 : target;
      shown = red ? goal : approach(shown, goal, now - last);
      last = now;
      paintCount(shown);
      const lines = tasks.slice(0, revealed).map((t, i) => ({ label: t.label, ok: resolved[i] }));
      const key = JSON.stringify(lines);
      if (key !== lastLog) {
        lastLog = key;
        setLog(lines);
      }
      if (shown >= 100 && revealed >= tasks.length) {
        setLog([...tasks.map((t) => ({ label: t.label, ok: true })), { label: DATA_LINE, ok: true }]);
        if (red) {
          timers.push(setTimeout(() => exit(), 0));
          return;
        }
        setReady(true);
        let left = AUTO_ENTER_S;
        const count = () => {
          left -= 1;
          setCountdown(left);
          if (left <= 0) exit();
          else timers.push(setTimeout(count, 1000));
        };
        timers.push(setTimeout(count, 1000));
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" && shown >= 100) exit();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (ready) enterBtn.current?.focus({ preventScroll: true });
  }, [ready]);

  // Nama "ter-decode" huruf demi huruf, lalu huruf menjauh saat didekati kursor (efek magnet).
  useEffect(() => {
    const el = root.current;
    if (!el || !isPreloading() || prefersReducedMotion()) return;
    const letters = Array.from(el.querySelectorAll<HTMLElement>("[data-letter]"));
    const scr = letters.map((l) => l.querySelector<HTMLElement>("[data-scr]")!);
    const finals = letters.map((l) => l.dataset.letter ?? "");
    const start = performance.now();
    let raf = 0;
    let lastSwap = 0;
    const decode = (now: number) => {
      const t = now - start;
      const swap = now - lastSwap > 55;
      if (swap) lastSwap = now;
      let pending = false;
      scr.forEach((s, i) => {
        if (t >= 380 + i * 55) {
          if (s.textContent !== finals[i]) s.textContent = finals[i];
        } else {
          pending = true;
          if (swap) s.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      });
      if (pending) raf = requestAnimationFrame(decode);
    };
    raf = requestAnimationFrame(decode);

    const { gsap } = getGsap();
    const movers = letters.map((l) => ({
      x: gsap.quickTo(l, "x", { duration: 0.5, ease: "power3.out" }),
      y: gsap.quickTo(l, "y", { duration: 0.5, ease: "power3.out" }),
    }));
    let centers: { x: number; y: number }[] = [];
    const measure = () => {
      centers = letters.map((l) => {
        const r = l.getBoundingClientRect();
        const x = Number(gsap.getProperty(l, "x")) || 0;
        const y = Number(gsap.getProperty(l, "y")) || 0;
        return { x: r.left + r.width / 2 - x, y: r.top + r.height / 2 - y };
      });
    };
    const R = 150;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!centers.length) measure();
      centers.forEach((c, i) => {
        const dx = c.x - e.clientX;
        const dy = c.y - e.clientY;
        const d = Math.hypot(dx, dy) || 1;
        const f = Math.max(0, 1 - d / R) * 22;
        movers[i].x((dx / d) * f);
        movers[i].y((dy / d) * f * 0.6);
      });
    };
    const onLeave = () => movers.forEach((m) => (m.x(0), m.y(0)));
    // Topeng naik dilepas setelah nama muncul, supaya huruf boleh bergeser keluar garis.
    const risen = setTimeout(() => {
      el.classList.add("pre-risen");
      measure();
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }, 1300);
    const onResize = () => (centers = []);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(risen);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  if (gone) return null;

  const words = profile.name.split(" ");
  let letterIndex = 0;
  return (
    <div
      ref={root}
      className="preloader fixed inset-0 z-[100] flex-col overflow-hidden bg-bg"
      style={{
        backgroundImage:
          "radial-gradient(60rem 40rem at 12% 8%, rgba(37,99,235,0.2), transparent 60%), radial-gradient(50rem 36rem at 88% 70%, rgba(59,130,246,0.14), transparent 60%)",
        maskImage:
          "radial-gradient(circle at var(--wx, 50%) var(--wy, 50%), transparent var(--wr, 0px), #000 calc(var(--wr, 0px) + 1px))",
        WebkitMaskImage:
          "radial-gradient(circle at var(--wx, 50%) var(--wy, 50%), transparent var(--wr, 0px), #000 calc(var(--wr, 0px) + 1px))",
      }}
    >
      <WarpField speed={speed.current} still={reduced} />

      <div ref={content} className="relative z-10 flex h-full flex-col justify-between">
        <div className="flex items-center justify-between px-5 pt-6 font-mono text-xs text-muted md:px-10">
          <span className="font-display text-base font-bold text-fg">
            FIKRI<span className="text-accent">.</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent shadow-[0_0_10px_#3b82f6]" />
            {ready ? "// siap" : "// memuat portofolio"}
          </span>
        </div>

        <div className="px-5 md:px-10">
          <p className="sr-only" aria-live="polite">
            {ready ? `Portofolio ${profile.name} siap. Tekan tombol Masuk.` : `Memuat portofolio ${profile.name}`}
          </p>
          <p
            aria-hidden
            className="font-display text-[clamp(3.4rem,17vw,5.5rem)] font-bold uppercase leading-[0.9] md:text-[clamp(2.6rem,10vw,8.5rem)]"
          >
            {words.map((w, wi) => (
              <span
                key={wi}
                className="pre-mask mr-[0.25em] block overflow-hidden pb-[0.06em] md:inline-block md:align-bottom"
              >
                <span data-pre-word className="pre-word inline-block" style={{ "--i": wi } as React.CSSProperties}>
                  {Array.from(w).map((ch) => {
                    const i = letterIndex++;
                    return (
                      <span key={i} data-letter={ch} className="relative inline-block">
                        <span className="invisible">{ch}</span>
                        <span data-scr className={`absolute inset-0 text-center ${wi > 0 ? "pre-grad" : ""}`}>
                          {ch}
                        </span>
                      </span>
                    );
                  })}
                </span>
              </span>
            ))}
          </p>
          <p aria-hidden className="pre-sub mt-4 font-mono text-sm text-muted">
            {"// fullstack software engineer"}
          </p>
        </div>

        <div className="px-5 pb-6 md:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            {/* Log proses gaya terminal */}
            <ul aria-hidden className="min-h-[6.5rem] space-y-1 font-mono text-[11px] text-muted md:text-xs">
              {log.map((l) => (
                <li key={l.label} className="pre-log flex gap-2">
                  <span className="text-accent">{">"}</span>
                  <span className="text-fg/80">{l.label}</span>
                  {l.label !== DATA_LINE && (
                    <span className={l.ok ? "text-emerald-400" : "pre-dots text-muted"}>{l.ok ? "ok" : "…"}</span>
                  )}
                </li>
              ))}
            </ul>

            <div className="flex items-end justify-between gap-6 md:justify-end">
              {ready && (
                <div className="pre-enter flex flex-col items-start gap-2 md:items-end">
                  <button
                    ref={enterBtn}
                    type="button"
                    onClick={(e) => (e.detail > 0 ? exitRef.current(e.clientX, e.clientY) : exitRef.current())}
                    className="group inline-flex min-h-12 items-center gap-3 rounded-full border border-accent/60 bg-accent-strong/20 px-6 font-display text-lg font-bold text-white shadow-[0_0_30px_rgba(59,130,246,0.45)] backdrop-blur transition-colors hover:bg-accent-strong/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  >
                    Masuk
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      aria-hidden
                      className="h-5 w-5 transition-transform group-hover:translate-x-1"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </button>
                  <span className="font-mono text-[11px] text-muted">
                    klik atau tekan Enter · otomatis dalam {countdown}
                  </span>
                </div>
              )}
              <div aria-hidden className="ml-auto flex items-end">
                <span className="flex font-display text-[clamp(3.5rem,12vw,9rem)] font-bold leading-none tabular-nums">
                  {[0, 1, 2].map((col) => (
                    <span
                      key={col}
                      ref={col === 0 ? hundreds : undefined}
                      className="inline-block h-[1em] transition-[width] duration-300 [overflow-x:visible] [overflow-y:clip]"
                      style={col === 0 ? { width: "0em" } : { width: "0.62em" }}
                    >
                      <span
                        ref={(n) => {
                          digits.current[col] = n;
                        }}
                        className="flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.2,0.75,0.2,1)]"
                      >
                        {Array.from({ length: 10 }, (_, d) => (
                          <span key={d} className="block h-[1em] text-center">
                            {d}
                          </span>
                        ))}
                      </span>
                    </span>
                  ))}
                </span>
                <span className="mb-2 ml-1 font-display text-[clamp(1.5rem,4vw,3rem)] font-bold text-accent">%</span>
              </div>
            </div>
          </div>
          <div aria-hidden className="relative mt-5 h-[3px] w-full rounded-full bg-white/10">
            <div
              ref={bar}
              className="h-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-accent-strong via-accent to-accent-soft shadow-[0_0_14px_rgba(59,130,246,0.9)]"
            />
            <span
              ref={head}
              className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_14px_4px_rgba(96,165,250,0.9)]"
              style={{ left: "0%" }}
            />
          </div>
        </div>
      </div>

      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-accent-soft opacity-0 shadow-[0_0_40px_8px_rgba(96,165,250,0.6)]"
      />
    </div>
  );
}
