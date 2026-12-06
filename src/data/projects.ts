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
    summary:
      "Sistem untuk memantau proses lelang dari dokumen masuk sampai kontrak ditandatangani, lengkap dengan timeline tahapan, estimasi tanggal kontrak, dan pengingat saat kontrak hampir habis.",
    role: "Backend: membangun REST API dengan Laravel",
    stack: ["Laravel", "React"],
    status: "In Testing",
    problem:
      "Sebelumnya proses lelang dan masa berlaku kontrak dipantau secara manual lewat Excel. Sistem ini memindahkannya ke satu aplikasi dengan tahapan, timeline, dan pengingat otomatis.",
    flow: [
      "Admin mencatat lelang baru (kode lelang, nama pekerjaan, tanggal masuk), lalu sistem otomatis membuat 16 tahapannya.",
      "Setiap tahap yang diselesaikan otomatis membuka tahap berikutnya; dokumen pendukung diunggah per tahap.",
      "Timeline menampilkan progres, tahap yang terlambat, dan perkiraan tanggal kontrak.",
      "Setelah pemenang ditetapkan, file kontrak diunggah beserta masa berlakunya.",
      "Menjelang kontrak habis, sistem mengingatkan lewat popup di dashboard dan lonceng notifikasi.",
    ],
    features: [
      "16 tahapan lelang dibuat otomatis, lengkap dengan timeline progres",
      "Penanda tahap terlambat beserta jumlah hari keterlambatannya",
      "Estimasi tanggal kontrak dari rata-rata durasi tahap lelang sebelumnya",
      "Kalender tanggal merah: akhir pekan dan hari libur tidak dihitung sebagai hari kerja",
      "Unggah dan unduh dokumen per tahap serta file kontrak (PDF, Office, gambar)",
      "Pengingat kontrak hampir habis, rentang waktunya bisa diatur",
      "Arsip lelang yang dihapus, dengan catatan alasan, dan bisa dipulihkan",
      "Dashboard ringkasan status, pencarian, filter, dan pagination",
    ],
    challenge:
      "Menghitung perkiraan tanggal kontrak yang realistis. Setiap tahap lelang punya durasi berbeda, dan akhir pekan serta tanggal merah tidak boleh dihitung sebagai hari kerja.",
    solution:
      "Estimasi tiap tahap saya ambil dari rata-rata durasi tahap yang sama pada lelang sebelumnya (memakai nilai bawaan bila belum ada riwayat), lalu dijumlahkan dari tanggal masuk. Untuk hari kerja, backend menyediakan kalender tanggal merah yang bisa dikelola admin sehingga akhir pekan dan hari libur dikecualikan.",
    result: "Sistem masih dalam tahap uji coba dan belum dipakai aktif.",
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
