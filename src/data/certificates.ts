// File: public/certificates/certN.pdf, pratinjau: public/img/certN.png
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
  image: `/img/cert${i + 1}.png`,
  pdf: `/certificates/cert${i + 1}.pdf`,
}));
