import fs from "node:fs";
import path from "node:path";

export const CV_PUBLIC_PATH = "/cv/CV-Fikri-Al-Hashif.pdf";

/** Dipanggil saat build (server). Tombol Unduh CV hanya tampil jika file ada. */
export function isCvAvailable(publicDir: string = path.join(process.cwd(), "public")): boolean {
  return fs.existsSync(path.join(publicDir, CV_PUBLIC_PATH));
}
