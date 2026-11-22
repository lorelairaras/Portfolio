// Resizes the source profile photo into web-sized copies.
// Usage: npm run images   (source: assets-src/Profile.jpg)
import sharp from "sharp";
import { existsSync } from "node:fs";

const SRC = "assets-src/Profile.jpg"; // source photo, kept out of public/ so it isn't deployed
if (!existsSync(SRC)) {
  console.error(`Missing ${SRC}`);
  process.exit(1);
}
for (const width of [320, 800]) {
  const out = `public/profile-${width}.jpg`;
  await sharp(SRC).rotate().resize({ width, withoutEnlargement: true }).jpeg({ quality: 80, mozjpeg: true }).toFile(out);
  console.log("wrote", out);
}
