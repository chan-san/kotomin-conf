// M PLUS Rounded 1c(ExtraBold)から数字・英字のパスを取り出して src/client/roundfont.gen.ts に書く。
// 数字グリフ(.glyph)を丸文字にするため。高さ 500(数字の高さ)・y 下向き・絶対座標 M/L/C/Z のみ。
import fs from "node:fs";
import opentype from "opentype.js";

const font = opentype.parse(fs.readFileSync("node_modules/@fontsource/m-plus-rounded-1c/files/m-plus-rounded-1c-latin-800-normal.woff").buffer);
const H = 500;
const capH = font.charToGlyph("0").getBoundingBox().y2; // 数字の高さを 500 に
const k = H / capH;
const f = (v) => Math.round(v * 10) / 10;
const out = {};
for (const ch of "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!?.,:+-#%¥$&") {
  const g = font.charToGlyph(ch);
  const bb = g.getBoundingBox();
  const left = bb.x1;
  const X = (x) => f((x - left) * k);
  const Y = (y) => f(H - y * k);
  let d = "";
  let cx = 0, cy = 0;
  for (const c of g.getPath(0, 0, font.unitsPerEm).commands) {
    // getPath は y 下向き(ベースライン 0)・fontSize=unitsPerEm で返る → フォント単位に戻す
    const P = (x, y) => [x, -y];
    if (c.type === "M" || c.type === "L") { const [x, y] = P(c.x, c.y); d += `${c.type}${X(x)} ${Y(y)}`; cx = x; cy = y; }
    else if (c.type === "Q") {
      const [x1, y1] = P(c.x1, c.y1); const [x, y] = P(c.x, c.y);
      const c1 = [cx + (2 / 3) * (x1 - cx), cy + (2 / 3) * (y1 - cy)];
      const c2 = [x + (2 / 3) * (x1 - x), y + (2 / 3) * (y1 - y)];
      d += `C${X(c1[0])} ${Y(c1[1])} ${X(c2[0])} ${Y(c2[1])} ${X(x)} ${Y(y)}`; cx = x; cy = y;
    } else if (c.type === "C") {
      const [x1, y1] = P(c.x1, c.y1); const [x2, y2] = P(c.x2, c.y2); const [x, y] = P(c.x, c.y);
      d += `C${X(x1)} ${Y(y1)} ${X(x2)} ${Y(y2)} ${X(x)} ${Y(y)}`; cx = x; cy = y;
    } else if (c.type === "Z") d += "Z";
  }
  out[ch] = { w: f((bb.x2 - bb.x1) * k), d };
}
const src = `// 自動生成(scripts/gen-roundfont.mjs)。M PLUS Rounded 1c (SIL OFL 1.1)\nexport const ROUND_GLYPHS: Record<string, { w: number; d: string }> = ${JSON.stringify(out)};\n`;
fs.writeFileSync("src/client/roundfont.gen.ts", src);
console.log(Object.keys(out).length, "glyphs", src.length, "bytes");
