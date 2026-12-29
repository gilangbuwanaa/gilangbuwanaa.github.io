// File: public/certificates/certN.pdf, pratinjau: public/img/certN.webp
const titles = [
  "BNSP – Teknisi Muda Jaringan Komputer",
  "Database Design",
  "Database Programming with SQL",
  "SAP – Introduction to the ABAP Workbench",
  "Go Programming Language",
  "Introduction to JavaScript",
  "TOEIC Prediction Test",
];

export const certificates = titles.map((title, i) => ({
  title,
  image: `/img/education/certificates/cert${i + 1}.webp`,
  pdf: `/certificates/cert${i + 1}.pdf`,
}));
