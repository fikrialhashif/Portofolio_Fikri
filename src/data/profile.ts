import type { Profile } from "./types";

export const profile: Profile = {
  name: "Fikri Al Hashif",
  role: "Fullstack Software Engineer",
  tagline: "Mahasiswa D4 Teknik Informatika · Politeknik Caltex Riau",
  about:
    "Saya lulusan SMKN 5 Pekanbaru jurusan Teknik Komputer dan Jaringan, dan sekarang menempuh Sarjana Terapan (D4) Teknik Informatika di Politeknik Caltex Riau. Saat magang di PT Bumi Siak Pusako saya ikut membangun sistem internal perusahaan, dari backend Laravel, frontend React, sampai aplikasi mobile Flutter. Saya punya minat besar pada pengembangan perangkat lunak dan terus belajar untuk mengikuti perkembangan teknologi.",
  email: "fikrialhashif17@gmail.com",
  github: "https://github.com/fikrialhashif",
  linkedin: "https://www.linkedin.com/in/fikri-al-hashif-9a10973a3/",
  photo: "/images/fikri.jpg",
  photoHover: "/images/fikri-hover.jpg",
  photoCutout: "/images/fikri-cutout.png",
  photoHoverCutout: "/images/fikri-hover-cutout.png",
  spotifyPlaylist: "https://open.spotify.com/playlist/19IyZEhvUNzMsIiMwFttrx",
  education: [
    {
      school: "Politeknik Caltex Riau",
      program: "Sarjana Terapan (D4) Teknik Informatika",
      period: "Agu 2023 – Okt 2027 (perkiraan)",
      note: "IPK 3.68/4.00 · Mahasiswa aktif semester 7",
      logo: { src: "/images/logos/politeknik-caltex-riau-light.png", width: 955, height: 121 },
    },
    {
      school: "SMKN 5 Pekanbaru",
      program: "Teknik Komputer dan Jaringan (TKJ)",
      period: "Jul 2020 – Mei 2023",
      logo: { src: "/images/logos/smkn-5-pekanbaru.png", width: 225, height: 220 },
    },
  ],
  experiences: [
    {
      company: "PT Bumi Siak Pusako",
      role: "Software Engineer (Magang)",
      start: "2026-08-18",
      end: "2026-12-18",
      description:
        "Mengembangkan tujuh sistem internal perusahaan berbasis web dan mobile dengan Laravel, React, dan Flutter, sebagai backend, frontend, maupun mobile developer.",
      logo: { src: "/images/logos/bumi-siak-pusako.png", width: 520, height: 263 },
    },
    {
      company: "Utama Security",
      role: "CCTV & Network Technician (Magang)",
      start: "2022-09-01",
      end: "2023-01-31",
      location: "Pekanbaru",
      description:
        "Ikut dalam instalasi, konfigurasi, dan pemeliharaan sistem keamanan elektronik, termasuk perangkat CCTV dan jaringan pendukungnya.",
      logo: { src: "/images/logos/utama-security-light.png", width: 900, height: 295 },
    },
  ],
  skills: [
    {
      group: "Languages",
      items: ["PHP", "JavaScript", "TypeScript", "Dart", "Java", "Kotlin", "Python"],
    },
    { group: "Web", items: ["Laravel", "React", "Alpine.js", "Tailwind", "Vite", "Node.js", "CSS"] },
    { group: "Mobile", items: ["Flutter", "Firebase", "SQLite"] },
    { group: "Data & Tools", items: ["MySQL", "OpenCV", "FastAPI", "Git", "Docker"] },
  ],
  certifications: [
    {
      title: "MikroTik Certified Network Associate (MTCNA)",
      issuer: "MikroTik",
      date: "14 Jul 2025",
      credentialId: "2507NA0159",
      image: { src: "/images/certificates/mtcna.webp", width: 654, height: 927 },
    },
    {
      title: "CCNA: Introduction to Networks",
      issuer: "Cisco Networking Academy · Politeknik Caltex Riau",
      date: "28 Jan 2025",
      image: { src: "/images/certificates/ccna-introduction-to-networks.webp", width: 1222, height: 814 },
    },
    {
      title: "CTS Mobile Talk: Mobile Development, Introduction to New World",
      issuer: "Caltex Techno Scientist · Politeknik Caltex Riau",
      date: "20 Jul 2024",
      credentialId: "0097.14/STF/PCR/2024",
      image: { src: "/images/certificates/cts-mobile-talk-2024.webp", width: 1600, height: 1131 },
    },
    {
      title: "Praktik Kerja Lapangan (PKL), predikat Sangat Baik",
      issuer: "Utama Security",
      date: "Sep 2022 – Jan 2023",
      image: { src: "/images/certificates/pkl-utama-security.webp", width: 1149, height: 796 },
    },
  ],
  organizations: [
    {
      name: "ITSA SPORT 2025",
      role: "Koordinator Divisi Perlengkapan & Keamanan",
      date: "Jan 2025",
      image: { src: "/images/organizations/itsa-sport-2025.webp", width: 1600, height: 1066 },
    },
    {
      name: "MUBES ITSA 2024",
      role: "Divisi Perlengkapan & Keamanan",
      date: "Jun 2024",
      image: { src: "/images/organizations/mubes-itsa-2024.webp", width: 1000, height: 661 },
    },
  ],
  campusProjects: [
    {
      title: "Modul Sistem ISBN Pustaka",
      category: "Web",
      art: "isbn",
      year: 2024,
      description: "Sistem pengajuan ISBN berbasis web untuk perpustakaan PCR (Front-End Developer).",
    },
    {
      title: "Sumpah Palapa",
      category: "Game 2D",
      art: "rpg",
      year: 2025,
      description: "Game RPG 2D tentang perjalanan Gajah Mada, dibuat dengan RPG Maker MV.",
    },
    {
      title: "InterCare",
      category: "Information System",
      art: "isp",
      year: 2025,
      description: "Sistem ISP untuk mengelola penjualan paket internet, transaksi, dan data pelanggan.",
    },
    {
      title: "Mitigasi Risiko Sick Building Syndrome",
      category: "IoT",
      art: "iot",
      year: 2025,
      description: "Monitoring suhu dan kelembapan ruangan dengan ESP32 dan sensor DHT22.",
    },
    {
      title: "Prediksi Energi Listrik",
      category: "Machine Learning",
      art: "energy",
      year: 2025,
      description: "Model machine learning untuk memprediksi konsumsi energi listrik.",
    },
    {
      title: "Pemetaan Risiko Genangan Air",
      category: "GIS",
      art: "gis",
      year: 2025,
      description: "Pemetaan risiko genangan di pemukiman Pekanbaru dengan Sistem Informasi Geografis.",
    },
    {
      title: "Virus Hunter",
      category: "Game 3D",
      art: "virus",
      year: 2025,
      description: "Game edukasi 3D berbasis Unity tentang sistem imun tubuh.",
    },
    {
      title: "Animasi Future Library",
      category: "3D Animation",
      art: "library",
      year: 2025,
      description: "Animasi 3D tentang konsep perpustakaan digital masa depan.",
    },
  ],
};
