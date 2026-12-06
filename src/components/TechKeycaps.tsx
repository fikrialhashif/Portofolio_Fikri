"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { MOTION_OK, canAnimate, getGsap } from "@/lib/gsap";
import { playKey } from "@/lib/sound";
import { TECH_ICONS } from "@/lib/techIcons";

type Group = { group: string; items: string[] };
/** Warna set keycap per baris, seperti keycap custom. */
const TONES = ["slate", "navy", "accent", "ice"] as const;

/**
 * Tech Stack berupa keycap lepas (tanpa casing). Tiap teknologi satu keycap (logo + nama).
 * - Ditekan dengan mouse/sentuhan/Enter/Spasi: keycap turun dan berbunyi seperti blue switch.
 * - Mengetik huruf awal di keyboard fisik menekan keycap yang cocok (mis. "r" = React),
 *   selama bagian ini terlihat dan fokus tidak sedang di kolom isian.
 * - Baris bertingkat seperti keyboard sungguhan di atas casing 3D (miring halus mengikuti kursor,
 *   lampu bawah RGB), tiap baris punya warna keycap sendiri, keycap miring 3D dengan kilau dan
 *   logo yang "melayang" mengikuti kursor, lampu tiap switch berwarna logo, dan berjatuhan masuk
 *   saat pertama terlihat (GSAP). Semua gerak mati saat reduced motion.
 */
