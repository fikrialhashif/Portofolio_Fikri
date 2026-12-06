"use client";

import { Link } from "next-view-transitions";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import type { Project } from "@/data/types";
import { MOTION_OK, canAnimate, getGsap } from "@/lib/gsap";
import { TECH_ICONS } from "@/lib/techIcons";
import { Magnetic } from "../Magnetic";
import { smoothScrollTo } from "../SmoothScroll";
import { Tilt } from "../Tilt";
import { PhoneScreen, SCREEN_ICONS, screenFor } from "./PhoneScreens";

const STEP = 320; // panjang scroll (px) per fitur saat dipin
const AUTO_MS = 4200; // ganti layar otomatis (tanpa pin)

/**
 * Proyek unggulan: teks di kiri, mockup HP (ilustrasi, data dummy) di kanan.
 * - Desktop: kartu menempel saat di-scroll dan layar HP berganti mengikuti scroll; fitur bisa diklik
 *   untuk melompat ke posisi scroll-nya.
 * - HP / layar pendek: layar berganti otomatis tiap beberapa detik selama terlihat; berhenti sejenak
 *   setelah fitur diketuk atau saat disorot.
 * - Reduced motion / tanpa JS: tanpa pin dan tanpa ganti otomatis; fitur tetap bisa diklik.
 */
