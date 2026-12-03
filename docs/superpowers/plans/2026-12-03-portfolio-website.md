# Rencana Implementasi: Website Portofolio Fikri Al Hashif

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Website portofolio statis (Next.js) untuk melamar kerja sebagai Fullstack Software Engineer, siap deploy ke Vercel.

**Architecture:** Next.js App Router, semua halaman SSG. Seluruh isi berasal dari dua file data bertipe (`src/data/profile.ts`, `src/data/projects.ts`); komponen hanya merender data. Logika yang bisa salah (tanggal magang, placeholder, ketersediaan CV, slug) ada di fungsi murni di `src/lib/` dan diuji dengan Vitest.

**Tech Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Vitest + Testing Library · Playwright (cek visual & tautan) · PyMuPDF (redaksi CV, sekali jalan).

**Spec:** `docs/superpowers/specs/2026-12-03-portfolio-design.md`

## Global Constraints

- Bahasa situs: Bahasa Indonesia. `<html lang="id">`.
- Tidak boleh ada isi karangan: semua teks berasal dari spec. Field yang tidak ada di spec dibiarkan kosong (`undefined`).
- Kata "PLACEHOLDER" tidak boleh muncul di HTML hasil `next build` (produksi).
- Warna (nilai awal, boleh digeser asal kontras AA ≥ 4.5:1 untuk teks): `bg #0E0E10`, `surface #17171A`, `text #EDEDED`, `muted #A1A1AA`, `accent #FF7A1A`; teks di tombol oranye `#0E0E10`.
- Animasi: hanya fade + translateY ≤ 16px, durasi ≤ 600ms; dimatikan total di `prefers-reduced-motion: reduce`; konten terlihat tanpa JavaScript.
- Semua elemen interaktif punya `:focus-visible` ring oranye; ada tautan "Lewati ke konten".
- Tanggal akhir magang PT Bumi Siak Pusako: `2026-12-18`; mulai `2026-08-18`.
- File CV publik: `public/cv/CV-Fikri-Al-Hashif.pdf` (hasil redaksi; alamat jalan dihapus).
- Tanpa screenshot proyek.
- `metadataBase`: `NEXT_PUBLIC_SITE_URL` → `https://${VERCEL_PROJECT_PRODUCTION_URL}` → `http://localhost:3000`.

## Review Focus

1. **Placeholder bocor ke produksi** — HRD tidak boleh melihat "[PLACEHOLDER …]". Diuji di Task 4 (unit, `NODE_ENV=production`) dan Task 7 (grep pada `.next` output).
2. **Tanggal setelah 18 Des 2026** — teks "Sekarang" harus berubah tanpa deploy ulang. Diuji di Task 2 (fungsi murni dengan tanggal 2026-12-19) dan Task 3 (komponen klien).
3. **Tanpa JavaScript / reduced motion** — elemen `Reveal` tidak boleh menyembunyikan konten. Diuji di Task 3 (render tanpa IntersectionObserver → terlihat) dan Task 7 (Playwright `reducedMotion: 'reduce'` + `javaScriptEnabled: false`).
4. **File CV hilang** — tombol Unduh CV disembunyikan, bukan tautan 404. Diuji di Task 2 (`isCvAvailable`) dan Task 7 (cek tautan).
5. **Layar HP sempit (360px) dengan nama panjang** — nama besar dan judul proyek tidak boleh membuat scroll horizontal. Diuji di Task 7 (Playwright: `scrollWidth <= clientWidth` di 360px).

---

### Task 1: Kerangka proyek, tema, dan alat uji

