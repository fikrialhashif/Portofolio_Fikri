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
  - Sarjana Terapan (D4) Teknik Informatika, **Politeknik Caltex Riau**, Agustus 2023 – perkiraan lulus Oktober 2027 (mengikuti CV), mahasiswa aktif semester 7, **IPK 3.68/4.00**.
  - **SMKN 5 Pekanbaru**, Teknik Komputer dan Jaringan (TKJ), lulus 2023.
- Pengalaman: **Software Engineer (Magang), PT Bumi Siak Pusako**, 18 Agustus 2026 – 18 Desember 2026. Ditampilkan sebagai "Agu 2026 – Sekarang" sampai tanggal selesai, lalu "Agu – Des 2026". *(Keputusan builder:)* HTML statis memakai tanggal saat build, dan skrip kecil di browser memperbarui teks setelah 18 Des 2026 tanpa perlu deploy ulang; tanpa JavaScript, teks dari build tetap masuk akal. Setelah magang selesai, baris di Pembuka menjadi "Software Engineer Intern @ PT Bumi Siak Pusako (Agu–Des 2026)".
- Pengalaman lain (dari CV): **Magang, Utama Security, Pekanbaru**, Sep 2022 – Jan 2023: instalasi, konfigurasi, dan pemeliharaan sistem keamanan elektronik (CCTV) dan jaringan pendukung.
- Sertifikasi: **Sertifikasi dasar jaringan komputer MikroTik (2025)**.
- Organisasi: **MUBES ITSA (Jun 2024)**, Divisi Perlengkapan & Keamanan · **ITSA SPORT 2025 (Jan 2025)**, Koordinator Divisi Perlengkapan & Keamanan.
- Proyek kampus (daftar ringkas, tanpa halaman detail, isi persis dari CV): Modul Sistem ISBN Pustaka (2024, Front-End), Sumpah Palapa (2025, game RPG 2D, RPG Maker MV), InterCare (2025, sistem penjualan paket internet ISP), Mitigasi Risiko SBS (2025, ESP32 + DHT22), Prediksi Energi Listrik (2025, machine learning), Pemetaan Risiko Genangan Air (2025, SIG), Virus Hunter (2025, game edukasi 3D Unity), Animasi Future Library (2025, animasi 3D).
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
3. **Proyek lain** — grid kartu ringkas (1 kolom HP, 2–3 kolom desktop): nama, fungsi 1 kalimat, peran, tag stack, tautan ke detail. Di bawahnya daftar kecil **Proyek kampus** (nama, tahun, satu baris) tanpa halaman detail.
4. **Pengalaman** — magang PT Bumi Siak Pusako (utama) dan Utama Security; di bawahnya organisasi dan sertifikasi MikroTik dalam bentuk ringkas.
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
- **Aset**: `public/cv/CV-Fikri-Al-Hashif.pdf` = CV dari Fikri (`CV_FIKRIALHASHIF_Magang_1.pdf`) yang **alamat jalannya dihapus permanen** (redaksi teks, bukan sekadar ditutup kotak; tersisa "Pekanbaru, Riau"). Nomor HP tetap. Fikri diingatkan memperbarui CV agar mencantumkan magang PT Bumi Siak Pusako; cukup ganti file dengan nama yang sama. Tombol Unduh CV disembunyikan otomatis jika file tidak ada; foto di `public/images/` lewat `next/image`.
- **Font** (`next/font`, self-hosted, tanpa layar loading): satu font display tegas untuk nama/judul, satu sans untuk isi, satu monospace untuk label & tag.
- **Warna** (token di Tailwind): latar ≈ `#0E0E10`, permukaan ≈ `#17171A`, teks ≈ `#EDEDED`, teks redup cukup kontras (≥ 4.5:1), aksen oranye ≈ `#FF7A1A`; teks di atas tombol oranye berwarna gelap. Nilai akhir boleh disesuaikan builder asal lolos kontras AA.
- **Animasi**: fade + geser kecil saat elemen masuk layar (IntersectionObserver + CSS), hover halus pada kartu. Konten tetap terlihat tanpa JavaScript. Semua animasi mati jika `prefers-reduced-motion: reduce`. Tanpa library animasi berat.
- **SEO**: metadata per halaman, `sitemap.xml`, `robots.txt`, `metadataBase` dari variabel lingkungan `NEXT_PUBLIC_SITE_URL` (default ke URL Vercel).
- **Bahasa situs**: Bahasa Indonesia.
- **Alamat**: alamat gratis `*.vercel.app` dulu; `metadataBase` memakai `NEXT_PUBLIC_SITE_URL` bila diisi, jika tidak `VERCEL_PROJECT_PRODUCTION_URL`. Domain sendiri bisa ditambahkan nanti.

