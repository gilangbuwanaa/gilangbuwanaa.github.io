// Sumber asli: assets/img  ->  hasil: public/img/*.webp
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "assets/img";
const OUT = "public/img";

// Sisi terpanjang (px), kira-kira 2-3x ukuran tampil. Aturan pertama yang cocok dipakai.
const sizes = [
  [/^(linkedin|instagram|github|spotify)$/, 168],
  [/^(pws|sws)-img$/, 240],
  [/^adimg$/, 320],
  [/^ulbi-blur$/, 600],
  [/^cert\d+$/, 900],
  [/./, 1400],
];
const thumbs = /^(himatif|ilbbec)1$/; // dipakai sebagai thumbnail organisasi

async function convert(input, name, max) {
  const output = path.join(OUT, `${name}.webp`);
  await sharp(input)
    .rotate() // ikuti orientasi EXIF
    .resize({ width: max, height: max, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(output);
  const [a, b] = await Promise.all([stat(input), stat(output)]);
  console.log(`${output}: ${Math.round(a.size / 1024)} KB -> ${Math.round(b.size / 1024)} KB`);
}

await mkdir(OUT, { recursive: true });
for (const file of await readdir(SRC, { recursive: true })) {
  if (!/\.(png|jpe?g)$/i.test(file)) continue;
  const { dir, name } = path.parse(file);
  const input = path.join(SRC, file);
  await mkdir(path.join(OUT, dir), { recursive: true });
  const target = path.join(dir, name);
  await convert(input, target, sizes.find(([re]) => re.test(name))[1]);
  if (thumbs.test(name)) await convert(input, `${target}-thumb`, 480);
}
