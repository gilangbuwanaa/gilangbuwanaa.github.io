// Foto: taruh di assets/img, lalu jalankan `node scripts/optimize-images.mjs`
const photos = (name: string) => [1, 2, 3].map((n) => `/img/experiences/${name}${n}.webp`);

export const experiences = [
  {
    id: "diskominfo",
    period: "Oct 2025 - Jan 2026",
    company: "Dinas Komunikasi dan Informatika Kabupaten Purwakarta",
    role: "Intern Developer",
    description:
      "Worked on the design and development of web-based applications, covering UI/UX design, frontend implementation, backend integration, and server maintenance.",
    photos: photos("diskominfo"),
    projects: ["papais-cctv", "company-profile", "siskeudes"],
  },
  {
    id: "ulbi",
    period: "Jun 2024 - Sep 2024",
    company: "Universitas Logistik dan Bisnis Internasional",
    role: "Full-Stack Developer",
    description:
      "Developed and maintained web-based applications to support academic services and improve the university's digital experience.",
    photos: photos("ulbi"),
    projects: ["helpdesk-ulbi"],
  },
];