export function FeaturedShowcase({ project }: { project: Project }) {
  const features = project.features ?? [];
  const n = features.length;
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(false);
  const root = useRef<HTMLElement>(null);
  const trigger = useRef<{ start: number; end: number } | null>(null);
  const pausedUntil = useRef(0);
  const hovering = useRef(false);
  const inView = useRef(false);

  // Pin + scrub (desktop) atau ganti otomatis (lainnya).
  useEffect(() => {
    const el = root.current;
    if (!el || !n || !canAnimate()) return;
    const { gsap, ScrollTrigger } = getGsap();
    const mm = gsap.matchMedia();
    mm.add(`${MOTION_OK} and (min-width: 1024px) and (min-height: 760px)`, () => {
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top 96px",
        end: `+=${n * STEP}`,
        pin: true,
        anticipatePin: 1,
        onUpdate: (self) => setActive(Math.min(n - 1, Math.floor(self.progress * n))),
      });
      trigger.current = st;
      return () => {
        trigger.current = null;
      };
    });
    mm.add(`${MOTION_OK} and (max-width: 1023px), ${MOTION_OK} and (max-height: 759px)`, () => {
      setAuto(true);
      const io = new IntersectionObserver(([e]) => (inView.current = e.isIntersecting), { threshold: 0.35 });
      io.observe(el);
      const id = window.setInterval(() => {
        if (!inView.current || hovering.current || Date.now() < pausedUntil.current) return;
        setActive((a) => (a + 1) % n);
      }, AUTO_MS);
      return () => {
        setAuto(false);
        io.disconnect();
        window.clearInterval(id);
      };
    });
    return () => mm.revert();
  }, [n]);

  const choose = useCallback(
    (i: number) => {
      const st = trigger.current;
      if (st) {
        smoothScrollTo(st.start + ((i + 0.5) / n) * (st.end - st.start));
        return;
      }
      pausedUntil.current = Date.now() + 9000;
      setActive(i);
    },
    [n],
  );

  const screen = screenFor(features[active] ?? "");

  return (
    <article
      ref={root}
      id="proyek-unggulan"
      className="glass relative overflow-hidden rounded-3xl border border-line p-6 md:p-10"
      onPointerEnter={() => (hovering.current = true)}
      onPointerLeave={() => (hovering.current = false)}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/20 blur-3xl"
      />
      <div className="relative grid gap-x-10 gap-y-8 lg:grid-cols-[1.2fr_1fr] lg:gap-y-6">
        <div className="lg:col-start-1">
          <div className="flex flex-wrap items-center gap-3">
            {project.status && (
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/50 bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
                <span className="relative flex h-2 w-2" aria-hidden>
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                {project.status}
              </span>
            )}
            <span className="font-mono text-xs text-muted">Internship · PT Bumi Siak Pusako</span>
          </div>
          <h3 className="mt-4 font-display text-3xl font-bold tracking-tight md:text-[2.6rem] md:leading-tight">{project.title}</h3>
          <p className="mt-3 text-muted">{project.summary}</p>
          <p className="mt-4 text-sm">
            <span className="font-mono text-xs text-accent">peran → </span>
            {project.role}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tech stack">
            {project.stack.map((s) => {
              const icon = TECH_ICONS[s];
              return (
                <li
                  key={s}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-bg/50 px-2.5 py-1.5 font-mono text-xs transition-colors hover:border-accent/60"
                >
                  {icon && (
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden
                      className="h-3.5 w-3.5"
                      style={{ color: icon.color }}
                      {...(icon.stroke
                        ? { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }
                        : { fill: "currentColor" })}
                    >
                      <path d={icon.path} />
                    </svg>
                  )}
                  {s}
                </li>
              );
            })}
          </ul>
        </div>

        {n > 0 && (
          <div className="relative mx-auto w-full max-w-[15.5rem] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-6 bottom-0 top-10 rounded-full bg-accent/30 blur-3xl"
            />
            <Tilt>
              <div className="phone-float relative">
                <div className="relative mx-auto aspect-[9/18.5] w-full rounded-[2.6rem] border border-white/15 bg-[#05070f] p-[10px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9),inset_0_0_0_2px_#1b2236]">
                  <div aria-hidden className="relative h-full overflow-hidden rounded-[2rem] bg-[#0b1226] text-left">
                    <div className="relative z-10 flex items-center justify-between px-6 pt-3 text-[10px] font-semibold text-white">
                      <span>08:00</span>
                      <span className="absolute left-1/2 top-2 h-5 w-20 -translate-x-1/2 rounded-full bg-black" />
                      <span className="flex items-center gap-1">
                        <span className="flex items-end gap-px">
                          {[3, 5, 7, 9].map((h) => (
                            <span key={h} className="w-[3px] rounded-sm bg-white" style={{ height: h }} />
                          ))}
                        </span>
                        <span className="ml-1 h-2.5 w-5 rounded-[3px] border border-white/80 p-px">
                          <span className="block h-full w-3/4 rounded-[1px] bg-white" />
                        </span>
                      </span>
                    </div>
                    <div key={active} className="phone-screen absolute inset-0 pt-8" data-screen={screen}>
                      <PhoneScreen screen={screen} label={features[active] ?? ""} />
                    </div>
                  </div>
                </div>
              </div>
            </Tilt>
            <p className="mt-4 text-center font-mono text-[11px] text-muted">
              <span className="rounded-full border border-white/15 px-2 py-0.5">ilustrasi</span> · data contoh
            </p>
          </div>
        )}

        <div className="lg:col-start-1">
          {n > 0 && (
            <div>
              <p className="font-mono text-xs text-muted">{"// fitur · pilih untuk melihat"}</p>
              <ol className="mt-2 space-y-1">
                {features.map((f, i) => {
                  const Icon = SCREEN_ICONS[screenFor(f)];
                  const on = i === active;
                  return (
                    <li key={f}>
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => choose(i)}
                        className={`group relative flex w-full items-center gap-3 overflow-hidden rounded-xl border px-3 py-2 text-left text-sm transition-colors ${
                          on ? "border-accent/60 bg-accent/10 text-fg" : "border-transparent text-muted hover:bg-white/[0.04] hover:text-fg"
                        }`}
                      >
                        <span
                          className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg transition-colors ${
                            on ? "bg-accent-strong text-white" : "bg-white/5 text-accent-soft"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="font-mono text-[11px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                        <span className="flex-1">{f}</span>
                        {on && auto && (
                          <span
                            key={`${active}`}
                            aria-hidden
                            className="fx-progress absolute bottom-0 left-0 h-0.5 bg-accent"
                            style={{ "--auto": `${AUTO_MS}ms` } as CSSProperties}
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          )}

          <Magnetic>
            <Link
              href={`/proyek/${project.slug}`}
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-accent/50 bg-accent/10 px-5 font-semibold text-accent transition-colors hover:bg-accent-strong hover:text-white"
            >
              View project details <span aria-hidden>→</span>
            </Link>
          </Magnetic>
        </div>

      </div>
    </article>
  );
}
