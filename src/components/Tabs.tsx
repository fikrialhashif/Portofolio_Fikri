"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";

/** Event untuk membuka tab dari luar (mis. folder di "Tentang saya"): detail { group, key }. */
export const TAB_SELECT_EVENT = "tabs:select";
export function requestTab(group: string, key: string) {
  window.dispatchEvent(new CustomEvent(TAB_SELECT_EVENT, { detail: { group, key } }));
}

export type TabItem = { key: string; label: string; icon?: React.ReactNode; count?: number; content: React.ReactNode };

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Tab yang bisa dipakai dengan mouse, sentuhan, dan keyboard (panah kiri/kanan, Home, End).
 * Sebelum JavaScript berjalan semua panel tampil berurutan, jadi isinya tetap terbaca tanpa JS.
 */
export function Tabs({ items, label, group }: { items: TabItem[]; label: string; group?: string }) {
  const base = useId();
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const pill = useRef<HTMLSpanElement>(null);

  useEffect(() => setReady(true), []);

  useEffect(() => {
    if (!group) return;
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ group: string; key: string }>).detail;
      if (d?.group !== group) return;
      const i = items.findIndex((t) => t.key === d.key);
      if (i >= 0) setActive(i);
    };
    window.addEventListener(TAB_SELECT_EVENT, on);
    return () => window.removeEventListener(TAB_SELECT_EVENT, on);
  }, [group, items]);

  useIsoLayoutEffect(() => {
    const t = tabs.current[active];
    const p = pill.current;
    if (!t || !p) return;
    p.style.width = `${t.offsetWidth}px`;
    p.style.transform = `translateX(${t.offsetLeft}px)`;
  }, [active, ready]);

  const select = (i: number) => {
    const n = (i + items.length) % items.length;
    setActive(n);
    tabs.current[n]?.focus();
    tabs.current[n]?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
  };

  return (
    <div>
      <div className="-mx-5 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0">
        <div
          role="tablist"
          aria-label={label}
          className="glass relative mx-auto flex w-max rounded-2xl border border-line p-1"
          onKeyDown={(e) => {
            const keys: Record<string, number> = {
              ArrowRight: active + 1,
              ArrowLeft: active - 1,
              Home: 0,
              End: items.length - 1,
            };
            if (e.key in keys) {
              e.preventDefault();
              select(keys[e.key]);
            }
          }}
        >
          <span
            ref={pill}
            aria-hidden
            className="absolute left-0 top-1 h-[calc(100%-0.5rem)] rounded-xl bg-accent-strong shadow-[0_0_24px_rgba(37,99,235,0.5)] transition-[transform,width] duration-500 ease-[cubic-bezier(0.2,0.75,0.2,1)] motion-reduce:transition-none"
          />
          {items.map((t, i) => (
            <button
              key={t.key}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${base}-tab-${t.key}`}
              aria-selected={active === i}
              aria-controls={`${base}-panel-${t.key}`}
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              className={`relative inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-xl px-4 text-sm font-medium transition-colors ${
                active === i ? "text-white" : "text-muted hover:text-fg"
              }`}
            >
              {t.icon && (
                <span aria-hidden className={active === i ? "text-white" : "text-accent-soft"}>
                  {t.icon}
                </span>
              )}
              {t.label}
              {t.count !== undefined && (
                <span
                  className={`rounded-md px-1.5 font-mono text-[11px] ${active === i ? "bg-white/20" : "bg-white/5"}`}
                >
                  {t.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {items.map((t, i) => (
        <div
          key={t.key}
          role="tabpanel"
          id={`${base}-panel-${t.key}`}
          aria-labelledby={`${base}-tab-${t.key}`}
          hidden={ready && active !== i}
          tabIndex={0}
          className={`mt-8 outline-none ${ready ? "tab-in" : ""}`}
        >
          {t.content}
        </div>
      ))}
    </div>
  );
}