## 7. Selesai jika
- `npm run build` dan lint/typecheck lulus tanpa error.
- Tampilan dicek dengan screenshot otomatis (Playwright) di lebar HP (390 px) dan desktop (1440 px), halaman utama dan satu halaman detail.
- Semua tautan internal & eksternal serta tombol Unduh CV dicek berfungsi (skrip cek tautan pada hasil build).
- Navigasi keyboard dan reduced motion dicek.
- `README.md` berisi panduan singkat: mengubah isi (dua file data, ganti foto & CV), menjalankan lokal, deploy ke Vercel, dan pengingat izin perusahaan untuk screenshot.

## 8. Diserahkan ke builder
Pilihan font spesifik, nilai warna akhir (asal lolos AA), detail tata letak dan jarak, struktur komponen, slug proyek, isi kalimat "Tentang saya" (hanya dari fakta di dokumen ini), desain gambar OG, desain favicon.

## Revisi 1 (2026-12-03): animasi lebih kaya dan badge 3D

Fikri meminta animasi yang terasa seperti kedua referensi, dengan badge **3D sungguhan**. Pendekatan dipilih: **B**.

| | Pendekatan | Trade-off |
|---|---|---|
| A | Three.js + fisika Rapier | Paling realistis; +600–700 KB, lambat di HP murah |
| **B ✅** | **Three.js (React Three Fiber) + fisika tali ringan buatan sendiri** | 3D sungguhan (ketebalan, cahaya, sisi belakang), ±150–180 KB, dimuat belakangan |
| C | 3D palsu dengan CSS | Paling ringan, tapi bukan 3D dan kaku |

Yang ditambahkan:
- **Badge 3D**: kartu ID bertali, bisa ditarik (mouse/jari) lalu berayun dan berputar memperlihatkan sisi belakang. Dimuat setelah halaman siap; sampai siap, dan jika WebGL tidak ada atau *reduce motion* aktif, kartu foto statis tetap tampil. Di HP, scroll vertikal tetap berjalan (canvas `touch-action: pan-y`). Render berhenti saat badge di luar layar.
- **Scroll halus** (Lenis), mati di *reduce motion*; tautan anchor tetap memperhitungkan navbar.
- **Nama muncul per huruf** saat halaman dibuka (CSS, selesai < 1,2 detik); pembaca layar membaca nama utuh.
- **Kartu proyek melayang**: miring mengikuti kursor dan terangkat saat hover (hanya perangkat dengan mouse, mati di *reduce motion*).
- **Muncul berurutan** (stagger) untuk daftar fitur, keahlian, dan kartu.

Tetap berlaku: tidak menghalangi membaca, konten terlihat tanpa JS, kontras dan keyboard seperti sebelumnya.

## Revisi 2 (2026-12-03): animasi tambahan

Fikri meminta animasi lebih banyak dan memilih rekomendasi:
1. **Judul bagian muncul per kata** dari balik topeng saat masuk layar.
2. **Label mono mengacak** (efek "decode") sebelum terbaca; pembaca layar langsung mendapat teks asli.
3. **Pita berjalan (marquee)** berisi stack dari `profile.skills`; kecepatannya bertambah saat scroll cepat dan arahnya ikut arah scroll. Dekoratif (aria-hidden), daftar keahlian tetap ada di bagian Keahlian.
4. **Parallax Pembuka**: nama mengecil dan memudar saat di-scroll; badge 3D mendapat dorongan kecil dari kecepatan scroll.
7. **Garis progres scroll** oranye tipis di navbar.
8. **Transisi halaman** antara beranda dan detail proyek (View Transitions API lewat `next-view-transitions`; browser tanpa dukungan berpindah biasa).

Tidak dipakai: kursor kustom, tombol magnetik, latar grid piksel, angka statistik berjalan (mengarang angka).
Keputusan builder: tanpa GSAP; CSS + JS ringan. Semua efek mati di *reduce motion*; konten terlihat tanpa JS.

