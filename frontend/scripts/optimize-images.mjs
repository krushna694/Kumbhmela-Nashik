import sharp from "sharp";
import path from "node:path";
import { mkdir } from "node:fs/promises";

const images = [
  "public/images/places/trimbakeshwar-temple.jpg",
  "public/images/places/ramkund.jpg",
  "public/images/attractions/pandavleni-caves.jpg",
  "public/images/attractions/anjaneri-hills.jpg",
];

for (const image of images) {
  const output = image.replace(/\.jpg$/i, ".webp");

  await mkdir(path.dirname(output), { recursive: true });

  await sharp(image)
    .rotate()
    .resize({
      width: 1400,
      withoutEnlargement: true,
    })
    .webp({
      quality: 82,
      effort: 5,
    })
    .toFile(output);

  console.log(`Optimized: ${output}`);
}
