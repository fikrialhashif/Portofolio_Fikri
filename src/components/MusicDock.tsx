"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { MOTION_OK, canAnimate, getGsap } from "@/lib/gsap";
import { SERVER_PLAYBACK, getPlayback, subscribePlayback, togglePlaylist } from "@/lib/sound";

const getServer = () => SERVER_PLAYBACK;

/**
 * Pemutar musik melayang di pojok kiri bawah: putar/jeda playlist Spotify dari mana saja di halaman.
 * Terhubung dengan tombol suara di navbar. Bila pemutar Spotify belum/gagal dimuat, tombol membawa ke bagian playlist.
 */
export function MusicDock({ name }: { name: string }) {
  const { ready, playing } = useSyncExternalStore(subscribePlayback, getPlayback, getServer);
  const bars = useRef<HTMLSpanElement>(null);

  // Equalizer kecil yang bergerak saat lagu berputar (GSAP).
  useEffect(() => {
    const el = bars.current;
    if (!el || !canAnimate()) return;
    const { gsap } = getGsap();
    const items = Array.from(el.children);
    if (!playing || !window.matchMedia(MOTION_OK).matches) {
      gsap.to(items, { scaleY: 0.25, duration: 0.3, overwrite: true });
      return;
    }
    const tweens = items.map((b, i) =>
      gsap.to(b, {
        scaleY: () => 0.35 + Math.random() * 0.65,
        duration: 0.28 + i * 0.05,
        ease: "sine.inOut",
        repeat: -1,
        repeatRefresh: true,
        yoyo: true,
        overwrite: true,
      }),
    );
    return () => tweens.forEach((t) => t.kill());
  }, [playing]);

  const onClick = () => {
    if (togglePlaylist()) return;
    document.getElementById("musik")?.scrollIntoView?.({ behavior: "smooth" });
  };

  const label = playing ? "Jeda musik" : "Putar musik";
  const status = playing ? "Sedang diputar" : ready ? "Putar musik" : "Buka playlist";
  return (
    <div className="intro-late fixed bottom-4 left-4 z-40 md:bottom-6 md:left-6">
      <div
        className={`flex items-center gap-2 rounded-full border bg-[rgba(8,10,20,0.78)] p-1.5 pr-3 sm:gap-3 sm:pr-4 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.9)] backdrop-blur-md transition-colors ${
          playing ? "border-accent/50" : "border-white/15"
        }`}
      >
        <button
          type="button"
          onClick={onClick}
          aria-pressed={playing}
          aria-label={`${label}: playlist ${name}`}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent-strong text-white shadow-[0_0_18px_rgba(37,99,235,0.6)] transition-transform hover:scale-105 active:scale-95 md:h-12 md:w-12"
        >
          {playing ? (
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="h-5 w-5">
              <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="ml-0.5 h-5 w-5">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
        <span className="hidden leading-tight sm:block">
          <span className="block text-sm font-semibold text-white">{name}</span>
          <span className="block text-xs text-muted" aria-live="polite">
            {status}
          </span>
        </span>
        <span ref={bars} aria-hidden className="flex h-4 items-end gap-[3px]">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="h-full w-[3px] origin-bottom scale-y-25 rounded-full bg-accent-soft" />
          ))}
        </span>
      </div>
    </div>
  );
}