## Revisi 3 (2026-12-03): GSAP untuk animasi terikat scroll

Fikri meminta peningkatan dengan GSAP dan memilih rekomendasi (A, B, D, E). Tidak dipakai: galeri horizontal (C) dan kontak membesar (F).
- **A. Linimasa tergambar**: garis oranye di Pengalaman dan Pendidikan tumbuh mengikuti scroll (scrub); titik tiap entri menyala saat garis mencapainya. Tanpa JS/reduced motion: garis dan titik tampil penuh.
- **B. Proyek unggulan menempel** (desktop ≥ 1024px): kartu dipin sebentar, fitur muncul satu per satu mengikuti scroll. Di HP: fitur muncul berurutan biasa, tanpa pin.
- **D. Paragraf "Tentang saya" muncul per baris** dengan topeng (GSAP SplitText, `autoSplit` agar aman saat ukuran layar/font berubah).
- **E. Intro terkoordinasi**: label → huruf nama → tagline → tombol → navbar dan pita berjalan, lalu badge 3D jatuh dari atas dan memantul di tali.
  *Keputusan builder:* teks intro tetap dianimasikan dengan CSS (bukan GSAP) karena HTML statis sudah tampil sebelum JS dimuat; animasi GSAP di bagian atas layar akan membuat teks berkedip (tampil → hilang → muncul). GSAP dipakai untuk bagian yang terikat scroll.
Library: `gsap` (ScrollTrigger + SplitText), semua lewat `gsap.matchMedia` agar mati di reduced motion dan bersih saat pindah halaman.


## Revisi 4 — Tema biru langit malam (5 Des 2026)

Atas permintaan pemilik, tampilan diganti mengikuti gaya situs referensi (alfari.my.id). Yang diambil hanya gaya dan pola; teks, logo, dan aset referensi tidak disalin.

