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
  // Field cerita di bawah ini opsional. Biarkan kosong jika belum ada datanya:
  // di situs produksi bagian yang kosong otomatis disembunyikan.
  problem?: string;
  features?: string[];
  challenge?: string;
  solution?: string;
  result?: string;
};

export type CampusProject = {
  title: string;
  year: number;
  description: string;
};

export type Experience = {
  company: string;
  role: string;
  /** Format yyyy-mm-dd */
  start: string;
  /** Format yyyy-mm-dd */
  end: string;
  location?: string;
  description?: string;
};

export type Education = {
  school: string;
  program: string;
  period: string;
  note?: string;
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
  education: Education[];
  experiences: Experience[];
  skills: { group: string; items: string[] }[];
  certifications: { title: string; year: number }[];
  organizations: { name: string; role: string; date: string }[];
  campusProjects: CampusProject[];
};
