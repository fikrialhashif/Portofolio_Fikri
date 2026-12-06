"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import type { Logo } from "@/data/types";

export type ImageCard = {
  title: string;
  /** Baris kecil di atas judul, mis. "Certification · 14 Jul 2025". */
  label: string;
  lines?: string[];
  /** Baris paling bawah bergaya mono, mis. nomor sertifikat. */
  mono?: string;
  image?: Logo;
};

/**
 * Kartu dengan gambar pratinjau (sertifikat, dokumentasi organisasi). Diklik: gambar penuh terbuka
 * di dialog (Escape, tombol tutup, atau klik di luar gambar menutupnya).
 * `fit` "contain" untuk dokumen agar utuh, "cover" untuk foto agar memenuhi kotak.
 */
export function ImageCardGallery({
  items,
  icon,
  kind,
  fit = "contain",
}: {
  items: ImageCard[];
  icon: ReactNode;
  /** Kata untuk label tombol pembaca layar, mis. "sertifikat" atau "dokumentasi". */
  kind: string;
  fit?: "contain" | "cover";
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<ImageCard | null>(null);

  const open = (c: ImageCard) => {
    setActive(c);
    dialog.current?.showModal?.();
  };
  const close = () => dialog.current?.close?.();

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2">
        {items.map((c) => (
          <li key={c.title} className="glass group overflow-hidden rounded-2xl border border-line">
            {c.image ? (
              <button
                type="button"
                onClick={() => open(c)}
                aria-label={`Lihat ${kind} ${c.title}`}
                className="relative block aspect-[3/2] w-full overflow-hidden bg-white/[0.04] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
              >
                <Image
                  src={c.image.src}
                  width={c.image.width}
                  height={c.image.height}
                  alt=""
                  sizes="(min-width: 640px) 34rem, 100vw"
                  className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.04] ${
                    fit === "cover" ? "object-cover" : "object-contain p-3"
                  }`}
                />
                <span className="absolute bottom-3 right-3 rounded-full border border-white/15 bg-bg/80 px-3 py-1 font-mono text-[11px] text-fg opacity-75 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
                  view ↗
                </span>
              </button>
            ) : null}
            <div className="flex gap-4 p-5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent-soft">
                {icon}
              </span>
              <span>
                <span className="font-mono text-[11px] uppercase text-muted">{c.label}</span>
                <span className="block font-semibold">{c.title}</span>
                {c.lines?.map((l) => (
                  <span key={l} className="block text-sm text-muted">
                    {l}
                  </span>
                ))}
                {c.mono && <span className="block font-mono text-[11px] text-muted">{c.mono}</span>}
              </span>
            </div>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={active ? `${kind} ${active.title}` : kind}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onClose={() => setActive(null)}
        className="m-auto max-h-[92vh] max-w-[min(92vw,64rem)] overflow-visible bg-transparent p-0 backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        {active?.image && (
          <figure className="relative">
            <Image
              src={active.image.src}
              width={active.image.width}
              height={active.image.height}
              alt={`${kind[0].toUpperCase()}${kind.slice(1)} ${active.title}${active.lines?.[0] ? `, ${active.lines[0]}` : ""}`}
              className="h-auto max-h-[82vh] w-auto rounded-xl object-contain shadow-2xl"
            />
            <figcaption className="mt-3 text-center text-sm text-fg">
              {active.title}
              {active.lines?.[0] && <span className="text-muted"> · {active.lines[0]}</span>}
            </figcaption>
            <button
              type="button"
              onClick={close}
              aria-label="Tutup"
              className="absolute -right-3 -top-3 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-bg text-lg text-fg hover:border-accent"
            >
              ×
            </button>
          </figure>
        )}
      </dialog>
    </>
  );
}