**Files:**
- Create: `package.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `vitest.config.ts`, `vitest.setup.ts`, `.gitignore`, `src/app/layout.tsx`, `src/app/globals.css`, `src/app/page.tsx` (sementara), `src/lib/fonts.ts`
- Test: `src/app/__tests__/smoke.test.tsx`

**Interfaces:**
- Produces: kelas warna Tailwind `bg-bg`, `bg-surface`, `text-fg`, `text-muted`, `text-accent`, `bg-accent`, `border-accent`; variabel font `font-display`, `font-sans`, `font-mono`; script npm `dev`, `build`, `start`, `lint`, `typecheck`, `test`.

- [ ] **Step 1:** Buat proyek dengan `npx create-next-app@latest . --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --no-turbopack` (folder sudah berisi `docs/`; pindahkan sementara jika CLI menolak). Tambah dev deps: `vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom`.
- [ ] **Step 2:** Tulis tes gagal `smoke.test.tsx`: render `<Page />` dari `src/app/page.tsx`, harapkan teks `"Fikri Al Hashif"` ada.
- [ ] **Step 3:** Jalankan `npm test` → FAIL (teks belum ada).
- [ ] **Step 4:** Isi `globals.css` dengan token `@theme` (warna Global Constraints, `--font-display/sans/mono`), gaya `:focus-visible` oranye, dan blok `@media (prefers-reduced-motion: reduce)` yang mematikan transition/animation. `fonts.ts`: `next/font/google` — Space Grotesk (display), Inter (sans), JetBrains Mono (mono), `display: 'swap'`. `layout.tsx`: `lang="id"`, kelas font, `bg-bg text-fg`. `page.tsx` sementara: `<h1>Fikri Al Hashif</h1>`. Tambah script `typecheck: tsc --noEmit`, `test: vitest run`.
- [ ] **Step 5:** `npm test` → PASS; `npm run build` → sukses; `npm run lint` dan `npm run typecheck` → tanpa error.
- [ ] **Step 6:** Commit `chore: scaffold Next.js app with theme tokens and test setup`.

---

### Task 2: Model data, isi, dan fungsi murni

**Files:**
- Create: `src/data/types.ts`, `src/data/profile.ts`, `src/data/projects.ts`, `src/lib/period.ts`, `src/lib/content.ts`, `src/lib/cv.ts`, `src/lib/site.ts`, `scripts/check-content.ts`
- Test: `src/lib/__tests__/period.test.ts`, `src/lib/__tests__/content.test.ts`, `src/lib/__tests__/cv.test.ts`, `src/data/__tests__/projects.test.ts`

**Interfaces:**
- Produces:
  ```ts
  // types.ts
  type Project = {
    slug: string; title: string; summary: string; role: string;
    stack: string[]; featured?: boolean; status?: string;
    problem?: string; features?: string[]; challenge?: string;
    solution?: string; result?: string;
  };
  type CampusProject = { title: string; year: number; description: string };
  type Experience = { company: string; role: string; start: string; end: string; location?: string; description?: string }; // ISO yyyy-mm-dd
  type Education = { school: string; program: string; period: string; note?: string };
  type Profile = { name: string; role: string; tagline: string; about: string;
    email: string; github: string; linkedin: string; photo: string;
    education: Education[]; experiences: Experience[];
    skills: { group: string; items: string[] }[];
    certifications: { title: string; year: number }[];
    organizations: { name: string; role: string; date: string }[];
    campusProjects: CampusProject[]; };
  // period.ts
  formatPeriod(start: string, end: string, today: Date): string // "Agu 2026 – Sekarang" | "Agu – Des 2026" | "Sep 2022 – Jan 2023"
  isOngoing(end: string, today: Date): boolean // true jika today <= end (inklusif, per hari)
  // content.ts
  type Section = { key: 'problem'|'role'|'features'|'stack'|'challenge'|'result'; label: string; value?: string | string[] };
  getProjectSections(p: Project): Section[]
  visibleSections(sections: Section[], mode: 'development'|'production'|'test'): Section[] // produksi: buang yang kosong
  missingFields(p: Project): string[]
  // cv.ts
  CV_PUBLIC_PATH = '/cv/CV-Fikri-Al-Hashif.pdf'
  isCvAvailable(publicDir?: string): boolean // fs.existsSync, dipanggil saat build (server)
  // site.ts
  getSiteUrl(env?: Record<string,string|undefined>): URL
  // projects.ts
  projects: Project[]; getProject(slug: string): Project | undefined; getAdjacentProject(slug: string): Project
  ```

- [ ] **Step 1: Tes gagal** (semua di atas):
  - `formatPeriod('2026-08-18','2026-12-18', new Date('2026-12-03'))` → `'Agu 2026 – Sekarang'`
  - `formatPeriod('2026-08-18','2026-12-18', new Date('2026-12-19'))` → `'Agu – Des 2026'`
  - `formatPeriod('2022-09-01','2023-01-31', new Date('2026-12-03'))` → `'Sep 2022 – Jan 2023'`
  - `isOngoing('2026-12-18', new Date('2026-12-18T23:00:00+07:00'))` → `true`
  - `visibleSections` pada proyek tanpa `challenge` dalam mode `'production'` tidak berisi key `challenge`; dalam `'development'` berisi dengan `value` undefined.
  - `missingFields(getProject('monitoring-kontrak-lelang')!)` berisi `'problem'`, `'challenge'`, `'result'`.
  - `isCvAvailable(tmpDirTanpaFile)` → `false`; dengan file → `true`.
  - `getSiteUrl({})` → `http://localhost:3000/`; `getSiteUrl({VERCEL_PROJECT_PRODUCTION_URL:'x.vercel.app'})` → `https://x.vercel.app/`; `NEXT_PUBLIC_SITE_URL` menang atas keduanya.
  - `projects`: tepat 7, tepat 1 `featured` (slug `absensi-karyawan-mobile`), slug unik dan cocok `/^[a-z0-9-]+$/`; `getAdjacentProject` proyek terakhir → proyek pertama.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implementasi. Isi `profile.ts` dan `projects.ts` **hanya** dari spec §4 (kalimat solusi proyek unggulan disalin persis; "Tentang saya" disusun dari fakta spec: lulusan TKJ SMKN 5 Pekanbaru, mahasiswa D4 TI PCR, magang PT BSP, minat pengembangan perangkat lunak — kalimat minat diambil dari ringkasan CV). Nama bulan Indonesia singkat: Jan Feb Mar Apr Mei Jun Jul Agu Sep Okt Nov Des. Pembandingan tanggal dalam zona `Asia/Jakarta`. `scripts/check-content.ts` (jalankan via `npx tsx`, script npm `check:content`) mencetak `slug: field1, field2` per proyek.
