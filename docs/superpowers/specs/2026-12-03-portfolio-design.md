# Desain: Website Portofolio Fikri Al Hashif

Tanggal: 2026-12-03 · Status: menunggu persetujuan

## 1. Tujuan dan alasan

Website portofolio pribadi untuk **melamar kerja sebagai Fullstack Software Engineer** di perusahaan teknologi.

- **Pembaca utama: HRD.** Dalam satu kali scroll harus langsung paham: siapa Fikri, statusnya (mahasiswa D4 aktif, lulus 2027), pengalaman magang, proyek, cara menghubungi, dan CV.
- **Pembaca kedua: tech lead / user.** Ingin tahu peran nyata Fikri di tiap proyek, stack, dan keputusan teknis. Ini dijawab di halaman detail proyek.
- Link website akan sering dibagikan lewat WhatsApp/LinkedIn, jadi **preview link per halaman** penting.

### Sasaran
- Pertanyaan umum HRD/tech lead terjawab tanpa harus bertanya ke Fikri.
- Cepat dimuat (tanpa layar loading), nyaman di HP, aksesibel (kontras, keyboard, reduced motion).
- Isi mudah diubah sendiri oleh Fikri lewat satu file data.

### Bukan sasaran
- Blog, CMS, panel admin, formulir kontak dengan backend, multi-bahasa, mode terang.

### Anti-sasaran (gagal meski "jalan")
- Ada pengalaman, angka, testimoni, klien, atau fitur yang dikarang.
- Ada screenshot/detail internal PT Bumi Siak Pusako tanpa izin, atau screenshot berisi data asli (wajah, nama, lokasi, dokumen).
- Animasi menghalangi membaca atau tidak menghormati `prefers-reduced-motion`.
- Pengunjung (HRD) melihat teks "placeholder" di situs produksi.

## 2. Batasan
- Wajib React, deploy ke Vercel.
- Kontras teks memenuhi WCAG AA; semua elemen interaktif bisa dipakai dengan keyboard dan punya focus ring yang terlihat.
- Responsif, prioritas HP (lebar 360–430 px), lalu desktop.
- Proyek magang bisa rahasia: **awal rilis tanpa screenshot proyek**. Field gambar opsional; README mengingatkan untuk minta izin perusahaan dan memakai data dummy.

## 3. Pendekatan (dipilih: A)

| | Pendekatan | Kelebihan | Kekurangan |
|---|---|---|---|
| **A ✅** | **Next.js (App Router), semua halaman statis (SSG)** | Metadata + gambar preview (OG) per proyek; integrasi Vercel paling mulus; `next/image` & `next/font` | Konsep framework sedikit lebih banyak |
| B | Vite + React + pra-render | Sesuai usulan awal brief | Alat pra-render Vite kurang matang, rawan rusak saat update |
| C | Vite + React SPA | Paling sederhana | Semua link punya preview sama; SEO halaman detail lemah |

Dipilih Fikri: **A**, karena preview link per proyek langsung membantu tujuan utama.

## 4. Yang sudah diputuskan Fikri

### Gaya visual
- **Gelap**, satu aksen **oranye**, animasi **ringan**.
- Arah: berpusat pada orang (nama sangat besar, kartu foto ala ID-card) dengan sentuhan teknis (label & tag monospace, mis. `// proyek unggulan`). Referensi Lanyard & Strata hanya inspirasi; tidak menyalin desain, aset, atau teks.
- **Foto**: foto formal (jas almamater biru, latar putih) sudah dikirim Fikri (`photo-fikri.jpg` di folder kerja sesi, disalin ke `public/images/` saat build), ditampilkan dalam kartu bersudut tumpul dengan garis tipis oranye.

### Data diri
- Nama: **Fikri Al Hashif** · Peran: **Fullstack Software Engineer**
- Pendidikan:
  - D4 Teknik Informatika, **Politeknik Caltex Riau**, Agustus 2023 – perkiraan lulus Agustus 2027 (mahasiswa aktif, semester 7).
  - **SMKN 5 Pekanbaru**, Teknik Komputer dan Jaringan (TKJ), lulus 2023.