- **Warna:** latar #050510 dengan cahaya nebula biru, aksen #3B82F6 (tombol #2563EB, teks putih). Nama belakang di hero dan layar pembuka bergradasi biru.
- **Latar bintang** (`Starfield.tsx`): bintang berkelip, bergeser pelan saat scroll, bintang jatuh tiap 2,5–7 detik. Reduced motion: bintang diam.
- **Navbar kapsul melayang** di tengah atas dengan penanda bagian aktif; garis progres scroll di tepi atas layar. Di HP tautan "Beranda" disembunyikan agar muat.
- **Hero:** frasa peran diketik bergantian (semua sesuai pengalaman nyata) dan baris ikon "temukan saya" (GitHub, LinkedIn, Email).
- **Tentang:** kartu statistik dengan angka dihitung dari data (proyek magang, proyek kampus, sertifikasi).
- **Urutan halaman:** Beranda → pita keahlian → Tentang → Pengalaman → Proyek unggulan → Portofolio bertab → Playlist → Kontak.
- **Portofolio bertab:** Proyek Magang (7, kepala kartu berupa ilustrasi abstrak, bukan screenshot), Proyek Kampus, Sertifikasi & Organisasi, Keahlian. Tanpa JS semua panel tampil berurutan.
- **Playlist Spotify:** embed dari `profile.spotifyPlaylist`; kosong = disembunyikan di produksi.
- **Kontak:** kartu Email, GitHub, LinkedIn + tombol Unduh CV. Tanpa form (sesuai keputusan pemilik).
- **Footer:** nama, navigasi, ikon sosial, tombol kembali ke atas.
- Tidak ditambahkan: papan komentar pengunjung dan musik latar.
- **Tali lanyard (revisi 4b):** tali berupa pita hitam pipih (dihaluskan dengan kurva Catmull-Rom) bertuliskan "FIKRI AL HASHIF" dan logo bulat "F" yang berulang, dengan jahitan tipis di tepi. Di ujung bawah ada penjepit logam dan cincin pengait yang masuk ke lubang kartu. Di desktop area 3D naik sampai tepi atas layar supaya tali menjulur dari atas; kamera menyesuaikan sehingga ukuran kartu tidak berubah. Kartu statis (tanpa WebGL) memakai pita hitam bertuliskan nama.
- **Kartu ID (revisi 4c):** sisi depan bergaya poster: badan kartu gelap, poster terang bergaris grid, label "SOFTWARE" dan judul "ENGINEER" (dari `profile.role`), nama kampus, foto tanpa latar (`public/images/fikri-cutout.png`, dibuat dengan `scripts/make-cutout.py`) yang kepalanya menumpuk di judul, program studi vertikal, label nama, dan pita gelap "PORTFOLIO" dengan stack. Lubang tali dibuat tembus di geometri kartu.
- **Kait & foto (revisi 4d):** cincin miring diganti kait kawat berbentuk C seperti contoh: penjepit abu-abu, mata cincin kecil di bawahnya, lalu kawat melengkung di depan kartu dan ujungnya menyangkut di tepi bawah lubang. Potongan foto memakai alpha lembut berdasarkan jarak warna ke latar (tanpa kotak "keep"), sehingga pinggiran rahang dan leher rapi.
- **Navbar (revisi 4e):** bentuk mengikuti contoh: kapsul gelap berbingkai tipis, penanda aktif berupa kapsul gelap bergradasi dengan bingkai (bukan biru), label tebal putih, pemisah vertikal, dan tombol suara bulat. Penanda aktif digeser dengan GSAP (elastic) dan tautan yang baru aktif sedikit memantul.
- **Tombol suara (revisi 4f):** satu saklar untuk semua suara situs, menyala secara bawaan dan disimpan di localStorage. (1) Bunyi klik pendek (Web Audio, tanpa berkas) setiap kali layar diketuk/diklik atau Enter/Spasi ditekan. (2) Playlist Spotify dimuat lewat Spotify iFrame API: saat suara dimatikan, lagu yang sedang berputar dijeda; saat dinyalakan lagi, lagu itu dilanjutkan. Menekan play di pemutar saat suara mati ikut menyalakan saklar. Bila API Spotify gagal dimuat, iframe embed biasa tetap dipakai. Ikon tombol (gelombang ↔ silang) dianimasikan dengan GSAP.
- **Tentang Saya, folder, dan pemutar musik (revisi 5, terinspirasi portofolio lain; kode dan aset dibuat sendiri):**
  - "Tentang Saya" tiga kolom: sapaan + nama + tombol "Lihat CV" (kiri), foto tanpa latar dengan cahaya biru di belakangnya (tengah; disorot kursor = foto berkacamata tanpa latar, `public/images/fikri-hover-cutout.png`), cerita singkat + "Jelajahi Portofolio" (kanan). Di HP urutannya foto, nama, cerita.
  - Kartu statistik diganti tiga folder: Proyek Magang, Sertifikat, Proyek Kampus (angka dari data). Disorot: isi folder terangkat; diklik: isinya menyebar (GSAP), tiap dokumen bisa dibuka (proyek magang → halaman detail; lainnya → tab Portofolio); klik di luar/Escape menutup. Tombol "ooo" membuka tab yang sesuai di Portofolio. Cahaya berlari mengelilingi tepi folder. Pratinjau dokumen digambar dari teks data (tanpa screenshot proyek magang).
  - Pemutar musik melayang di kiri bawah ("Teman Ngoding"): putar/jeda playlist Spotify dari mana saja, equalizer kecil (GSAP) saat berputar. Terhubung dengan tombol suara: menekan putar saat suara mati ikut menyalakan suara. Di HP hanya tombol bulat dan equalizer.
