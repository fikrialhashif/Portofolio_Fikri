"use client";

import { useEffect, useState } from "react";
import { audioSupported, startAmbient, stopAmbient } from "@/lib/ambient";
import { VolumeIcon, VolumeOffIcon } from "./icons";

/** Tombol bulat di navbar untuk menyalakan/mematikan musik latar ambient. Mati secara bawaan. */
export function SoundToggle() {
  const [on, setOn] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    setSupported(audioSupported());
    return () => stopAmbient();
  }, []);

  const toggle = () => {
    if (on) {
      stopAmbient();
      setOn(false);
    } else if (startAmbient()) {
      setOn(true);
    }
  };

  if (!supported) return null;
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? "Matikan musik latar" : "Nyalakan musik latar"}
      title={on ? "Matikan musik latar" : "Nyalakan musik latar"}
      className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-colors md:h-11 md:w-11 ${
        on
          ? "border-accent/60 bg-accent-strong/25 text-white shadow-[0_0_18px_rgba(59,130,246,0.45)]"
          : "border-white/15 bg-white/[0.04] text-fg/80 hover:bg-white/10 hover:text-white"
      }`}
    >
      {on ? <VolumeIcon className="h-[18px] w-[18px]" /> : <VolumeOffIcon className="h-[18px] w-[18px]" />}
    </button>
  );
}