- [ ] **Step 4:** `npm test` → PASS; `npm run check:content` mencetak daftar untuk 6 proyek non-unggulan.
- [ ] **Step 5:** Commit `feat: add typed content data and pure helpers`.

---

### Task 3: Aset (foto & CV) dan komponen dasar

**Files:**
- Create: `scripts/redact-cv.py`, `public/cv/CV-Fikri-Al-Hashif.pdf`, `public/images/fikri.jpg`, `src/components/Reveal.tsx`, `src/components/Period.tsx`, `src/components/Tag.tsx`, `src/components/ButtonLink.tsx`, `src/components/SectionHeading.tsx`
- Test: `src/components/__tests__/Reveal.test.tsx`, `src/components/__tests__/Period.test.tsx`, `scripts/test-redact.sh`

**Interfaces:**
- Consumes: `formatPeriod`, `isOngoing` (Task 2).
- Produces: `<Reveal as? delay?>children</Reveal>`; `<Period start end />` (client: teks awal dari build, di-update di `useEffect` dengan `new Date()`); `<Tag>{text}</Tag>` (monospace); `<ButtonLink href variant="primary"|"ghost" download?>`; `<SectionHeading label="// proyek unggulan" title="…" id="…" />`.

- [ ] **Step 1: Tes gagal:**
  - `Reveal`: di jsdom tanpa `IntersectionObserver`, anak dirender dan **tidak** punya kelas `opacity-0`.
  - `Period`: dengan `vi.setSystemTime(new Date('2026-12-19'))` dan props magang BSP, setelah effect teksnya `'Agu – Des 2026'`.
  - `scripts/test-redact.sh`: `pdftotext public/cv/CV-Fikri-Al-Hashif.pdf - | grep -c "Palembang"` = 0, `grep -c "Pekanbaru, Riau"` ≥ 1, `grep -c "0214"` ≥ 1 (HP tetap), jumlah halaman = 2.
- [ ] **Step 2:** Jalankan → FAIL.
- [ ] **Step 3:** `pip install pymupdf`; `scripts/redact-cv.py <input> <output>`: cari teks `"Jl. Palembang 1, Kulim, Tenayan Raya, Pekanbaru, Riau"` di halaman 1, `add_redact_annot` pada rect-nya dengan isi pengganti `"Pekanbaru, Riau"`, `apply_redactions()`, simpan dengan `garbage=4, deflate=True`. Input: `/root/.claude/uploads/1f972e0e-d81d-5e94-afc5-272becff402d/107496ca-CV_FIKRIALHASHIF_Magang_1.pdf`. Foto: dari `/tmp/claude-0/-home-user-Portofolio-Fikri/1f972e0e-d81d-5e94-afc5-272becff402d/photo-fikri.jpg`, kecilkan ke lebar 800px kualitas 82 (`convert`), simpan `public/images/fikri.jpg`. `Reveal`: konten terlihat secara default; kelas tersembunyi baru dipasang di `useEffect` bila IO tersedia **dan** `matchMedia('(prefers-reduced-motion: reduce)')` tidak cocok.
- [ ] **Step 4:** Tes → PASS; buka kedua PDF secara visual (render halaman 1 ke PNG via `pdftoppm`) dan pastikan tata letak tidak rusak.
- [ ] **Step 5:** Commit `feat: add redacted CV, optimized photo, and base components`.

