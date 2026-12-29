export const education = {
  program: "D4 Teknik Informatika",
  period: "2022 - 2026",
  school: "Universitas Logistik dan Bisnis Internasional",
  city: "Bandung",
};

const photos = (name: string) => [1, 2, 3].map((n) => `/img/education/organizations/${name}${n}.webp`);

export const organizations = [
  {
    id: "himatif",
    thumb: "/img/education/organizations/himatif1.webp",
    name: "HIMATIF",
    fullName: "Himpunan Mahasiswa Teknik Informatika",
    photos: photos("himatif"),
  },
  {
    id: "ilbbec",
    thumb: "/img/education/organizations/ilbbec1.webp",
    name: "ILBBEC",
    fullName: "International Logistics & Business Baccalaureate English Centre",
    photos: photos("ilbbec"),
  },
];

export type Organization = (typeof organizations)[number];
