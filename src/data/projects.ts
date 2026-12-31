export type Project = {
  summary?: string;
  slug: string;
  title: string;
  description: string;
  year?: string;
  tags?: string[];
  image?: string;
};

export const projects: Project[] = [
  {
    slug: "salapa-qc",
    title: "Salapa QC",
    description:
      "Web-based inventory management application designed for manage and tracking office supplies & pallet labels.",
    year: "2026",
    image: "/img/projects/salapa-qc.webp",
    tags: ["Next.js", "Supabase", "Codex", "Vercel"],
  },
  {
    slug: "papais-cctv",
    summary: "Web-based CCTV monitoring",
    title: "Papais CCTV",
    description: "Web-based CCTV monitoring platform untuk mendukung pemantauan kamera CCTV.",
    year: "2026",
    image: "/img/projects/papais-cctv.webp",
    tags: ["React.js", "Go Fiber", "Mongo DB", "RESTful API", "VPS"],
  },
  {
    slug: "company-profile",
    title: "Web Company Profile",
    description: "Website company profile untuk Dinas Komunikasi dan Informatika Kabupaten Purwakarta",
    year: "2025",
    image: "/img/projects/company-profile.webp",
    tags: ["React.js", "Laravel", "MySQL"],
  },
  {
    slug: "siskeudes",
    title: "Siskeudes",
    description: "Pengembangan & integrasi sistem yang menghubungkan aplikasi berbasis web dengan aplikasi windows",
    year: "2025",
    image: "/img/projects/siskeudes.webp",
    tags: ["Laravel", "Guacamole"],
  },
  {
    slug: "helpdesk-ulbi",
    title: "Helpdesk ULBI",
    description: "Web-based Helpdesk System untuk mendukung layanan akademik Mahasiswa dan Dosen",
    year: "2024",
    image: "/img/projects/helpdesk-ulbi.webp",
    tags: ["Node.js", "Go Fiber", "MongoDB", "Restful API", "JWT"],
  },
  {
    slug: "elfume",
    title: "Elfume",
    description: "Aplikasi E-commerce untuk mendukung penjualan produk parfum secara online berbasis android",
    year: "2025",
    image: "/img/projects/elfume.webp",
    tags: ["Flutter", "Kotlin", "Go Fiber", "MongoDB"],
  },
  {
    slug: "godeez",
    title: "GoDeez",
    description:
      "Katalog musik online yang memanfaatkan deezer API untuk menampilkan daftar musik dan album secara real-time",
    year: "2023",
    image: "/img/projects/godeez.webp",
    tags: ["Go Gin", "MySQL"],
  },
];