---

### Task 4: Halaman utama

**Files:**
- Create: `src/components/Nav.tsx`, `src/components/InternStatus.tsx`, `src/components/sections/{Hero,Featured,ProjectGrid,CampusProjects,Experience,Skills,About,Contact}.tsx`, `src/components/Footer.tsx`
- Modify: `src/app/page.tsx`, `src/app/layout.tsx` (Nav, Footer, skip link)
- Test: `src/app/__tests__/home.test.tsx`

**Interfaces:**
- Consumes: data (Task 2), komponen dasar (Task 3), `isCvAvailable`, `CV_PUBLIC_PATH`.
- Produces: id anchor `#proyek`, `#pengalaman`, `#keahlian`, `#tentang`, `#kontak`, `#konten` (target skip link). Prop `cvAvailable: boolean` pada `Hero` dan `Contact`.

- [ ] **Step 1: Tes gagal** `home.test.tsx`:
  - Render halaman: ada `h1` berisi "Fikri Al Hashif"; tombol "Lihat Proyek" `href="#proyek"`; tautan Unduh CV `href=CV_PUBLIC_PATH` dengan atribut `download`.
  - `Hero cvAvailable={false}` → tidak ada teks "Unduh CV".
  - Proyek unggulan menampilkan badge "Uji coba" dan tautan `/proyek/absensi-karyawan-mobile`.
  - Grid memuat 6 kartu dengan tautan `/proyek/<slug>`.
  - Kontak: `mailto:fikrialhashif17@gmail.com`, GitHub dan LinkedIn persis seperti spec, dengan `target="_blank" rel="noopener noreferrer"`.
  - Teks "Sarjana Terapan (D4) Teknik Informatika", "Okt 2027", "3.40" muncul; "Utama Security", "MikroTik", "ITSA SPORT 2025" muncul; 8 proyek kampus terdaftar tanpa tautan detail; tidak ada elemen progress bar keahlian.
  - Baris status di Hero (`<InternStatus />`, client, pola sama dengan `Period`): dengan `vi.setSystemTime(new Date('2026-12-03'))` → "Magang @ PT Bumi Siak Pusako"; dengan `2026-12-19` → "Software Engineer Intern @ PT Bumi Siak Pusako (Agu–Des 2026)".
  - Tidak ada teks "PLACEHOLDER" di halaman utama.
- [ ] **Step 2:** Tes → FAIL.
- [ ] **Step 3:** Implementasi sesuai spec §5 (urutan bagian dan sketsa). Hero: HP satu kolom (foto di bawah teks, lebar ≤ 280px), desktop dua kolom; nama `clamp()` agar tidak meluap di 360px; foto via `next/image` `priority`, alt "Foto Fikri Al Hashif". Nav sticky; di bawah `md` tampil sebagai tombol menu yang membuka daftar (aria-expanded, tutup dengan Esc). Kartu proyek: seluruh kartu dapat diklik via satu `<a>` (bukan tautan bersarang).
- [ ] **Step 4:** Tes → PASS; `npm run build` sukses.
- [ ] **Step 5:** Commit `feat: build home page sections`.

---

### Task 5: Halaman detail proyek, metadata, dan gambar OG

**Files:**
- Create: `src/app/proyek/[slug]/page.tsx`, `src/app/proyek/[slug]/opengraph-image.tsx`, `src/app/opengraph-image.tsx`, `src/components/PlaceholderBox.tsx`, `src/app/not-found.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/icon.svg`
- Modify: `src/app/layout.tsx` (metadata default + `metadataBase: getSiteUrl()`)
- Test: `src/app/proyek/__tests__/detail.test.tsx`, `src/app/__tests__/seo.test.ts`

**Interfaces:**
- Consumes: `getProject`, `getAdjacentProject`, `getProjectSections`, `visibleSections`, `getSiteUrl`.
- Produces: `generateStaticParams()` → 7 slug; `generateMetadata({params})` → `{ title: "<judul> — Fikri Al Hashif", description: summary }`; `dynamicParams = false`.

