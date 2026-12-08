// Converts large JPEG/PNG images in public/images/<folder> into ~1200px-wide WebP files.
// Usage: node scripts/optimize-images.mjs [folder] [width]
//   e.g. node scripts/optimize-images.mjs industries 1200
import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const folder = process.argv[2] ?? "industries";
const width = Number(process.argv[3] ?? 1200);
const dir = path.resolve("public/images", folder);

const files = (await readdir(dir)).filter((f) => /\.(jpe?g|png)$/i.test(f));

for (const file of files) {
  const input = path.join(dir, file);
  const output = path.join(dir, file.replace(/\.(jpe?g|png)$/i, ".webp"));
  await sharp(input).resize({ width, withoutEnlargement: true }).webp({ quality: 80 }).toFile(output);
  const [before, after] = await Promise.all([stat(input), stat(output)]);
  console.log(
    `${file} (${(before.size / 1024).toFixed(0)} KB) -> ${path.basename(output)} (${(after.size / 1024).toFixed(0)} KB)`,
  );
}
