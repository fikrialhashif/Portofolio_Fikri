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

/** Lubang tali di bagian atas kartu (satuan 3D, pusat diukur dari tepi atas). */
export const SLOT = { fromTop: 0.12, w: 0.34, h: 0.075 };

const INK = "#0b1640";
const PAPER = "#e9edf5";

/** Ukuran font terbesar (maks. `max`) agar teks muat di lebar `width`. */
function fitFont(ctx: CanvasRenderingContext2D, text: string, family: string, width: number, max: number) {
  let size = max;
  ctx.font = `700 ${size}px ${family}`;
  while (size > 12 && ctx.measureText(text).width > width) {
    size -= 2;
    ctx.font = `700 ${size}px ${family}`;
  }
  return size;
}

/**
 * Sisi depan kartu ala poster ID: label peran, judul besar, foto tanpa latar yang menumpuk di atas
 * judul, teks program studi vertikal, label nama, dan pita gelap "PORTFOLIO" di bawah.
 * Semua teks diambil dari data profil.
 */
async function front(): Promise<THREE.CanvasTexture> {
  const { display, mono } = fonts();
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;

  // Badan kartu gelap; poster terang di dalamnya. Bagian atas gelap memuat lubang tali.
  ctx.fillStyle = "#0d0f17";
  ctx.fillRect(0, 0, W, H);
  const x0 = 26;
  const y0 = 118;
  const pw = W - x0 * 2;
  const ph = H - y0 - 26;
  ctx.save();
  roundRect(ctx, x0, y0, pw, ph, 18);
  ctx.clip();
  ctx.fillStyle = PAPER;
  ctx.fillRect(x0, y0, pw, ph);
  // Grid halus seperti kertas milimeter.
  ctx.strokeStyle = "rgba(11,22,64,0.07)";
  ctx.lineWidth = 1;
  for (let x = x0; x < x0 + pw; x += 26) {
    ctx.beginPath();
    ctx.moveTo(x + 0.5, y0);
    ctx.lineTo(x + 0.5, y0 + ph);
    ctx.stroke();
  }
  for (let y = y0; y < y0 + ph; y += 26) {
    ctx.beginPath();
    ctx.moveTo(x0, y + 0.5);
    ctx.lineTo(x0 + pw, y + 0.5);
    ctx.stroke();
  }

  // Baris atas: label peran dan nama kampus.
  const role = profile.role.split(" ");
  const label = (role.length > 1 ? role[role.length - 2] : role[0]).toUpperCase(); // "SOFTWARE"
  const headline = role[role.length - 1].toUpperCase(); // "ENGINEER"
  ctx.font = `700 30px ${display}`;
  const lw = ctx.measureText(label).width + 36;
  ctx.fillStyle = INK;
  ctx.fillRect(x0 + 30, y0 + 28, lw, 46);
  ctx.fillStyle = PAPER;
  ctx.textBaseline = "middle";
  ctx.fillText(label, x0 + 48, y0 + 52);
  const school = profile.education[0]?.school.toUpperCase().split(" ") ?? [];
  ctx.fillStyle = INK;
  ctx.textAlign = "right";
  ctx.font = `700 22px ${display}`;
  ctx.fillText(school.slice(0, 1).join(" "), x0 + pw - 30, y0 + 40);
  ctx.fillText(school.slice(1).join(" "), x0 + pw - 30, y0 + 66);
  ctx.textAlign = "left";

  // Judul besar.
  const headSize = fitFont(ctx, headline, display, pw - 60, 170);
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = INK;
  ctx.fillText(headline, x0 + 30, y0 + 96 + headSize * 0.82);

  // Panel biru berbintang di belakang foto.
  const panel = { x: x0 + 30, y: y0 + 300, w: pw - 140, h: 520 };
  const grad = ctx.createLinearGradient(0, panel.y, 0, panel.y + panel.h);
  grad.addColorStop(0, "#0a1233");
  grad.addColorStop(1, "#16286b");
  ctx.fillStyle = grad;
  ctx.fillRect(panel.x, panel.y, panel.w, panel.h);
  ctx.fillStyle = "rgba(255,255,255,0.7)";
  for (let i = 0; i < 70; i++) {
    const sx = panel.x + ((i * 97) % panel.w);
    const sy = panel.y + ((i * 53 + (i % 7) * 31) % panel.h);
    ctx.fillRect(sx, sy, i % 5 === 0 ? 3 : 2, i % 5 === 0 ? 3 : 2);
  }

  // Garis bingkai tipis dengan titik di sudut.
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  const fx = x0 + 16;
  const fy = y0 + 96;
  const fw = pw - 32;
  const fh = panel.y + panel.h - fy + 12;
  ctx.strokeRect(fx, fy, fw, fh);
  ctx.fillStyle = INK;
  for (const [cx, cy] of [
    [fx, fy],
    [fx + fw, fy],
    [fx, fy + fh],
    [fx + fw, fy + fh],
  ])
    ctx.fillRect(cx - 5, cy - 5, 10, 10);

  // Foto tanpa latar: kepala menumpuk di atas judul, badan terpotong di bawah panel.
  const photo = await loadImage(profile.photoCutout ?? profile.photo);
  const pwid = panel.w + 60;
  const phei = (photo.height / photo.width) * pwid;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, y0, pw, panel.y + panel.h - y0);
  ctx.clip();
  ctx.drawImage(photo, panel.x + panel.w / 2 - pwid / 2, y0 + 105, pwid, phei);
  ctx.restore();

  // Program studi, ditulis vertikal di kolom kanan (dibaca dari bawah ke atas).
  const program = (profile.education[0]?.program.split(")").pop() ?? "").trim().toUpperCase();
  ctx.save();
  ctx.translate(x0 + pw - 52, panel.y + panel.h);
  ctx.rotate(-Math.PI / 2);
  fitFont(ctx, program, display, panel.h, 64);
  ctx.fillStyle = INK;
  ctx.textBaseline = "middle";
  ctx.fillText(program, 0, 0);
  ctx.restore();

  // Label nama.
  ctx.font = `700 30px ${display}`;
  const name = profile.name.toUpperCase();
  const nw = ctx.measureText(name).width + 40;
  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(panel.x + 14, panel.y + panel.h - 92, nw, 52);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.strokeRect(panel.x + 14, panel.y + panel.h - 92, nw, 52);
  ctx.fillStyle = INK;
  ctx.textBaseline = "middle";
  ctx.fillText(name, panel.x + 34, panel.y + panel.h - 65);

  // Pita gelap bawah.
  const band = panel.y + panel.h + 34;
  ctx.fillStyle = INK;
  ctx.fillRect(x0, band, pw, y0 + ph - band);
  const bandMid = band + (y0 + ph - band) / 2;
  fitFont(ctx, "PORTFOLIO", display, pw * 0.56, 84);
  ctx.fillStyle = "#f8fafc";
  ctx.textAlign = "left";
  ctx.fillText("PORTFOLIO", x0 + 30, bandMid + 4);
  const stack = ["Laravel · React", "Flutter"];
  ctx.font = `400 22px ${mono}`;
  ctx.fillStyle = "#93c5fd";
  ctx.textAlign = "right";
  ctx.fillText(stack[0], x0 + pw - 28, bandMid - 14);
  ctx.fillText(stack[1], x0 + pw - 28, bandMid + 18);
  ctx.restore();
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
