"use client";

import { useState, type CSSProperties } from "react";
import { playKey } from "@/lib/sound";
import { TECH_ICONS } from "@/lib/techIcons";

type Group = { group: string; items: string[] };

/**
 * Tech Stack bergaya keyboard mechanical: tiap teknologi satu keycap (logo + nama).
 * Ditekan dengan mouse, sentuhan, atau Enter/Spasi: keycap turun dan berbunyi seperti switch.
 * Tiap baris diawali keycap lebar berisi nama grup, seperti tombol modifier.
 */
export function TechKeyboard({ groups }: { groups: Group[] }) {
  return (
    <div className="relative mx-auto w-full sm:w-fit">
      {/* Cahaya RGB samar di bawah keyboard. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-6 -bottom-6 top-1/3 rounded-[3rem] bg-[radial-gradient(60%_60%_at_50%_60%,rgba(59,130,246,0.28),transparent_70%)] blur-2xl"
      />
      <div className="relative rounded-[1.75rem] border border-white/10 bg-gradient-to-b from-[#1a2133] to-[#0c1020] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_30px_60px_-30px_rgba(0,0,0,0.9)] sm:p-5">
        <div className="mb-3 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted sm:mb-4">
          <span>fikri · mk-11</span>
          <span className="flex items-center gap-1.5" aria-hidden>
            <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_#3b82f6]" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
          </span>
        </div>
        <div className="space-y-2.5 rounded-2xl bg-black/35 p-2.5 shadow-[inset_0_2px_10px_rgba(0,0,0,0.7)] sm:space-y-3 sm:p-4">
          {groups.map((g) => (
            <div key={g.group} className="grid grid-cols-3 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
              <span className="keycap keycap-mod" aria-hidden>
                <span className="keycap-top justify-end p-2 font-mono text-[10px] uppercase tracking-wider text-accent-soft sm:text-[11px]">
                  {g.group}
                </span>
              </span>
              <h3 className="sr-only">{g.group}</h3>
              <ul className="contents">
                {g.items.map((name) => (
                  <li key={name} className="contents">
                    <Keycap name={name} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Keycap({ name }: { name: string }) {
  const [down, setDown] = useState(false);
  const icon = TECH_ICONS[name];

  const press = () => {
    if (down) return;
    setDown(true);
    playKey("down");
  };
  const release = () => {
    if (!down) return;
    setDown(false);
    playKey("up");
  };

  return (
    <button
      type="button"
      data-keycap
      data-down={down || undefined}
      className="keycap"
      style={icon ? ({ "--brand": icon.color } as CSSProperties) : undefined}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        e.currentTarget.setPointerCapture?.(e.pointerId);
        press();
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && !e.repeat) {
          e.preventDefault();
          press();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === "Enter" || e.key === " ") release();
      }}
      onBlur={release}
    >
      <span className="keycap-top">
        {icon && (
          <svg
            viewBox="0 0 24 24"
            aria-hidden
            className="keycap-logo h-7 w-7 sm:h-8 sm:w-8"
            {...(icon.stroke
              ? { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" }
              : { fill: "currentColor" })}
          >
            <path d={icon.path} />
          </svg>
        )}
        <span className="mt-1.5 text-[11px] font-semibold leading-none text-fg/90 sm:text-xs">{name}</span>
      </span>
    </button>
  );
}
