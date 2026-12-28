import { readdir, writeFile } from "node:fs/promises";
import { pdf } from "pdf-to-img";

for (const file of await readdir("public/certificates")) {
  if (!file.toLowerCase().endsWith(".pdf")) continue;
  const doc = await pdf(`public/certificates/${file}`, { scale: 2 });
  const name = file.replace(/\.pdf$/i, ".png");
  await writeFile(`public/img/${name}`, await doc.getPage(1));
  console.log(`public/img/${name}`);
}