- [ ] **Step 1: Tes gagal:**
  - Halaman `absensi-karyawan-mobile`: menampilkan heading Masalah/Peran saya/Fitur/Stack/Tantangan & solusi/Hasil yang ada isinya, kalimat solusi persis spec, status "Uji coba".
  - Halaman `monitoring-kontrak-lelang` dengan `NODE_ENV=production` (stub `process.env`): tidak ada "PLACEHOLDER" dan tidak ada heading "Tantangan & solusi"; dengan `development`: ada kotak "[PLACEHOLDER: isi tantangan & solusi]".
  - Tautan "Proyek berikutnya" menuju `getAdjacentProject(slug)`.
  - `generateStaticParams()` panjang 7; `generateMetadata` untuk absensi berisi judul proyek.
  - `sitemap()` berisi `/` + 7 URL proyek berbasis `getSiteUrl()`; `robots()` mengizinkan semua dan menunjuk sitemap.
- [ ] **Step 2:** Tes → FAIL.
- [ ] **Step 3:** Implementasi. OG image 1200×630 via `ImageResponse`: latar `#0E0E10`, label mono oranye `// proyek`, judul besar, baris tag stack, nama di pojok. Favicon: huruf "F" oranye di kotak gelap.
- [ ] **Step 4:** Tes → PASS; `npm run build` menunjukkan 7 rute `/proyek/[slug]` sebagai statis (●/○) dan gambar OG ikut dibuat.
- [ ] **Step 5:** Commit `feat: add project detail pages, metadata, and OG images`.

---

### Task 6: README panduan

**Files:**
- Create: `README.md`

- [ ] **Step 1:** Tulis README (Bahasa Indonesia), bagian: Menjalankan lokal · Mengubah isi (`profile.ts`, `projects.ts`, arti field opsional & placeholder, `npm run check:content`) · Mengganti foto & CV (nama file sama; CV tanpa alamat rumah; ingat cantumkan magang PT BSP) · Deploy ke Vercel (import repo GitHub di vercel.com/new, preset Next.js, tanpa env wajib; opsional `NEXT_PUBLIC_SITE_URL` saat punya domain) · Pengingat izin perusahaan & data dummy sebelum menambah screenshot.
- [ ] **Step 2:** Ikuti langkah "Menjalankan lokal" dari README secara harfiah di shell bersih → berhasil.
- [ ] **Step 3:** Commit `docs: add README with content and deploy guide`.

---

### Task 7: Verifikasi akhir (visual, tautan, aksesibilitas)

**Files:**
- Create: `scripts/verify.mjs` (Playwright, memakai Chromium terpasang)
- Output: screenshot ke `docs/screenshots/` (`home-mobile.png`, `home-desktop.png`, `detail-mobile.png`, `detail-desktop.png`)

- [ ] **Step 1:** `scripts/verify.mjs` menjalankan terhadap `npm run build && npm start` (port 3000) dan gagal (exit 1) jika:
  - di lebar 360, 390, dan 1440: `document.documentElement.scrollWidth > clientWidth` pada `/` atau halaman detail mana pun;
  - ada tautan internal (`a[href^="/"]`, `a[href^="#"]`) yang menghasilkan status ≠ 200 atau anchor tidak ada;
  - `GET /cv/CV-Fikri-Al-Hashif.pdf` ≠ 200 atau `content-type` bukan `application/pdf`;
  - HTML halaman mana pun berisi "PLACEHOLDER";
  - dengan `javaScriptEnabled: false` atau `reducedMotion: 'reduce'`, ada elemen di dalam `main` dengan opacity computed `0`;
  - menekan Tab pertama kali tidak memfokuskan tautan "Lewati ke konten".
  Tautan eksternal (GitHub, LinkedIn, mailto) dicek bentuk URL-nya saja (sama persis dengan spec), bukan di-fetch.
- [ ] **Step 2:** Jalankan `node scripts/verify.mjs` → semua lulus; ambil 4 screenshot (deviceScaleFactor 2 untuk dikirim ke Fikri).
- [ ] **Step 3:** Periksa screenshot secara visual (hierarki, kontras, foto, tidak ada teks terpotong); perbaiki temuan dan ulangi Step 2.
- [ ] **Step 4:** `npm run lint && npm run typecheck && npm test && npm run build` → semua lulus.
- [ ] **Step 5:** Commit `test: add end-to-end verification and screenshots`; push ke `claude/amazing-bohr-5dl9hz`.
