"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

let registered = false;

/** GSAP + plugin, didaftarkan sekali di browser. */
export function getGsap() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    registered = true;
  }
  return { gsap, ScrollTrigger, SplitText };
}

/** Kondisi gsap.matchMedia: semua animasi GSAP hanya jalan tanpa reduced motion. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/** jsdom/SSR tidak punya matchMedia; di sana animasi dilewati dan konten tampil apa adanya. */
export const canAnimate = () => typeof window !== "undefined" && typeof window.matchMedia === "function";
