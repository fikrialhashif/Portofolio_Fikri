import type { Project } from "./types";

/**
 * Semua proyek dikerjakan saat magang di PT Bumi Siak Pusako.
 * Urutan di array = urutan tampil. Hanya satu proyek boleh `featured`.
 */
export const projects: Project[] = [
  {
    slug: "absensi-karyawan-mobile",
    art: "attendance",
    title: "Sistem Absensi Karyawan Mobile",
    summary:
      "Aplikasi absensi karyawan berbasis mobile dengan pengenalan wajah, validasi lokasi GPS, dan dukungan absen offline.",
    role: "Mobile developer: mengembangkan aplikasi Flutter",
    stack: ["Flutter", "Laravel", "OpenCV", "Push Notification"],
    featured: true,
    status: "In Testing",
    features: [
      "Absen dengan pengenalan wajah (OpenCV)",
      "Validasi lokasi GPS",
      "Notifikasi realtime lewat push notification",
      "Absen offline",
      "Pengajuan cuti",
    ],
    challenge:
      "Ini proyek Flutter pertama saya, jadi saya harus mempelajari framework-nya sambil membangun aplikasi nyata untuk perusahaan.",
    solution:
      "Saya mempelajari Flutter dari nol selama magang, memakai AI sebagai alat bantu belajar dan mempercepat pengembangan, lalu memahami dan menguji setiap bagian sebelum diintegrasikan dengan backend Laravel.",
    result: "Aplikasi sedang dalam tahap uji coba dan belum dipakai aktif oleh karyawan.",
  },
  {
    slug: "monitoring-kontrak-lelang",
    art: "contract",
    title: "Sistem Monitoring Kontrak Lelang",
    summary: "Memantau kontrak lelang dari berbagai vendor.",
    role: "Backend",
    stack: ["Laravel"],
  },
  {
    slug: "spd-dpd",
    art: "travel",
    title: "Sistem SPD & DPD",
    summary: "Pengelolaan Surat Perjalanan Dinas (SPD) dan Deklarasi Perjalanan Dinas (DPD).",
    role: "Frontend",
    stack: ["React"],
  },
  {
    slug: "pengumpulan-media-kolektif",
    art: "media",
    title: "Sistem Pengumpulan Media Kolektif",
    summary: "Mengumpulkan media berupa gambar dan file dari seluruh departemen perusahaan.",
    role: "Backend",
    stack: ["Laravel"],
  },
  {
    slug: "peminjaman-ruangan",
    art: "room",
    title: "Sistem Peminjaman Ruangan",
    summary: "Peminjaman ruangan perusahaan, seperti aula dan ruang rapat.",
    role: "Backend (Laravel)",
    stack: ["Laravel", "Flutter"],
  },
  {
    slug: "tlht",
    art: "audit",
    title: "Sistem TLHT",
    summary: "Tindak Lanjut Hasil Temuan (TLHT): menindaklanjuti hasil temuan audit.",
    role: "Frontend",
    stack: ["React"],
  },
  {
    slug: "website-template",
    art: "template",
    title: "Website Template for Future Project",
    summary: "Fondasi siap pakai untuk proyek-proyek web berikutnya.",
    role: "Solo, fullstack",
    stack: ["Laravel"],
    features: ["Role-based access control (RBAC)", "Autentikasi dua faktor (2FA)", "Backup", "Enkripsi file upload"],
    result: "Semua fitur yang direncanakan (RBAC, 2FA, backup, dan enkripsi upload) sudah selesai.",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProject(slug: string): Project {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}

export function getPrevProject(slug: string): Project {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i - 1 + projects.length) % projects.length];
}
