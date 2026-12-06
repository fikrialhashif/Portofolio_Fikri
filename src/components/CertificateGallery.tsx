"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Certification } from "@/data/types";
import { AwardIcon } from "./icons";

/**
 * Kartu sertifikat dengan gambar pratinjau. Diklik: gambar penuh terbuka di dialog
 * (Escape, tombol tutup, atau klik di luar gambar menutupnya).
 */
export function CertificateGallery({ items }: { items: Certification[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Certification | null>(null);

  const open = (c: Certification) => {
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
                aria-label={`Lihat sertifikat ${c.title}`}
                className="relative block aspect-[3/2] w-full overflow-hidden bg-white/[0.04] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
              >
                <Image
                  src={c.image.src}
                  width={c.image.width}
                  height={c.image.height}
                  alt=""
                  sizes="(min-width: 640px) 34rem, 100vw"
                  className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute bottom-3 right-3 rounded-full border border-white/15 bg-bg/80 px-3 py-1 font-mono text-[11px] text-fg opacity-75 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
                  view ↗
                </span>
              </button>
            ) : null}
            <div className="flex gap-4 p-5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent-soft">
                <AwardIcon />
              </span>
              <span>
                <span className="font-mono text-[11px] uppercase text-muted">Certification · {c.date}</span>
                <span className="block font-semibold">{c.title}</span>
                <span className="block text-sm text-muted">{c.issuer}</span>
                {c.credentialId && <span className="block font-mono text-[11px] text-muted">ID {c.credentialId}</span>}
              </span>
            </div>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={active ? `Sertifikat ${active.title}` : "Sertifikat"}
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
              alt={`Sertifikat ${active.title}, ${active.issuer}`}
              className="h-auto max-h-[82vh] w-auto rounded-xl object-contain shadow-2xl"
            />
            <figcaption className="mt-3 text-center text-sm text-fg">
              {active.title} · <span className="text-muted">{active.issuer}</span>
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
