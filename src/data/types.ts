export type Project = {
  slug: string;
  title: string;
  /** Satu kalimat fungsi proyek. */
  summary: string;
  /** Peran Fikri di proyek ini. */
  role: string;
  stack: string[];
  featured?: boolean;
  status?: string;
  /** Ilustrasi SVG di halaman detail (buatan sendiri, data contoh; bukan tangkapan layar). */
  art?: ProjectArt;
  // Field cerita di bawah ini opsional. Biarkan kosong jika belum ada datanya:
  // di situs produksi bagian yang kosong otomatis disembunyikan.
  problem?: string;
  /** Alur pakai dari sudut pandang pengguna, 3–5 langkah singkat. */
  flow?: string[];
  /** Fitur sorotan untuk showcase beranda (satu layar HP per fitur); default: features. */
  highlights?: string[];
  features?: string[];
  challenge?: string;
  solution?: string;
  result?: string;
};

export type ProjectArt = "attendance" | "contract" | "travel" | "media" | "room" | "audit" | "template";

export type CampusArt = "isbn" | "rpg" | "isp" | "iot" | "energy" | "gis" | "virus" | "library";

export type CampusProject = {
  title: string;
  year: number;
  description: string;
  /** Jenis proyek, ditampilkan sebagai label (mis. "Web", "Game 2D"). */
  category: string;
  /** Ilustrasi animasi yang dipakai (belum ada dokumentasi asli). */
  art: CampusArt;
};

/** Ukuran asli file logo, dipakai untuk rasio gambar. */
export type Logo = { src: string; width: number; height: number };

/** Sertifikat. `image` = pindaian sertifikat di public/images/certificates. */
export type Certification = {
  title: string;
  issuer: string;
  /** Tanggal atau periode seperti tertulis di sertifikat / CV, mis. "14 Jul 2025". */
  date: string;
  /** Nomor sertifikat bila ada. */
  credentialId?: string;
  image?: Logo;
};

/** Kepanitiaan/organisasi. `image` = foto atau poster dokumentasi di public/images/organizations. */
export type Organization = { name: string; role: string; date: string; image?: Logo };

export type Experience = {
  company: string;
  role: string;
  /** Format yyyy-mm-dd */
  start: string;
  /** Format yyyy-mm-dd */
  end: string;
  location?: string;
  description?: string;
  /** Logo perusahaan berlatar transparan di public/images/logos. */
  logo?: Logo;
};

export type Education = {
  school: string;
  program: string;
  period: string;
  note?: string;
  /** Logo instansi berlatar transparan di public/images/logos (ukuran asli file, untuk rasio). */
  logo?: Logo;
};

export type Profile = {
  name: string;
  role: string;
  tagline: string;
  about: string;
  email: string;
  github: string;
  linkedin: string;
  photo: string;
  /**
   * Foto kedua yang muncul saat foto di "Tentang saya" disorot kursor. Harus berukuran dan
   * berposisi sama dengan `photo` (800×1274, kepala dan bahu di tempat yang sama) agar pergantiannya mulus.
   * Kosongkan untuk memakai versi bergaya komik oranye dari foto utama.
   */
  photoHover?: string;
  /** Foto tanpa latar (PNG transparan, 600×956) untuk kartu ID 3D dan "Tentang saya". Dibuat dengan scripts/make-cutout.py. */
  photoCutout?: string;
  /** Versi tanpa latar dari `photoHover` (ukuran dan posisi sama dengan `photoCutout`). */
  photoHoverCutout?: string;
  /** Link playlist Spotify, mis. https://open.spotify.com/playlist/<id>. Kosong = bagian musik disembunyikan. */
  spotifyPlaylist?: string;
  education: Education[];
  experiences: Experience[];
  skills: { group: string; items: string[] }[];
  certifications: Certification[];
  organizations: Organization[];
  campusProjects: CampusProject[];
};
