"use client";

import { useEffect, useRef, useState } from "react";
import { registerPlayer, reportPlaying, type Player } from "@/lib/sound";

/** Bagian kecil dari Spotify iFrame API yang dipakai. */
type EmbedController = {
  togglePlay: () => void;
  pause: () => void;
  resume: () => void;
  destroy: () => void;
  addListener: (ev: "playback_update", cb: (e: { data: { isPaused: boolean } }) => void) => void;
};
type IFrameAPI = {
  createController: (
    el: HTMLElement,
    opts: { uri: string; width: string; height: string },
    cb: (c: EmbedController) => void,
  ) => void;
};
declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: IFrameAPI) => void;
  }
}

const API_SRC = "https://open.spotify.com/embed/iframe-api/v1";
const TIMEOUT_MS = 8000;
let apiPromise: Promise<IFrameAPI> | null = null;

function loadApi(): Promise<IFrameAPI> {
  apiPromise ??= new Promise<IFrameAPI>((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("timeout")), TIMEOUT_MS);
    window.onSpotifyIframeApiReady = (api) => {
      clearTimeout(t);
      resolve(api);
    };
    const s = document.createElement("script");
    s.src = API_SRC;
    s.async = true;
    s.onerror = () => {
      clearTimeout(t);
      reject(new Error("load"));
    };
    document.body.appendChild(s);
  }).catch((e) => {
    apiPromise = null;
    throw e;
  });
  return apiPromise;
}

const FRAME = "h-[352px] w-full rounded-2xl border-0 bg-[#121212]";

/**
 * Pemutar playlist Spotify yang terhubung ke tombol suara di navbar.
 * HTML awal berisi iframe embed biasa (tetap jalan tanpa JavaScript). Setelah halaman aktif,
 * iframe diganti pemutar dari Spotify iFrame API supaya bisa dijeda/dilanjutkan oleh tombol suara.
 * Bila API gagal dimuat, iframe biasa tetap dipakai (hanya tanpa kendali dari tombol suara).
 */
export function SpotifyPlayer({ uri, embed, title }: { uri: string | null; embed: string; title: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [controlled, setControlled] = useState(false);

  useEffect(() => {
    if (!uri) return;
    let cancelled = false;
    let controller: EmbedController | null = null;
    let unregister = () => {};
    loadApi()
      .then((api) => {
        if (cancelled || !host.current) return;
        // Elemen ini diganti iframe oleh Spotify, jadi dibuat di luar kendali React.
        const el = document.createElement("div");
        host.current.replaceChildren(el);
        api.createController(el, { uri, width: "100%", height: "352" }, (c) => {
          if (cancelled) return c.destroy();
          controller = c;
          host.current?.querySelector("iframe")?.setAttribute("title", title);
          let playing = false;
          const player: Player = {
            pause: () => c.pause(),
            resume: () => c.resume(),
            toggle: () => c.togglePlay(),
            isPlaying: () => playing,
          };
          unregister = registerPlayer(player);
          c.addListener("playback_update", (e) => {
            playing = !e.data.isPaused;
            reportPlaying(player, playing);
          });
          setControlled(true);
        });
      })
      .catch(() => {
        /* tetap pakai iframe biasa */
      });
    return () => {
      cancelled = true;
      unregister();
      controller?.destroy();
    };
  }, [uri, title]);

  return (
    <div className="relative">
      {!controlled && (
        <iframe
          title={title}
          src={embed}
          loading="lazy"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          className={FRAME}
        />
      )}
      <div
        ref={host}
        className={controlled ? "h-[352px] overflow-hidden rounded-2xl bg-[#121212] [&_iframe]:rounded-2xl" : "absolute h-0 w-full overflow-hidden"}
        aria-hidden={controlled ? undefined : true}
      />
    </div>
  );
}