- Pengalaman: **Software Engineer (Magang), PT Bumi Siak Pusako**, 18 Agustus 2026 – 18 Desember 2026. Ditampilkan sebagai "Agu 2026 – Sekarang" sampai tanggal selesai, lalu "Agu – Des 2026". *(Keputusan builder:)* HTML statis memakai tanggal saat build, dan skrip kecil di browser memperbarui teks setelah 18 Des 2026 tanpa perlu deploy ulang; tanpa JavaScript, teks dari build tetap masuk akal. Setelah magang selesai, baris di Pembuka menjadi "Software Engineer Intern @ PT Bumi Siak Pusako (Agu–Des 2026)".
- Kontak: email fikrialhashif17@gmail.com · GitHub https://github.com/fikrialhashif · LinkedIn https://www.linkedin.com/in/fikri-al-hashif-9a10973a3/
- Keahlian: Bahasa — PHP, JavaScript, Java, Kotlin, Python · Web — Laravel, React, Node.js, Tailwind, CSS · Mobile — Flutter. **Tanpa bar/persentase tingkat kemampuan** (itu angka karangan).

### Proyek (semua dikerjakan saat magang di PT Bumi Siak Pusako)

**Unggulan — Sistem Absensi Karyawan Mobile**
- Stack: Laravel, Flutter, OpenCV, push notification.
- Peran: pengembang aplikasi mobile Flutter.
- Fitur: absen dengan pengenalan wajah (OpenCV), validasi lokasi GPS, notifikasi realtime (push notification), absen offline, pengajuan cuti.
- Tantangan: proyek Flutter pertama; belajar framework sambil membangun aplikasi nyata.
- Solusi (kalimat usulan, disetujui untuk dipakai kecuali Fikri mengubah): "Saya mempelajari Flutter dari nol selama magang, memakai AI sebagai alat bantu belajar dan mempercepat pengembangan, lalu memahami dan menguji setiap bagian sebelum diintegrasikan dengan backend Laravel."
- Status/hasil: **tahap uji coba**, belum dipakai aktif oleh karyawan.

**Lainnya**

| Proyek | Fungsi | Peran Fikri | Stack |
|---|---|---|---|
| Sistem Monitoring Kontrak Lelang | Memantau kontrak lelang dari berbagai vendor | Backend | Laravel |
| Sistem SPD & DPD | Surat Perjalanan Dinas & Deklarasi Perjalanan Dinas | Frontend | React |
| Sistem Pengumpulan Media Kolektif | Mengumpulkan media (gambar & file) dari seluruh departemen | Backend | Laravel |
| Sistem Peminjaman Ruangan | Peminjaman aula & ruang rapat | Backend (Laravel) | Laravel + Flutter |
| Sistem TLHT | Tindak Lanjut Hasil Temuan audit | Frontend | React |
| Website Template for Future Project | Fondasi proyek berikutnya: RBAC, 2FA, backup, enkripsi upload (semua selesai) | Solo, fullstack | Laravel |

## 5. Struktur situs

### Halaman utama `/` (satu halaman, berurutan)
1. **Pembuka** — label `// fullstack software engineer`, nama sangat besar (dua baris), "Mahasiswa D4 Teknik Informatika · Politeknik Caltex Riau", "Magang @ PT Bumi Siak Pusako", kartu foto, tombol **Lihat Proyek** (scroll ke §2) dan **Unduh CV** (PDF).
2. **Proyek unggulan** — Sistem Absensi: ringkasan, peran, fitur, stack, badge status "Uji coba", tautan ke detail.
3. **Proyek lain** — grid kartu ringkas (1 kolom HP, 2–3 kolom desktop): nama, fungsi 1 kalimat, peran, tag stack, tautan ke detail.
4. **Pengalaman** — entri magang.
5. **Keahlian** — tiga kelompok tag.
6. **Tentang saya & pendidikan** — paragraf singkat yang hanya disusun dari fakta di atas, plus linimasa pendidikan.
7. **Kontak** — email (mailto), GitHub, LinkedIn, ulang tombol Unduh CV.

Navigasi atas lengket (sticky) dengan tautan ke bagian; di HP jadi menu ringkas. Ada tautan "Lewati ke konten" untuk keyboard.

