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
    role: "Fullstack: seluruh aplikasi Flutter, backend Laravel, dan tampilan web admin",
    stack: ["Flutter", "Laravel", "Python", "OpenCV", "Push Notification"],
    featured: true,
    status: "In Testing",
    problem:
      "Sebelumnya absensi memakai mesin fingerprint yang hanya bisa dipakai di kantor. Aplikasi ini memindahkannya ke HP karyawan, dengan pengenalan wajah dan validasi lokasi, sehingga absen tetap bisa dilakukan saat dinas atau di area tanpa sinyal.",
    flow: [
      "Karyawan login dan mendaftarkan wajah sekali; akun terikat ke satu HP utama.",
      "Saat absen masuk atau pulang, aplikasi memeriksa GPS (lokasi palsu diblokir), memastikan wajah asli dan bukan foto, lalu mencocokkan wajah.",
      "Jika tidak ada sinyal, absen disimpan di HP dan dikirim otomatis begitu jaringan kembali.",
      "Server memeriksa ulang wajah dan lokasi, lalu menentukan status: tepat waktu, terlambat, atau pulang awal.",
      "Cuti, sakit, izin, dan dinas diajukan dari aplikasi dan disetujui manager departemennya.",
    ],
    highlights: [
      "Absen dengan pengenalan wajah (OpenCV)",
      "Validasi lokasi GPS",
      "Notifikasi realtime lewat push notification",
      "Absen offline",
      "Pengajuan cuti",
    ],
    features: [
      "Absen dengan pencocokan wajah di HP plus verifikasi ulang di server",
      "Validasi lokasi dengan tiga mode (titik + radius, area poligon, atau tanpa lokasi) dan blokir lokasi palsu",
      "Absen offline dengan sinkron otomatis tanpa data ganda",
      "Pengajuan cuti, sakit, izin, dan dinas dengan cek sisa cuti dan lampiran foto",
      "Persetujuan oleh manager langsung dari HP",
      "Koreksi absen saat lupa masuk atau pulang",
      "Satu akun untuk satu HP utama; absen dari HP cadangan butuh persetujuan manager",
      "Push notification untuk pengingat absen, hasil persetujuan, dan hasil sinkron",
      "Beranda berisi jam kerja live, jarak ke lokasi, status libur atau cuti, dan grafik mingguan",
      "Kunci aplikasi dengan sidik jari, dark mode, dan dukungan tablet",
      "Web admin untuk karyawan, lokasi, jadwal, tanggal merah, laporan, dan audit log",
    ],
    challenge:
      "Absen offline harus tetap jujur soal waktunya, padahal jam HP bisa diubah sendiri oleh pengguna.",
    solution:
      "Waktu absen tidak diambil dari jam HP. Aplikasi menyimpan patokan waktu dari server saat online, lalu menghitung waktu absen dari selisih waktu sejak HP menyala; waktu finalnya dihitung server. Jika HP sempat restart, absen ditandai \"perlu review\" dengan bahasa netral. Setiap absen punya ID unik, jadi pengiriman ulang tidak membuat data ganda.",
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
    summary:
      "Sistem pengajuan Surat Perjalanan Dinas (SPD) dan pelaporan biayanya (DPD), lengkap dengan persetujuan berjenjang, delegasi wewenang, dan dokumen PDF siap cetak.",
    role: "Frontend + pembuatan dokumen PDF",
    stack: ["React", "Laravel"],
    status: "In Testing",
    problem:
      "Sebelumnya pengajuan perjalanan dinas dan laporan biayanya masih memakai formulir kertas. Sistem ini memindahkan seluruh prosesnya, dari pengajuan sampai persetujuan dan pencetakan dokumen, ke aplikasi web.",
    flow: [
      "Admin departemen membuat SPD (tujuan, keperluan, tanggal, peserta); sistem otomatis membuat nomor surat dan rantai persetujuannya.",
      "Atasan menyetujui atau menolak secara berjenjang (Team Manager → Manager → General Manager); perjalanan lintas departemen punya rantai per peserta.",
      "Setelah SPD disetujui, pemohon membuat DPD berisi laporan kegiatan dan nota biaya; totalnya dihitung otomatis.",
      "Atasan memeriksa DPD, dengan peringatan bila biaya per hari melebihi batas; DPD yang ditolak bisa direvisi dan diajukan ulang.",
      "SPD dan DPD diunduh sebagai PDF lengkap dengan kop surat dan kolom tanda tangan.",
    ],
    features: [
      "Persetujuan berjenjang sesuai jabatan, termasuk perjalanan lintas departemen",
      "Delegasi wewenang persetujuan oleh General Manager untuk periode tertentu",
      "DPD dengan nota per kategori, unggah banyak file, dan total otomatis",
      "Peringatan biaya per hari yang melebihi batas yang diatur General Manager",
      "Revisi DPD setelah ditolak, lalu diajukan ulang",
      "Ekspor PDF SPD dan DPD dengan kop surat dan tanda tangan sesuai rantai persetujuan",
      "Dashboard per jabatan dengan grafik status dan aktivitas terbaru",
    ],
    challenge:
      "Dokumen SPD dan DPD harus bisa dicetak dalam format resmi, dan susunan kolom tanda tangannya berbeda-beda tergantung jabatan pemohon serta rantai persetujuannya.",
    solution:
      "Saya membuat helper PDF di Laravel (dompdf) yang menyusun dokumen dari HTML: kop surat dan watermark status, lalu kotak tanda tangan dibangun otomatis dari jabatan pemohon dan atasan di departemennya. Tata letaknya saya sesuaikan beberapa kali berdasarkan contoh dokumen kertasnya.",
    result: "Sistem masih dalam tahap uji coba dan belum dipakai aktif.",
  },
  {
    slug: "pengumpulan-media-kolektif",
    art: "media",
    title: "Sistem Pengumpulan Media Kolektif",
    summary:
      "Sistem untuk mengumpulkan dokumentasi (foto, video, dokumen) dari 13 departemen ke satu tempat, dengan akses per departemen, peninjauan media, dan log aktivitas.",
    role: "Backend + Frontend",
    stack: ["Laravel", "React"],
    status: "In Testing",
    problem:
      "Sebelumnya dokumentasi tiap departemen dikumpulkan lewat Google Drive. Sistem ini menyatukannya dalam satu aplikasi dengan hak akses per departemen, peninjauan sebelum media dibagikan, dan riwayat aktivitas.",
    flow: [
      "User departemen mengunggah media (satu atau beberapa file) beserta kategori dan keterangannya.",
      "Media masuk antrean peninjauan dengan status Pending.",
      "Manager departemen menyetujui media, atau menolaknya dengan catatan review.",
      "Corporate Secretary (CORSEC) melihat dan mengunduh media yang sudah disetujui dari semua departemen; media dengan banyak file diunduh sebagai ZIP.",
      "Semua unggahan, perubahan, penghapusan, dan unduhan tercatat di log aktivitas.",
    ],
    features: [
      "Isolasi per departemen: user hanya melihat dan mengelola media departemennya sendiri",
      "Peninjauan media oleh Manager (setujui/tolak) dengan catatan review",
      "Akses lintas departemen untuk CORSEC, khusus media yang sudah disetujui",
      "Unggah banyak file per media, unduh sekaligus sebagai ZIP",
      "Tempat sampah: media terhapus bisa dipulihkan atau dihapus permanen",
      "Log aktivitas otomatis untuk unggah, ubah, hapus, unduh, dan manajemen user",
      "Manajemen user serta master data departemen dan kategori oleh superadmin",
      "Captcha pada halaman login",
    ],
    challenge:
      "Mengatur hak akses dengan empat peran: user hanya boleh mengelola media departemennya, Manager meninjau media departemennya, CORSEC melihat media yang sudah disetujui dari semua departemen, dan superadmin mengelola semuanya.",
    solution:
      "Saya memusatkan aturan akses di backend: setiap daftar, detail, unduhan, dan perubahan media difilter dan dicek berdasarkan peran dan departemen pengguna, lalu status peninjauan (Pending, Approved, Unapproved) menentukan media mana yang boleh dilihat CORSEC. Setiap persetujuan dan penolakan juga dicatat di log aktivitas.",
    result: "Sistem masih dalam tahap uji coba dan belum dipakai aktif.",
  },
  {
    slug: "peminjaman-ruangan",
    art: "room",
    title: "Sistem Peminjaman Ruangan",
    summary:
      "Aplikasi pemesanan ruangan dan peminjaman aset kantor dengan check-in tiga lapis (lokasi GPS, wajah, dan QR code), alur persetujuan, serta panel admin web.",
    role: "Backend + panel admin web (Laravel)",
    stack: ["Laravel", "Flutter", "Python"],
    status: "In Testing",
    problem:
      "Sebelumnya peminjaman ruangan dan aset hanya diurus lewat chat WhatsApp, sehingga jadwal dan peminjamnya tidak tercatat rapi. Sistem ini memindahkannya ke aplikasi dengan jadwal, persetujuan, dan check-in yang terverifikasi.",
    flow: [
      "Pengguna mencari ruangan atau aset di aplikasi mobile lalu memesannya untuk rentang waktu tertentu; jadwal yang bentrok otomatis ditolak.",
      "Ruangan tertentu perlu persetujuan Approver sebelum pemesanan aktif.",
      "Saat tiba, pengguna check-in dengan tiga lapis: berada dalam radius lokasi ruangan, wajahnya cocok, dan QR ruangan dipindai.",
      "Aset diserahterimakan dan dikembalikan lewat Resource Manager dengan memindai QR aset.",
      "Admin mengelola ruangan, aset, lokasi di peta, pengguna, hak akses, dan laporan dari panel web.",
    ],
    features: [
      "Pemesanan ruangan dan peminjaman aset tanpa jadwal bentrok, termasuk saat dua orang memesan bersamaan",
      "Check-in tiga lapis: GPS dalam radius ruangan, verifikasi wajah dengan liveness, dan QR code",
      "Alur persetujuan oleh Approver",
      "QR statis per ruangan dan QR per aset yang bisa dicetak sebagai label",
      "Peta lokasi ruangan untuk menentukan titik dan radius check-in",
      "Pemesanan berulang dan waitlist saat slot penuh",
      "Notifikasi dan penalti, misalnya saat tidak hadir",
      "Panel admin web: dashboard bergrafik, manajemen akses, pengguna, ruangan dan aset, laporan, serta log audit",
    ],
    challenge:
      "QR ruangan dan QR aset dipakai untuk dua hal yang berbeda. QR ruangan membuktikan pengguna berada di ruangan yang benar saat check-in, sedangkan QR aset dipakai Resource Manager saat serah-terima dan pengembalian barang. Keduanya tidak boleh tertukar ataupun dipalsukan.",
    solution:
      "Saya membuat QR statis yang bisa dicetak sebagai label. Isinya token bertanda tangan digital (HMAC) yang menyimpan jenis QR (ruangan atau aset) beserta ID ruangan atau kode asetnya. Server memeriksa tanda tangan dan jenisnya, sehingga QR aset tidak bisa dipakai untuk check-in ruangan dan sebaliknya, dan QR yang diubah langsung ditolak.",
    result: "Sistem masih dalam tahap uji coba dan belum dipakai aktif.",
  },
  {
    slug: "tlht",
    art: "audit",
    title: "Sistem TLHT",
    summary:
      "Sistem untuk menindaklanjuti temuan audit eksternal (BPK, BPKP, KAP), dari registrasi temuan, action plan per departemen, dan tindak lanjut beserta progresnya, sampai review SPI dan penutupan temuan.",
    role: "Frontend + sebagian backend (autentikasi, izin menu, temuan, action plan)",
    stack: ["React", "TypeScript", "Laravel"],
    status: "In Testing",
    problem:
      "Sebelumnya tindak lanjut temuan audit dipantau lewat dokumen kertas. Sistem ini memindahkannya ke aplikasi web dengan alur persetujuan, progres yang terukur, dan jejak perubahan.",
    flow: [
      "Admin SPI mendaftarkan temuan audit dan membuat action plan untuk departemen terkait.",
      "Manager departemen menentukan PIC; PIC menyusun tindak lanjut lengkap dengan bobot dan target tanggal.",
      "Manager menyetujui, merevisi, atau menolak tindak lanjut; PIC melaporkan progres beserta dokumen sampai 100%.",
      "Action plan yang sudah 100% diajukan ke SPI untuk direview per tindak lanjut (Sesuai atau Revisi).",
      "Kepala SPI mencatat status dari auditor eksternal; temuan yang selesai ditutup dan terkunci.",
    ],
    features: [
      "Tujuh peran dengan menu dan izin akses yang bisa diatur per peran",
      "Struktur bertingkat: temuan → action plan → tindak lanjut",
      "Bobot tindak lanjut dan progres yang tidak bisa turun",
      "Inbox persetujuan dan notifikasi",
      "Pengingat otomatis H-30 sampai H-1 dan eskalasi keterlambatan",
      "Laporan per departemen, keterlambatan, umur, dan risiko, plus export CSV",
      "Dashboard per peran",
      "Audit trail yang mencatat nilai lama dan nilai baru",
    ],
    challenge:
      "Hak akses tiap menu (lihat, tambah, ubah, hapus) harus bisa diatur per peran, tetapi kadang satu karyawan perlu pengecualian dari aturan perannya.",
    solution:
      "Saya membuat izin dua lapis: izin dasar per peran, lalu override per karyawan yang menimpa izin perannya. Izin tambah, ubah, dan hapus otomatis nonaktif bila izin lihat tidak ada. Hasil gabungannya disimpan di cache dan diperbarui saat izin diubah. Di frontend, menu dan tombol hanya tampil sesuai izin itu, sementara backend tetap memeriksanya lewat middleware.",
    result: "Sistem masih dalam tahap uji coba dan belum dipakai aktif.",
  },
  {
    slug: "website-template",
    art: "template",
    title: "Website Template for Future Project",
    summary:
      "Template web siap pakai untuk proyek-proyek perusahaan berikutnya: keamanan, pengaturan sistem, dan design system sudah tersedia sejak awal, sehingga proyek baru tinggal fokus pada fiturnya sendiri.",
    role: "Solo, fullstack",
    stack: ["Laravel", "Tailwind", "Alpine.js"],
    problem:
      "Sebelumnya setiap proyek web baru membangun fitur dasarnya dari nol: login, role, log aktivitas, backup, dan pengaturan. Template ini menyediakan semua fondasi itu sekali, sesuai brief 20 poin dari perusahaan.",
    flow: [
      "Developer menyalin template, mengisi .env, lalu menjalankan migrasi dan seeder; role, menu, pengaturan, dan akun superadmin langsung tersedia.",
      "Superadmin mengatur sistem dari panel: nama dan logo, tema, keamanan login, notifikasi email, dan urutan menu.",
      "Fitur proyek baru dibangun di atas fondasi ini memakai komponen design system dan izin RBAC yang sudah ada.",
      "Sebelum rilis, go-live checklist memeriksa kesiapan staging atau production dan menghasilkan PDF sign-off.",
    ],
    features: [
      "Role-based access control (RBAC) dengan izin per role yang dikelompokkan per menu",
      "Design system dan komponen reusable, tema warna, serta mode terang, gelap, atau ikuti sistem",
      "Login aman: captcha yang bisa dimatikan, kunci akun setelah gagal login berulang, dan autentikasi dua faktor (2FA)",
      "Enkripsi file upload, baik isi file maupun namanya di database",
      "Backup database terenkripsi, manual atau terjadwal",
      "Activity log: siapa, apa, kapan, IP, serta data sebelum dan sesudah perubahan",
      "Editor .env dari dalam aplikasi dengan rollback otomatis",
      "Mode maintenance; hanya superadmin yang tetap bisa masuk",
      "Daftar sesi aktif dan riwayat login, plus email peringatan login dari perangkat baru",
      "Notifikasi email yang bisa dimatikan untuk seluruh sistem atau per modul",
      "Urutan menu drag-and-drop serta pengaturan logo dan nama sistem",
      "Go-live checklist untuk staging dan production",
    ],
    challenge:
      "Setiap file yang diunggah harus terenkripsi, baik isi file maupun data di database, dan kuncinya tidak boleh ikut ter-push ke staging atau production.",
    solution:
      "Saya mengenkripsi file per potongan dengan AES-256-GCM, ditambah HMAC untuk memeriksa keutuhan file, sehingga file yang diubah, diacak urutannya, atau dipotong langsung ditolak dan tidak pernah disajikan. Nama file di database ikut dienkripsi. Kunci dibuat sendiri oleh setiap environment dan disimpan di luar repo, lengkap dengan perintah rotasi kunci.",
    result:
      "Template baru selesai dibuat dengan semua 20 poin brief terpenuhi (termasuk RBAC, 2FA, backup, dan enkripsi upload) dan siap dipakai untuk proyek berikutnya.",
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
