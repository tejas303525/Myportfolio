// Converts the signature font's "Tejas Kumar" into SVG paths, one per glyph,
// so the name can be drawn on screen. Run again only if the name changes.
import fs from "node:fs";
import zlib from "node:zlib";
import opentype from "opentype.js";

const woff = fs.readFileSync("src/assets/Agustina.woff");
const font = opentype.parse(
  woff.buffer.slice(woff.byteOffset, woff.byteOffset + woff.byteLength),
  {inflate: zlib.inflateSync}
);
const SIZE = 200;
const glyphs = [];
let box = {x1: 1e9, y1: 1e9, x2: -1e9, y2: -1e9};
font.forEachGlyph("TejasKumar", 0, 0, SIZE, {kerning: true}, (g, x, y, s) => {
  const p = g.getPath(x, y, s);
  const b = p.getBoundingBox();
  box = {
    x1: Math.min(box.x1, b.x1),
    y1: Math.min(box.y1, b.y1),
    x2: Math.max(box.x2, b.x2),
    y2: Math.max(box.y2, b.y2)
  };
  glyphs.push({
    d: p.toPathData(1),
    x: Math.floor(b.x1),
    w: Math.ceil(b.x2 - b.x1)
  });
});
const pad = 6;
const viewBox = [
  Math.floor(box.x1 - pad),
  Math.floor(box.y1 - pad),
  Math.ceil(box.x2 - box.x1 + pad * 2),
  Math.ceil(box.y2 - box.y1 + pad * 2)
];
fs.writeFileSync(
  "src/data/signature.json",
  JSON.stringify({viewBox, glyphs}, null, 1)
);
console.log("signature", viewBox, glyphs.length);