export function TechKeycaps({ groups }: { groups: Group[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [down, setDown] = useState<Set<string>>(() => new Set());
  const downRef = useRef(down);
  downRef.current = down;
  const visible = useRef(true);

  const press = useCallback((names: string[]) => {
    const fresh = names.filter((n) => !downRef.current.has(n));
    if (!fresh.length) return;
    playKey("down");
    setDown((d) => new Set([...d, ...fresh]));
  }, []);
  const release = useCallback((names: string[]) => {
    const held = names.filter((n) => downRef.current.has(n));
    if (!held.length) return;
    playKey("up");
    setDown((d) => {
      const next = new Set(d);
      held.forEach((n) => next.delete(n));
      return next;
    });
  }, []);

  // Ketik huruf awal untuk menekan keycap.
  useEffect(() => {
    const all = groups.flatMap((g) => g.items);
    const match = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1) return [];
      const t = e.target as HTMLElement | null;
      if (t?.closest?.("input, textarea, select, [contenteditable=true]")) return [];
      if (!visible.current || root.current?.closest("[hidden]")) return [];
      const k = e.key.toLowerCase();
      return all.filter((n) => n.toLowerCase().startsWith(k));
    };
    const onDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const m = match(e);
      if (m.length) press(m);
    };
    const onUp = (e: KeyboardEvent) => {
      const m = match(e);
      if (m.length) release(m);
    };
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
    };
  }, [groups, press, release]);

  // Terlihat di layar? Dipakai untuk pintasan huruf dan animasi masuk (sekali).
  useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    visible.current = false;
    let played = false;
    const io = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
      if (!entry.isIntersecting || played) return;
      played = true;
      if (!canAnimate() || !window.matchMedia(MOTION_OK).matches) return;
      const { gsap } = getGsap();
      gsap.from(el.querySelectorAll("[data-keycap]"), {
        y: -90,
        opacity: 0,
        rotation: () => gsap.utils.random(-25, 25),
        duration: 0.9,
        ease: "bounce.out",
        stagger: { each: 0.05, from: "random" },
        clearProps: "opacity,transform",
      });
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Casing miring halus mengikuti kursor (diperhalus dengan lerp per frame).
  const scene = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = scene.current;
    if (!el || typeof window.matchMedia !== "function") return;
    if (!window.matchMedia(MOTION_OK).matches || !window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches) return;
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let raf = 0;
    const tick = () => {
      cur.x += (target.x - cur.x) * 0.08;
      cur.y += (target.y - cur.y) * 0.08;
      el.style.setProperty("--dx", cur.x.toFixed(4));
      el.style.setProperty("--dy", cur.y.toFixed(4));
      raf = Math.abs(target.x - cur.x) + Math.abs(target.y - cur.y) > 0.0005 ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const move = (e: globalThis.PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.x = Math.max(-0.5, Math.min(0.5, (e.clientX - r.left) / r.width - 0.5));
      target.y = Math.max(-0.5, Math.min(0.5, (e.clientY - r.top) / r.height - 0.5));
      kick();
    };
    const leave = () => {
      target.x = 0;
      target.y = 0;
      kick();
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  const offsets = groups.map((_, r) => groups.slice(0, r).reduce((a, g) => a + g.items.length, 0));
  return (
    <div ref={root} className="mx-auto w-full lg:w-fit">
      <p lang="en" className="mb-8 text-center font-mono text-xs text-muted sm:mb-10">
        <span className="hint-hover">{"// press a key · or type its first letter"}</span>
        <span className="hint-touch">{"// tap a key"}</span>
      </p>
      <div ref={scene} className="kb-scene">
        <span aria-hidden className="kb-underglow" />
        <div className="kb-deck">
          {["left-3 top-3", "right-3 top-3", "bottom-3 left-3", "bottom-3 right-3"].map((pos) => (
            <span key={pos} aria-hidden className={`kb-screw ${pos}`} />
          ))}
          <div aria-hidden className="kb-badge">
            <span className="kb-led" />
            <span className="kb-led" />
            <span className="kb-led" />
          </div>
          <div className="kb-plate space-y-6 lg:space-y-7">
            {groups.map((g, row) => (
              <div key={g.group} style={{ "--row": row } as CSSProperties} className="keycap-row">
                <h3 className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-accent-soft">
                  <span>{g.group}</span>
                  <span aria-hidden className="h-px w-10 bg-gradient-to-r from-accent/60 to-transparent" />
                </h3>
                <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:flex lg:gap-3.5">
                  {g.items.map((name, i) => (
                    <li key={name}>
                      <Keycap
                        name={name}
                        index={offsets[row] + i}
                        tone={TONES[row % TONES.length]}
                        down={down.has(name)}
                        onPress={() => press([name])}
                        onRelease={() => release([name])}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Keycap({
  name,
  index,
  tone,
  down,
  onPress,
  onRelease,
}: {
  name: string;
  index: number;
  tone: (typeof TONES)[number];
  down: boolean;
  onPress: () => void;
  onRelease: () => void;
}) {
  const icon = TECH_ICONS[name];

  // Miring 3D, kilau, dan logo melayang mengikuti posisi kursor di atas keycap.
  const VARS = ["--rx", "--ry", "--px", "--py", "--mx", "--my"];
  const tilt = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    const st = e.currentTarget.style;
    st.setProperty("--ry", `${x * 24}deg`);
    st.setProperty("--rx", `${-y * 24}deg`);
    st.setProperty("--px", x.toFixed(3));
    st.setProperty("--py", y.toFixed(3));
    st.setProperty("--mx", `${(x + 0.5) * 100}%`);
    st.setProperty("--my", `${(y + 0.5) * 100}%`);
  };
  const untilt = (e: PointerEvent<HTMLButtonElement>) => {
    VARS.forEach((v) => e.currentTarget.style.removeProperty(v));
  };

  return (
    <button
      type="button"
      data-keycap
      data-tone={tone}
      data-down={down || undefined}
      className="keycap"
      style={{ ...(icon ? { "--brand": icon.color } : {}), "--i": index } as CSSProperties}
      onPointerMove={tilt}
      onPointerLeave={(e) => {
        untilt(e);
        onRelease();
      }}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        onPress();
      }}
      onPointerUp={onRelease}
      onPointerCancel={onRelease}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && !e.repeat) {
          e.preventDefault();
          onPress();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === "Enter" || e.key === " ") onRelease();
      }}
      onBlur={onRelease}
    >
      <span aria-hidden className="keycap-light" />
      <span className="keycap-body">
        <span className="keycap-top">
          <span aria-hidden className="keycap-sheen" />
          {icon && (
            <svg
              viewBox="0 0 24 24"
              aria-hidden
              className="keycap-logo h-8 w-8 sm:h-9 sm:w-9"
              {...(icon.stroke
                ? { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" }
                : { fill: "currentColor" })}
            >
              <path d={icon.path} />
            </svg>
          )}
          <span className="keycap-legend">{name}</span>
        </span>
      </span>
    </button>
  );
}
