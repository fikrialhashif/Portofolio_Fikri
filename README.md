# Portofolio Fikri Al Hashif

Website portofolio pribadi untuk melamar kerja sebagai Fullstack Software Engineer.

**Situs:** https://portofolio-fikrialhashif.vercel.app/

Dibangun dengan Next.js (App Router), TypeScript, dan Tailwind CSS. Semua halaman dibuat statis, jadi cepat dan siap di-deploy ke Vercel.

## Menjalankan di komputer sendiri

Butuh Node.js 20 atau lebih baru.

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

Perintah lain (verifikasi situs: `node scripts/verify.cjs [url]`, default http://localhost:3000):

| Perintah | Fungsi |
|---|---|
| `npm run build` | Membuat versi produksi (cek sebelum deploy) |
| `npm start` | Menjalankan hasil build |
| `npm test` | Menjalankan tes |
| `npm run lint` / `npm run typecheck` | Cek kualitas kode |
| `npm run check:content` | Menampilkan bagian proyek yang masih kosong |

## Mengubah isi

Semua teks ada di dua file. Kamu tidak perlu menyentuh file lain.

- **`src/data/profile.ts`**: nama, tagline, "Tentang saya", kontak, pendidikan, pengalaman, keahlian, sertifikasi, organisasi, dan proyek kampus.
- **`src/data/projects.ts`**: semua proyek magang. Urutan di file = urutan tampil. Hanya satu proyek boleh punya `featured: true`.

### Field proyek

| Field | Wajib | Tampil sebagai |
|---|---|---|
| `slug` | ya | Alamat halaman: `/proyek/<slug>`. Huruf kecil dan tanda `-` saja |
| `title`, `summary`, `role`, `stack` | ya | Judul, satu kalimat fungsi, peranmu, daftar teknologi |
| `status` | tidak | Badge, mis. `"Uji coba"` |
| `problem` | tidak | Bagian **Masalah** |
| `features` | tidak | Bagian **Fitur** (daftar) |
| `challenge` + `solution` | tidak | Bagian **Tantangan & solusi** |
| `result` | tidak | Bagian **Hasil** |

**Field yang kosong:**
- Di `npm run dev`, bagian yang kosong tampil sebagai kotak oranye bertuliskan `[PLACEHOLDER: …]`, supaya kamu tahu apa yang belum diisi.
- Di situs yang sudah di-deploy, bagian kosong **otomatis disembunyikan**. HRD tidak akan pernah melihat kata "placeholder".

Jalankan `npm run check:content` untuk melihat daftar bagian yang masih kosong. Jangan isi dengan cerita atau angka yang tidak benar.

### Tanggal magang

Tanggal ditulis dengan format `yyyy-mm-dd` di `experiences`. Teks "Agu 2026 – Sekarang" otomatis berubah menjadi "Agu – Des 2026" setelah tanggal selesai, tanpa perlu deploy ulang.

## Mengganti foto dan CV

- **Foto:** timpa `public/images/fikri.jpg`. Kalau rasio fotonya berbeda, sesuaikan juga `width` dan `height` di `src/components/sections/Hero.tsx`.
- **Foto kartu ID 3D:** kartu memakai `public/images/fikri-cutout.png` (foto tanpa latar). Kalau foto utama diganti, buat ulang dengan `python3 scripts/make-cutout.py public/images/fikri.jpg public/images/fikri-cutout.png pratinjau.png` (butuh `pip install pillow numpy`, foto harus berlatar polos terang), lalu cek `pratinjau.png`.
- **CV:** timpa `public/cv/CV-Fikri-Al-Hashif.pdf` dengan nama file yang sama persis.
  - **Hapus alamat rumah** sebelum mengunggah, karena siapa pun bisa mengunduh file ini. Kota saja sudah cukup.
  - Pastikan CV sudah mencantumkan **magang di PT Bumi Siak Pusako**.
  - Kalau file CV dihapus, tombol "Unduh CV" otomatis hilang.
  - Ada skrip bantu untuk menghapus alamat dari PDF: `python3 scripts/redact-cv.py cv-asli.pdf public/cv/CV-Fikri-Al-Hashif.pdf` (butuh `pip install pymupdf`; sesuaikan teks `ADDRESS` di skrip).

## Foto yang berganti saat disorot ("Tentang saya")

Saat kursor diarahkan ke foto di bagian "Tentang saya", foto kedua (`public/images/fikri-hover.jpg`) terlihat di dalam lingkaran lembut yang mengikuti kursor. Klik untuk membuka foto kedua penuh. Di HP, foto berganti saat diketuk.

- Untuk mengganti foto kedua, timpa `public/images/fikri-hover.jpg`, atau ubah `photoHover` di `src/data/profile.ts`.
- Kalau `photoHover` dihapus, yang tampil adalah versi komik oranye dari foto utama.
- Agar pergantiannya mulus, foto kedua harus **berukuran sama (800×1274)** dengan **posisi kepala dan bahu yang sama** seperti `fikri.jpg`.
- Jangan pakai gambar karakter berhak cipta (misalnya Spider-Man) atau foto orang lain.

## Playlist Spotify

Bagian "Teman ngoding." menampilkan playlist Spotify. Isi `spotifyPlaylist` di `src/data/profile.ts` dengan link playlist (di aplikasi Spotify: **Bagikan → Salin link playlist**), misalnya `spotifyPlaylist: "https://open.spotify.com/playlist/xxxx"`. Selama kosong, bagian ini disembunyikan di situs yang sudah di-deploy.

Tombol suara bulat di navbar adalah saklar semua suara situs: bunyi klik saat layar diketuk, dan pemutar playlist ini (lagu yang sedang berputar dijeda saat suara dimatikan, lalu dilanjutkan saat dinyalakan lagi). Pilihannya tersimpan di browser. Tombol bulat "Teman Ngoding" di kiri bawah memutar/menjeda playlist dari mana saja. Catatan: Spotify hanya memutar lagu penuh bila pengunjung sedang login Spotify di browser; tanpa login yang terdengar cuplikan 30 detik.

## Layar pembuka

Layar pembuka tampil sekali pada kunjungan pertama di setiap sesi browser. Isinya: langit bintang 3D yang bergeser mengikuti kursor, nama yang "ter-decode" dan menjauh saat didekati kursor, log proses yang benar-benar dimuat (font, foto, halaman, jumlah data), penghitung odometer, lalu halaman terbuka sendiri 1 detik setelah 100% (klik di mana saja atau Enter untuk langsung masuk). Saat masuk, bintang melesat (warp) lalu lingkaran membesar membuka halaman, diiringi efek suara warp. Catatan: browser baru mengizinkan suara setelah pengunjung pernah mengklik/mengetuk/menekan tombol, jadi pada kunjungan pertama efek suaranya hanya terdengar bila pengunjung sempat mengklik layar pembuka. Pengunjung yang mengaktifkan pengurangan animasi mendapat versi singkat tanpa efek. Tanpa JavaScript layar ini tidak muncul. Kodenya ada di `src/components/intro/`.

## Menambah screenshot proyek

Proyek magang adalah milik PT Bumi Siak Pusako. Sebelum menampilkan screenshot, potongan kode, atau detail internal:

1. **Minta izin perusahaan** terlebih dahulu.
2. Pakai **data dummy** saja: tanpa wajah, nama, lokasi, atau dokumen asli.

## Deploy ke Vercel

1. Push repo ini ke GitHub (sudah: `fikrialhashif/Portofolio_Fikri`).
2. Buka https://vercel.com/new dan login dengan akun GitHub.
3. Pilih **Import** pada repo `Portofolio_Fikri`.
4. Framework terdeteksi otomatis sebagai **Next.js**. Tidak ada pengaturan atau environment variable yang wajib. Klik **Deploy**.
5. Setelah selesai, kamu mendapat alamat seperti `portofolio-fikri.vercel.app`. Nama ini bisa diganti di **Settings → Domains**.

Setiap kali kamu push ke branch utama (`main`), Vercel otomatis men-deploy ulang. Branch lain mendapat link preview sendiri.

### Kalau nanti punya domain sendiri

1. Tambahkan domain di **Vercel → Settings → Domains**.
2. Tambahkan environment variable `NEXT_PUBLIC_SITE_URL` dengan nilai `https://domainkamu.com` di **Settings → Environment Variables**, lalu deploy ulang. Ini memastikan preview link WhatsApp/LinkedIn dan sitemap memakai domain tersebut.

## Struktur singkat

```
src/
  app/            halaman (/, /proyek/[slug]), sitemap, robots, gambar preview
  components/     komponen tampilan dan bagian-bagian halaman utama
  data/           ← ISI WEBSITE: profile.ts, projects.ts
  lib/            logika kecil (tanggal, placeholder, CV, URL situs)
public/
  cv/             file CV
  images/         foto profil
scripts/          cek isi, redaksi CV, verifikasi akhir
```
