import { profile } from "../src/data/profile";
import { projects } from "../src/data/projects";
import { missingFields } from "../src/lib/content";

let count = 0;
for (const p of projects) {
  const missing = missingFields(p);
  if (missing.length) {
    count++;
    console.log(`${p.slug}: ${missing.join(", ")}`);
  }
}
console.log(
  count
    ? `\n${count} proyek masih punya bagian kosong (disembunyikan di situs produksi).`
    : "Semua bagian proyek sudah terisi.",
);
if (!profile.spotifyPlaylist) console.log("profile.spotifyPlaylist kosong: bagian playlist Spotify disembunyikan.");