- **Layar pembuka (revisi 6):** latar bintang 3D (canvas, titik hilang mengikuti kursor) dengan cahaya nebula; nama ter-decode per huruf lalu menjauh dari kursor (GSAP quickTo); log terminal yang hanya menandai "ok" setelah prosesnya selesai (font, foto, halaman) ditambah ringkasan jumlah data; penghitung odometer per digit dan bar progres bercahaya; tombol "Masuk" (klik/Enter, otomatis setelah 3 detik). Keluar: bintang warp, isi memudar-blur, lingkaran membesar dari titik klik (mask radial, GSAP) dengan cincin cahaya; animasi Beranda mulai di tengah transisi. Di HP nama bertumpuk besar. Reduced motion: bintang diam, tanpa decode/magnet, masuk langsung.
- **Layar pembuka (revisi 6b):** tombol "Masuk" dihapus; masuk otomatis 1 detik setelah 100% (klik di mana saja/Enter = langsung, lingkaran dari titik klik). Efek suara warp disintesis (desis naik + nada naik, lalu dentuman lembut dan denting saat lingkaran membuka), mengikuti saklar suara dan hanya berbunyi bila browser sudah mengizinkan (ada interaksi pengunjung).
- **Layar pembuka (revisi 6c):** tidak lagi masuk otomatis. Setelah 100% muncul petunjuk berdenyut "klik di mana saja untuk masuk · Enter" (HP: "ketuk layar untuk masuk"); masuk lewat event click/Enter/Spasi supaya efek suara warp selalu diizinkan browser (di HP izin baru berlaku saat jari diangkat, jadi bukan pointerdown). Reduced motion tetap masuk langsung.
- **Layar pembuka (revisi 6d):** petunjuk "klik di mana saja untuk masuk" dihapus (penanda tersisa: "// siap" di kanan atas; pembaca layar tetap mendapat "Tekan Enter untuk masuk"). Nama dan subjudul diletakkan di tengah layar.
- **Judul berbahasa Inggris (revisi 7):** navigasi, judul bagian, tombol, label tab/folder, status pemutar musik, label bagian detail proyek, halaman 404, dan teks layar pembuka memakai bahasa Inggris (mis. Home · About · Experience · Projects · Contact, "About Me", "Featured Projects", "Code & Chill.", "Let's connect."). Isi paragraf (cerita, ringkasan proyek, deskripsi pengalaman) tetap berbahasa Indonesia. Teks Inggris diberi `lang="en"` di judul bagian, navigasi, dan footer agar dibaca benar oleh pembaca layar.
- **Logo pendidikan (revisi 8):** tiap entri pendidikan menampilkan logo instansi berlatar transparan (`public/images/logos/`). Logo PCR memakai varian untuk latar gelap (teks hijau tua diganti putih; swoosh merah dan lencana tetap), versi warna aslinya juga disimpan. Logo diberi alt "Logo <nama sekolah>".
- **Logo pengalaman (revisi 9):** tiap kartu pengalaman menampilkan logo perusahaan di bawah periode. Logo BSP (bersama SKK Migas) dipakai apa adanya karena sudah transparan. Logo Utama Security digambar ulang secara vektor dari foto papan nama (sumber asli buram dan berlatar foto), dengan varian teks putih untuk latar gelap. Peran di Utama Security: "CCTV & Network Technician (Magang)".
- **Sertifikat bergambar (revisi 10):** empat sertifikat (MTCNA, CCNA: Introduction to Networks, CTS Mobile Talk 2024, PKL Utama Security) tampil dengan gambar di tab "Certifications & Organizations"; diklik membuka gambar penuh dalam dialog. Folder "Certificates" di About juga memakai gambarnya. Tanda tangan ditampilkan apa adanya atas permintaan pemilik. Sertifikat PKL tidak bertanggal, jadi periodenya mengikuti masa magang (Sep 2022 – Jan 2023).
- **Dokumentasi organisasi (revisi 11):** kartu organisasi (ITSA SPORT 2025, MUBES ITSA 2024) memakai foto/poster dokumentasi dengan kartu dan dialog yang sama seperti sertifikat (komponen `ImageCardGallery`; foto memakai object-cover, dokumen object-contain).
- **Tech Stack bergaya keyboard (revisi 12):** tab "Skills" menjadi "Tech Stack"; tiap tab Portfolio diberi ikon. Isi Tech Stack berupa keyboard mechanical: tiap teknologi satu keycap (logo Simple Icons CC0 + nama; Java memakai ikon cangkir buatan sendiri), baris diawali keycap grup (Languages, Web, Mobile). Keycap turun saat ditekan (mouse, sentuh, Enter/Spasi) dan berbunyi seperti switch (Web Audio `playKey`, mengikuti tombol suara; bunyi klik umum tidak ikut berbunyi). Di ponsel keycap memakai grid 3 kolom.
- **Keycap lepas (revisi 13):** casing keyboard dihapus; keycap berdiri sendiri dalam baris bertingkat (desktop), warna set per baris (slate, navy, biru aksen), miring 3D mengikuti kursor, jatuh memantul saat pertama terlihat (GSAP), dan bisa ditekan dengan mengetik huruf awal di keyboard fisik. Suara diganti bergaya blue switch: klik-klak tajam saat ditekan dan klik saat dilepas. Revisi 13b: compressor dan nada rendah dibuang, klik disaring high-pass + low-pass (pusat nada ~4,6 kHz) agar tidak teredam.
- **Ilustrasi Proyek Kampus (revisi 14):** karena belum ada dokumentasi, tiap Proyek Kampus diberi ilustrasi animasi SVG/CSS buatan sendiri sesuai judulnya (form + barcode ISBN, pixel-art RPG, dashboard ISP, ESP32 + DHT22, grafik prediksi + jaringan saraf, peta GIS, mini-game virus yang bisa diklik dengan skor, buku mengorbit hologram), berlabel "ilustrasi" agar tidak dikira tangkapan layar asli. Label kategori dari deskripsi (Web, Game 2D, Information System, IoT, Machine Learning, GIS, Game 3D, 3D Animation). Animasi berhenti saat kartu di luar layar dan dimatikan saat reduced motion.
- **Featured Projects interaktif (revisi 15):** proyek unggulan tampil dengan mockup ponsel ilustratif. Desktop (layar ≥1024×760): kartu di-pin saat scroll dan tiap langkah scroll mengganti layar ponsel per fitur (pengenalan wajah, validasi lokasi GPS, notifikasi, absen offline, pengajuan cuti); daftar fitur bisa diklik (scroll ke langkahnya). HP/layar pendek: fitur berganti otomatis tiap ~4 detik saat terlihat (berhenti saat disorot, jeda 9 detik setelah diklik) dengan bar progres. Tambahan: titik status berdenyut, chip stack berlogo, tombol "View project details" magnetis. Semua layar ponsel memakai data contoh dan berlabel "ilustrasi · data contoh", bukan tangkapan layar aplikasi perusahaan. Reduced motion: tanpa pin/animasi, layar tetap bisa dipilih.
- **Folder Campus Projects bergambar (revisi 16):** dokumen di folder "Campus Projects" (About) memakai ilustrasi SVG proyek kampus yang sama dengan tab Portfolio, berlabel "ilustrasi"; animasinya berhenti saat folder di luar layar dan mini-game tidak aktif di dalam folder.
- **Halaman detail proyek (revisi 17):** header dua kolom dengan ilustrasi SVG animasi per proyek (absensi, kontrak, SPD/DPD, media, ruangan, TLHT, template; data contoh, berlabel "ilustrasi · data contoh"), kartu ringkasan (peran, stack berlogo, tempat), bagian bernomor dengan daftar isi menempel di desktop yang menandai bagian aktif, fitur sebagai kartu berikon, Tantangan → Solusi sebagai dua kartu berdampingan, hasil dalam kartu bertanda centang, dan navigasi proyek sebelumnya/berikutnya bergambar. Field baru `flow` ("How It Works", 3–5 langkah) tampil sebagai alur bertahap; kosong = disembunyikan di produksi. Titik status memakai `.status-ping` (opasitas minimum 0.08).
- **Isi proyek Monitoring Kontrak Lelang (revisi 18):** diisi dari repo publik pemilik (API.md, route, service, seeder) plus jawaban pemilik: peran backend (REST API Laravel), masalah awal Excel, tantangan estimasi tanggal kontrak + hari kerja, status uji coba. Tidak ada kode, nama tabel, atau data internal yang disalin. Ilustrasi diganti menjadi timeline tahapan + estimasi kontrak + pengingat. Ikon fitur ditebak dari kata kunci (`featureIcon`).
- **Isi proyek SPD & DPD (revisi 19):** diisi dari repo bersama (README, docs/ALUR-BISNIS.md, commit atas nama Fikri) plus jawaban pemilik: peran frontend + pembuatan dokumen PDF, masalah awal formulir kertas, tantangan PDF dengan tanda tangan sesuai rantai persetujuan, status uji coba. Ikon fitur ditambah (delegasi, PDF, persetujuan, revisi).
- **Isi proyek Media Kolektif (revisi 20):** diisi dari repo (README, route, MediaController, commit atas nama Fikri) plus jawaban pemilik: peran backend + frontend, masalah awal Google Drive, tantangan hak akses empat peran (User, Manager peninjau, CORSEC hanya media disetujui, Superadmin), status uji coba. Ilustrasi diberi label "disetujui"/"pending".
- **Isi proyek Peminjaman Ruangan (revisi 21):** diisi dari repo bersama (PRD, ROADMAP, QrTokenService, commit atas nama Fikri) plus jawaban pemilik: peran backend + panel admin web, masalah awal chat WhatsApp, tantangan QR ruangan vs QR aset (token HMAC berjenis), status uji coba; nama aplikasi tidak ditampilkan. Stack ditambah Python (face recognition). Ilustrasi diberi kartu check-in tiga lapis (lokasi, wajah, QR).
- **Isi proyek TLHT (revisi 22):** diisi dari repo bersama (README, docs/roadmap-remodel.md) plus jawaban pemilik: seluruh frontend + commit "opencode" (auth, izin menu dinamis, master data, temuan, action plan) adalah kerja pemilik; masalah awal dokumen kertas; status uji coba. Tantangan & solusi menunggu jawaban pemilik (tersembunyi di produksi). Ikon TypeScript (Simple Icons, CC0) ditambahkan. Proyek "tipis" di tes kini Website Template.
  - Revisi 22b: tantangan TLHT diisi (pilihan pemilik): izin menu dua lapis per peran + override per karyawan (PermissionService, cache, komponen `Can` di frontend, middleware di backend).
