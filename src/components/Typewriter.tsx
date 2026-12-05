"use client";

import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/canUse3D";
import { afterIntro } from "@/lib/intro";

const TYPE_MS = 70;
const DELETE_MS = 35;
const HOLD_MS = 1600;

/**
 * Mengetik lalu menghapus beberapa frasa bergantian. Pembaca layar mendapat semua frasa sekaligus
 * lewat teks tersembunyi; tanpa JS atau dengan reduced motion frasa pertama tampil diam.
 */
export function Typewriter({ phrases, className }: { phrases: string[]; className?: string }) {
  const [text, setText] = useState(phrases[0]);

  useEffect(() => {
    if (prefersReducedMotion() || phrases.length < 2) return;
    let timer = 0;
    let i = 0;
    let n = phrases[0].length;
    let deleting = true;
    const step = () => {
      if (deleting) {
        n--;
        if (n <= 0) {
          deleting = false;
          i = (i + 1) % phrases.length;
          n = 0;
        }
      } else {
        n++;
      }
      const current = phrases[i];
      setText(current.slice(0, Math.max(0, n)));
      let wait = deleting ? DELETE_MS : TYPE_MS;
      if (!deleting && n >= current.length) {
        deleting = true;
        wait = HOLD_MS;
      }
      timer = window.setTimeout(step, wait);
    };
    const cancel = afterIntro(() => {
      timer = window.setTimeout(step, HOLD_MS + 600);
    });
    return () => {
      cancel();
      clearTimeout(timer);
    };
  }, [phrases]);

  return (
    <span className={className}>
      <span className="sr-only">{phrases.join(", ")}</span>
      <span aria-hidden>{text}</span>
      <span aria-hidden className="caret ml-0.5 inline-block w-[2px] self-stretch bg-accent-soft">
        &nbsp;
      </span>
    </span>
  );
}
