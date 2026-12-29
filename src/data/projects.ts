type Project = { slug: string; title: string; description: string; year?: string; tags?: string[]; image?: string };

export const projects: Project[] = [
  {
    slug: "salapa-qc",
    title: "Salapa QC",
    description:
      "Web-based inventory management application designed for manage and tracking office supplies & pallet labels.",
    year: "2026",
    tags: ["Next.js", "Supabase", "Codex", "Vercel"],
  },
  {
    slug: "papais-cctv",
    title: "Papais CCTV",
    description: "Web-based CCTV monitoring platform untuk mendukung pemantauan kamera CCTV.",
    year: "2026",
    tags: ["React.js", "Go Fiber", "Mongo DB", "RESTful API", "VPS"],
  },
  { slug: "company-profile", title: "Company Profile", description: "Institutional website" },
  { slug: "siskeudes", title: "Siskeudes", description: "Village financial management system" },
  { slug: "helpdesk-ulbi", title: "Helpdesk ULBI", description: "Academic helpdesk application" },
];