```
┌──────────────────────────────────────────┐
│ FIKRI.            Proyek  Pengalaman  ●  │
│ // fullstack software engineer           │
│ FIKRI                        ┌────────┐  │
│ AL HASHIF                    │  foto  │  │
│ Mahasiswa D4 TI · PCR        └────────┘  │
│ Magang @ PT Bumi Siak Pusako             │
│ [ Lihat Proyek ]  [ Unduh CV ↓ ]         │
└──────────────────────────────────────────┘
```
(Di HP foto berada di atas/di bawah nama, bukan di samping.)

### Halaman detail `/proyek/[slug]`
Semua 7 proyek punya halaman detail (sesuai brief). Proyek yang isinya masih tipis tetap punya halaman, tapi hanya menampilkan bagian yang terisi.
Bagian: **Masalah · Peran saya · Fitur · Stack · Tantangan & solusi · Hasil/status**, plus tautan kembali dan ke proyek berikutnya. Dibuat statis dari file data (`generateStaticParams`). Setiap halaman punya `<title>`, deskripsi, dan gambar OG sendiri (dibuat saat build dengan `next/og`: nama proyek + stack di latar gelap beraksen oranye — bukan screenshot).

### Data yang belum ada (placeholder)
Untuk 6 proyek lain, "masalah", "tantangan & solusi", "hasil", dan fitur rinci belum diceritakan. Aturannya:
- Field bersifat opsional di file data.
- **Mode pengembangan** (`npm run dev`): field kosong tampil sebagai kotak bergaris putus-putus "[PLACEHOLDER: isi …]" agar Fikri tahu apa yang perlu diisi.
- **Build produksi**: bagian yang kosong **disembunyikan**, jadi HRD tidak pernah melihat kata "placeholder". Tidak ada isi karangan sebagai pengganti.
- Skrip `npm run check:content` mencetak daftar field yang masih kosong.

## 6. Teknis

- **Next.js (App Router) + TypeScript + Tailwind CSS**, semua halaman SSG; deploy Vercel (framework preset Next.js, tanpa konfigurasi khusus).
- **Data**: `src/data/profile.ts` (diri, pendidikan, pengalaman, keahlian, kontak) dan `src/data/projects.ts` (semua proyek, bertipe TypeScript). Mengubah isi = mengedit dua file ini.
- **Aset**: `public/cv/CV-Fikri-Al-Hashif.pdf` (sementara PDF placeholder satu halaman bertuliskan "CV segera tersedia" sampai Fikri mengganti file dengan nama yang sama); foto di `public/images/` lewat `next/image`.
- **Font** (`next/font`, self-hosted, tanpa layar loading): satu font display tegas untuk nama/judul, satu sans untuk isi, satu monospace untuk label & tag.
- **Warna** (token di Tailwind): latar ≈ `#0E0E10`, permukaan ≈ `#17171A`, teks ≈ `#EDEDED`, teks redup cukup kontras (≥ 4.5:1), aksen oranye ≈ `#FF7A1A`; teks di atas tombol oranye berwarna gelap. Nilai akhir boleh disesuaikan builder asal lolos kontras AA.
- **Animasi**: fade + geser kecil saat elemen masuk layar (IntersectionObserver + CSS), hover halus pada kartu. Konten tetap terlihat tanpa JavaScript. Semua animasi mati jika `prefers-reduced-motion: reduce`. Tanpa library animasi berat.
- **SEO**: metadata per halaman, `sitemap.xml`, `robots.txt`, `metadataBase` dari variabel lingkungan `NEXT_PUBLIC_SITE_URL` (default ke URL Vercel).
- **Bahasa situs**: Bahasa Indonesia.

## 7. Selesai jika
- `npm run build` dan lint/typecheck lulus tanpa error.
- Tampilan dicek dengan screenshot otomatis (Playwright) di lebar HP (390 px) dan desktop (1440 px), halaman utama dan satu halaman detail.
- Semua tautan internal & eksternal serta tombol Unduh CV dicek berfungsi (skrip cek tautan pada hasil build).
- Navigasi keyboard dan reduced motion dicek.
- `README.md` berisi panduan singkat: mengubah isi (dua file data, ganti foto & CV), menjalankan lokal, deploy ke Vercel, dan pengingat izin perusahaan untuk screenshot.

## 8. Diserahkan ke builder
Pilihan font spesifik, nilai warna akhir (asal lolos AA), detail tata letak dan jarak, struktur komponen, slug proyek, isi kalimat "Tentang saya" (hanya dari fakta di dokumen ini), desain gambar OG, desain favicon.
