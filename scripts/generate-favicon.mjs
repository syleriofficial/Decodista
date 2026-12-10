import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const source = fileURLToPath(new URL("../public/favicon.svg", import.meta.url));
const target = fileURLToPath(new URL("../public/favicon.ico", import.meta.url));

// ICO container with two PNG-backed entries. Use the existing brand artwork;
// no new packages, no external fetching, and no runtime image conversion.
export async function generateFavicon() {
  const svg = await readFile(source);
  const sizes = [16, 32];
  const images = await Promise.all(sizes.map(size =>
    sharp(svg).resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer()
  ));
  const directory = Buffer.alloc(6 + sizes.length * 16);
  directory.writeUInt16LE(1, 2);
  directory.writeUInt16LE(sizes.length, 4);
  let offset = directory.length;
  for (let index = 0; index < sizes.length; index++) {
    const size = sizes[index];
    const image = images[index];
    const meta = await sharp(image).metadata();
    assert.equal(meta.width, size);
    assert.equal(meta.height, size);
    assert.equal(meta.format, "png");
    const entry = 6 + index * 16;
    directory[entry] = size;
    directory[entry + 1] = size;
    directory.writeUInt16LE(1, entry + 4);
    directory.writeUInt16LE(32, entry + 6);
    directory.writeUInt32LE(image.length, entry + 8);
    directory.writeUInt32LE(offset, entry + 12);
    offset += image.length;
  }
  const ico = Buffer.concat([directory, ...images]);
  assert(ico.length < 32768, "Legacy icon must remain small");
  let previous;
  try { previous = await readFile(target); } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  if (!previous || !previous.equals(ico)) await writeFile(target, ico);
  console.log("[decodista] Static favicon.ico: " + ico.length + " bytes");
}