- **Isi proyek Website Template (revisi 23):** diisi dari repo (README berisi brief 20 poin, struktur fitur, commit atas nama Fikri) plus jawaban pemilik: dibangun dari nol, peran solo fullstack, tantangan enkripsi upload (AES-256-GCM per potongan + HMAC, kunci per environment di luar repo, perintah rotasi kunci), status baru selesai (pill status tidak ditampilkan). Ikon Alpine.js (Simple Icons, CC0) dan ikon Rocket/Wrench ditambahkan. Tes "proyek tipis" kini memakai fixture sintetis, karena ketujuh proyek sudah terisi.
- **Isi proyek Absensi Karyawan Mobile (revisi 24):** diisi dari repo bersama (README, ROADMAP, OFFLINE_ATTENDANCE_ROADMAP, commit atas nama Fikri) plus jawaban pemilik: peran fullstack (seluruh Flutter, backend Laravel, web admin), masalah awal mesin fingerprint, tantangan diganti menjadi absen offline yang jujur soal waktu (patokan waktu server + elapsed-realtime, tanda "perlu review" saat HP restart, ID unik per absen), status uji coba, stack ditambah Python. Field baru `highlights` menjaga lima fitur sorotan beranda (satu layar HP per fitur), sedangkan halaman detail menampilkan 11 fitur lengkap. Kini ketujuh proyek terisi lengkap.
- **Ilustrasi di kartu proyek & folder (revisi 25):** kepala kartu proyek (sebelumnya hanya nomor besar) kini menampilkan ProjectArt animasi rasio 5:3, dengan nomor sebagai chip kecil, badge Featured, dan label "ilustrasi". Lembar dokumen di folder Internship Projects menampilkan status, judul, dan potongan ilustrasinya. Screenshot asli sistem baru dipasang setelah ada izin perusahaan dan memakai data dummy.
- **Tech Stack diperluas & keycap 3D (revisi 26):** daftar teknologi ditambah dari repo magang (atas persetujuan pemilik): TypeScript, Dart, Alpine.js, Vite, Firebase, SQLite, MySQL, OpenCV, FastAPI, Git, Docker; grup baru "Data & Tools" (22 teknologi). Keycap dirombak: casing keyboard 3D yang miring halus mengikuti kursor (lerp per frame) dengan sekrup, LED, dan lampu bawah RGB berputar; keycap bersisi tebal dengan permukaan cekung, kilau yang mengikuti kursor, logo melayang (paralaks), lampu switch berwarna logo yang menyapu papan sebagai gelombang, dan set warna keempat "ice" (keycap putih). Semua animasi mati saat reduced motion.
- **Perbaikan posisi gulir saat pindah halaman (revisi 27):** Lenis hidup di layout, jadi sisa animasi gulir dari halaman sebelumnya terbawa ke halaman baru dan halaman detail tampil dari bawah. Kini klik tautan ke halaman lain menghentikan animasi Lenis (fase capture), dan halaman baru dibuka dari atas (atau dari #anchor). Back/Forward memulihkan posisi terakhir halaman itu (sebelumnya tidak).
