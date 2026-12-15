/** Builds every icon the site declares from the two drawings in scripts/assets. */
import { copyFile, readFile, stat, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ASSETS = fileURLToPath(new URL("./assets/", import.meta.url));
const PUBLIC = fileURLToPath(new URL("../public/", import.meta.url));

const ICO_SIZES = [16, 32, 48];
const PNG_ICONS = [
  { file: "apple-touch-icon.png", source: "icon-full-bleed.svg", size: 180, opaque: true },
  { file: "icon-192.png", source: "icon.svg", size: 192 },
  { file: "icon-512.png", source: "icon.svg", size: 512 },
  { file: "icon-maskable-512.png", source: "icon-full-bleed.svg", size: 512, opaque: true },
];

async function renderPng(source, size, opaque = false) {
  const svg = await readFile(join(ASSETS, source));
  const { width } = await sharp(svg).metadata();
  const image = sharp(svg, { density: (72 * size) / width }).resize(size, size);
  return (opaque ? image.removeAlpha() : image).png({ compressionLevel: 9 }).toBuffer();
}

/** An .ico is a small index followed by one PNG per size. */
function packIco(images) {
  const HEADER = 6;
  const ENTRY = 16;
  const index = Buffer.alloc(HEADER + ENTRY * images.length);
  index.writeUInt16LE(1, 2);
  index.writeUInt16LE(images.length, 4);
  let offset = index.length;
  images.forEach(({ size, png }, position) => {
    const entry = HEADER + ENTRY * position;
    index.writeUInt8(size, entry);
    index.writeUInt8(size, entry + 1);
    index.writeUInt16LE(1, entry + 4);
    index.writeUInt16LE(32, entry + 6);
    index.writeUInt32LE(png.length, entry + 8);
    index.writeUInt32LE(offset, entry + 12);
    offset += png.length;
  });
  return Buffer.concat([index, ...images.map(({ png }) => png)]);
}

await copyFile(join(ASSETS, "icon.svg"), join(PUBLIC, "favicon.svg"));

const icoImages = await Promise.all(
  ICO_SIZES.map(async (size) => ({ size, png: await renderPng("icon.svg", size) })),
);
await writeFile(join(PUBLIC, "favicon.ico"), packIco(icoImages));

for (const { file, source, size, opaque } of PNG_ICONS) {
  await writeFile(join(PUBLIC, file), await renderPng(source, size, opaque));
}

for (const file of ["favicon.svg", "favicon.ico", ...PNG_ICONS.map((icon) => icon.file)]) {
  const { size } = await stat(join(PUBLIC, file));
  console.log(`public/${file}: ${(size / 1024).toFixed(1)} kB`);
}
