import * as THREE from "three";
import { profile } from "@/data/profile";

export const CARD_W = 1.4;
export const CARD_H = 2.2;
const PX = 520; // piksel per unit
const W = Math.round(CARD_W * PX);
const H = Math.round(CARD_H * PX);

const C = {
  bg: "#0b1022",
  line: "#1c2440",
  fg: "#f1f5f9",
  muted: "#94a3b8",
  accent: "#3b82f6",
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
  ctx.fillStyle = "#050510";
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

/** Lebar pita tali (satuan 3D) dan panjang satu ulangan tulisan. */
export const STRAP_W = 0.24;
const STRAP_PX = 160;
const STRAP_TILE_PX = 760;
export const STRAP_TILE = (STRAP_W * STRAP_TILE_PX) / STRAP_PX;

/** Tekstur tali lanyard: pita hitam dengan logo bulat "F" dan nama, ditulis memanjang dan berulang. */
function strap(): THREE.CanvasTexture {
  const { display } = fonts();
  const canvas = document.createElement("canvas");
  canvas.width = STRAP_PX;
  canvas.height = STRAP_TILE_PX;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#0b0b0e";
  ctx.fillRect(0, 0, STRAP_PX, STRAP_TILE_PX);
  // Jahitan tipis di kedua tepi pita.
  ctx.strokeStyle = "rgba(255,255,255,0.14)";
  ctx.lineWidth = 2;
  ctx.setLineDash([10, 8]);
  for (const x of [12, STRAP_PX - 12]) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, STRAP_TILE_PX);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // Tulisan dibaca dari atas ke bawah (diputar 90° searah jarum jam).
  ctx.save();
  ctx.translate(STRAP_PX / 2, 0);
  ctx.rotate(Math.PI / 2);
  const cy = 0;
  const logoX = 90;
  ctx.strokeStyle = "#f1f5f9";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(logoX, cy, 30, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#f1f5f9";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `700 38px ${display}`;
  ctx.fillText("F", logoX, cy + 2);
  ctx.textAlign = "left";
  ctx.font = `700 50px ${display}`;
  ctx.fillText(profile.name.toUpperCase(), logoX + 56, cy + 3);
  ctx.restore();

  const t = toTexture(canvas);
  t.wrapS = THREE.ClampToEdgeWrapping;
  t.wrapT = THREE.RepeatWrapping;
  return t;
}

export async function makeCardTextures() {
  await document.fonts?.ready;
  return { front: await front(), back: back(), strap: strap() };
}
