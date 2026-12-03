import * as THREE from "three";
import { profile } from "@/data/profile";

export const CARD_W = 1.4;
export const CARD_H = 2.2;
const PX = 520; // piksel per unit
const W = Math.round(CARD_W * PX);
const H = Math.round(CARD_H * PX);

const C = {
  bg: "#17171a",
  line: "#2a2a2f",
  fg: "#ededed",
  muted: "#a1a1aa",
  accent: "#ff7a1a",
};

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function fonts() {
  const h1 = document.querySelector("h1");
  const display = h1 ? getComputedStyle(h1).fontFamily : "sans-serif";
  const mono = getComputedStyle(document.documentElement).getPropertyValue("--font-mono").trim() || "monospace";
  return { display, mono };
}

function toTexture(canvas: HTMLCanvasElement): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function slot(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "#0e0e10";
  roundRect(ctx, W / 2 - 70, 46, 140, 26, 13);
  ctx.fill();
}

async function front(): Promise<THREE.CanvasTexture> {
  const { display, mono } = fonts();
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, W, H);
  slot(ctx);

  const pad = 48;
  const photoY = 110;
  const photoH = Math.round((W - pad * 2) * 1.2);
  const photo = await loadImage(profile.photo);
  ctx.save();
  roundRect(ctx, pad, photoY, W - pad * 2, photoH, 28);
  ctx.clip();
  // object-fit: cover, rata atas
  const scale = (W - pad * 2) / photo.width;
  ctx.drawImage(photo, pad, photoY, photo.width * scale, photo.height * scale);
  ctx.restore();
  ctx.strokeStyle = C.accent;
  ctx.lineWidth = 4;
  roundRect(ctx, pad, photoY, W - pad * 2, photoH, 28);
  ctx.stroke();

  let y = photoY + photoH + 70;
  ctx.fillStyle = C.fg;
  ctx.font = `700 64px ${display}`;
  ctx.textBaseline = "alphabetic";
  const [first, ...rest] = profile.name.toUpperCase().split(" ");
  ctx.fillText(first, pad, y);
  y += 66;
  ctx.fillStyle = C.accent;
  ctx.fillText(rest.join(" "), pad, y);

  y += 56;
  ctx.fillStyle = C.muted;
  ctx.font = `400 26px ${mono}`;
  ctx.fillText(`// ${profile.role.toLowerCase()}`, pad, y);

  ctx.fillStyle = C.line;
  ctx.fillRect(pad, H - 96, W - pad * 2, 2);
  ctx.fillStyle = C.muted;
  ctx.font = `400 24px ${mono}`;
  ctx.fillText("Politeknik Caltex Riau · TI", pad, H - 52);
  ctx.fillStyle = C.accent;
  ctx.textAlign = "right";
  ctx.fillText("2026", W - pad, H - 52);
  return toTexture(canvas);
}

function back(): THREE.CanvasTexture {
  const { display, mono } = fonts();
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, W, H);
  // grid titik ala piksel
  ctx.fillStyle = C.line;
  for (let x = 36; x < W; x += 36) for (let y = 36; y < H; y += 36) ctx.fillRect(x - 2, y - 2, 4, 4);
  slot(ctx);
  ctx.textAlign = "center";
  ctx.fillStyle = C.fg;
  ctx.font = `700 260px ${display}`;
  ctx.fillText("F", W / 2 - 40, H / 2 + 80);
  ctx.fillStyle = C.accent;
  ctx.fillText(".", W / 2 + 90, H / 2 + 80);
  ctx.font = `400 28px ${mono}`;
  ctx.fillStyle = C.muted;
  ctx.fillText("github.com/fikrialhashif", W / 2, H - 120);
  ctx.fillStyle = C.accent;
  ctx.fillText("// tarik aku", W / 2, H - 70);
  return toTexture(canvas);
}

export async function makeCardTextures() {
  await document.fonts?.ready;
  return { front: await front(), back: back() };
}
