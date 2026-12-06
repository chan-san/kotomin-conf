import { ROUND_GLYPHS } from "./roundfont.gen";

/**
 * 数字・英字は M PLUS Rounded 1c から作った丸文字(roundfont.gen.ts)を優先して使う。
 * 以下は元の「Numbers」書体を参考にした数字・BINGO文字の SVG グリフ。
 * 正立の座標(高さ500)でポリゴンを定義し、外側の角を丸めてから斜体(skew)をかける。
 * 刻み(スラッシュ)の傾きは dy/dx = 0.45 で統一。
 */

type Pt = [x: number, y: number, r?: number];
/** contours: 正立座標のポリゴン(斜体は後でかける) / d: 斜体込みのパス(トレース) */
type Glyph = { w: number; contours: Pt[][] } | { w: number; d: string };

const H = 500;
const SLANT = 0.15; // x方向へのずれ / 高さ(トレースした数字に合わせた値)
// 寸法(トレースした 0・8 から): 幅 W、縦線 S、横線 T、外角の丸み R、刻みの傾き K
const W = 245;
const S = 92;
const T = 86;
const R = 72;
const K = 0.42;
const IR = W - S; // 内側の右端 x

const rot180 = (g: { w: number; contours: Pt[][] }) => ({
  w: g.w,
  contours: g.contours.map((c) => c.map(([x, y, r]) => [g.w - x, H - y, r] as Pt)),
});

const TWO = {
  w: W,
  contours: [[[0, 0, 20], [W, 0, R], [W, 215], [S, 215 + IR * K], [S, H - T], [W, H - T], [W, H, 10], [0, H, R], [0, 223], [IR, 223 - IR * K], [IR, T], [0, T]] as Pt[]],
};

const SIX = {
  w: W,
  contours: [
    [[0, 0, R], [W, 0, R], [W, T], [S, T], [S, 230], [W, 230 - IR * K], [W, H, R], [0, H, R]] as Pt[],
    [[S, 322], [IR, 322 - (IR - S) * K], [IR, H - T], [S, H - T]] as Pt[],
  ],
};

/** 提供画像「4810」からトレースした本物の字形 */
const TRACED: Record<string, { w: number; d: string }> = {"4": {"w": 306.2, "d": "M133.1 499C133.3 498.4 136.8 478.7 140.9 455.2C144.9 431.7 148.9 408.8 149.7 404.3C150.6 399.8 152.8 387.9 154.6 377.9C163.5 329.4 163.5 329.8 159.7 329.8C157.5 329.8 145 334.6 142.9 336.2C142.1 336.9 104.3 354.6 89.6 361.2C84.9 363.3 78.8 366 76.1 367.2C73.5 368.5 65.6 372 58.6 375C51.7 378 45.6 380.8 45.2 381.1C40.8 384.4 5.9 396.6 0.8 396.6C0.3 396.6 0 392.8 0 386.8C0 377.8 0.1 377 1.5 377C2.6 377 3.2 376.3 3.5 374.8C3.7 373.6 4.5 369.1 5.2 364.8C5.9 360.6 6.9 355.1 7.3 352.6C9.5 340.3 14.7 310 15.5 305.4C16 302.5 16.7 298.4 17.1 296.4C17.5 294.4 18.2 290.2 18.8 287.1C19.3 283.9 20.6 277 21.6 271.6C23.6 261.4 29.4 227.1 32.5 207.2C33.5 201 35.4 190.4 36.6 183.6C37.9 176.9 39.4 168.7 39.9 165.3C40.4 162 41.7 154.4 42.8 148.6C43.8 142.8 45.1 135.6 45.5 132.7C47.7 119.3 51 99.7 56.2 70.4C59.3 53 63.1 30.8 64.7 21.2C66.3 11.5 68 2.8 68.4 1.8L69.2 0L114 0L158.9 0L166.2 5.4C170.2 8.4 173.5 11.1 173.5 11.4C173.5 11.7 170.5 29.5 166.9 51C163.3 72.4 159.4 95.5 158.3 102.2C156.1 115.9 152.2 137.7 149.8 150.7C148.9 155.4 146.2 170.4 143.8 184C131.5 253 132.2 246.7 136.4 246.7C138.3 246.7 143.7 244.6 152.1 240.7C159.1 237.4 168.1 233.2 172 231.4C177 229.1 179.4 227.6 179.8 226.2C180.2 225.2 182.6 212.1 185.2 197.1C187.8 182.1 191.2 162.1 192.8 152.7L195.8 135.6L204.8 131.1C209.7 128.6 220.9 123.4 229.6 119.5C238.4 115.6 254.1 108.6 264.7 103.8C299.1 88.2 295.3 89.1 302.5 94.7C304.3 96.1 305.9 97.3 306.1 97.5C306.3 97.6 305.7 101.6 304.7 106.5C303.8 111.3 302.6 118 302.1 121.3C301 128.5 290.7 188.4 287.9 204.4C285.2 219.7 279.9 249.9 268.3 318C266.2 330.1 262.2 353.4 259.3 369.7C256.4 386.1 252.5 407.9 250.7 418.2C248.9 428.5 246.2 444 244.6 452.8C243.1 461.5 241 473.4 240 479.1L238.2 489.6L231.7 494.6L225.2 499.6L179 499.8C141.8 500 132.8 499.8 133.1 499Z"}, "8": {"w": 304.9, "d": "M49.6 497.9C28.7 494 14.1 483 5.3 464.5C-1.2 451 -1.7 433.7 3.6 406.9C4.7 401.5 7.2 387.6 9.3 376C21.5 306.1 23.5 296.1 26.4 288.7C31 276.7 35.1 270.6 45.7 260C53.6 252.2 55.3 250.1 55.3 248.2L55.3 245.8L44.2 245.2C38.1 245 33 244.6 32.9 244.5C32.8 244.4 33.8 239.2 35 233C36.3 226.9 39 212 41 200.1C47.8 160.4 51.3 141.1 52.4 135.8C53.1 132.9 54 127.6 54.5 124C54.9 120.4 55.7 116.2 56.1 114.7C56.5 113.1 57 109.6 57.3 106.9C58.3 97.9 63.6 68.8 65.9 59.6C73.1 30.9 93.1 10.8 122.4 2.7L130.5 0.4L169.1 0.6C239.7 0.8 252.4 1.2 258.9 3.3C275.7 8.5 290.4 19.5 296.6 31.5C302.8 43.4 304.3 50.4 304.4 66.3C304.4 79.9 304.3 80.5 297.3 122.4C284.8 197 284.5 198.2 279.4 209C274.6 218.9 262.9 234.3 256.1 239.5C252.7 242.1 252 243 252 245.2L252 247.8L263.5 248.4L274.9 249L274.4 252.3C274.1 254.2 272.8 261 271.5 267.5C267.5 287.7 266 296.9 265.5 303.4C265.2 306.8 264.5 311.4 263.9 313.6C263.3 315.7 262.6 320.1 262.3 323.3C261.8 330.2 257 357.1 256.2 357.7C255.1 358.5 247 406.9 247.3 411.4C247.5 415.3 242.8 433.5 240.9 436.3C239.9 437.9 239 439.9 239 441C239 446.9 228.9 464.1 219.3 474.6C209.2 485.5 191.5 494.8 174.8 497.8C169.1 498.9 158.1 499.2 113.8 499.5C59.8 499.8 59.8 499.8 49.6 497.9ZM156.4 401.8C156.7 400.6 158.4 391 160.2 380.5C162 370 164.6 355.2 165.9 347.6C167.3 340 169.3 328.4 170.4 322C171.6 315.5 173.4 305.5 174.5 299.9C175.5 294.2 176.4 287.9 176.4 285.8C176.4 282.3 176.3 282.1 174.1 282.1C172.8 282.1 167.1 284.3 161.4 287C155.7 289.7 147.7 293.3 143.6 295.1C128.9 301.4 122.2 304.8 121.6 306.2C121 307.8 119.5 316.2 113.4 351.6C111.5 363.3 108.9 378.2 107.8 384.9C106.6 391.6 105.7 398.6 105.7 400.6L105.7 404.1L130.8 404.1L156 404.1L156.4 401.8ZM154.1 206.2C159.9 203.6 171 198.5 178.9 194.8C192.5 188.3 193.1 187.9 193.7 185.3C197 169.5 208.1 102 208.1 97.8L208.1 94.3L182.5 94.3L156.9 94.3L156.2 96.2C155.8 97.2 154.5 104 153.3 111.4C149.3 135.6 143.9 167.6 140.7 186.6C138.9 196.9 137.4 206.7 137.4 208.4L137.4 211.6L140.4 211.2C142.1 211 148.3 208.7 154.1 206.2Z"}, "1": {"w": 181.6, "d": "M32.8 499.4C7.7 499.2 4.9 499 4.9 497.8C4.9 497.1 4.4 496.1 3.8 495.6C3.1 495.1 2.1 492.9 1.3 490.7C-0.1 486.5 -0 486.1 6.5 449.1C7.4 444.2 9.8 430.3 11.8 418.2C13.9 406.1 16.5 391 17.6 384.8C18.7 378.5 22.9 353.9 26.9 330.2C38.5 261 43.7 230.3 46.7 213.8C54 173.8 62.7 122.8 62.7 119.7C62.7 115.8 58.3 117.2 20.7 133.4C11.3 137.4 2.8 140.9 2 141C0 141.4 -0.1 142.8 4.6 116.4C6.6 105 9.3 89.4 10.7 81.6C15.2 55.2 17.8 45.6 20.3 45.6C20.7 45.6 21.2 44.8 21.3 43.9C21.6 42 36.3 35.2 89.8 12.2L118.1 0L149.9 -0L181.8 -0L181.3 4.7C180.7 9.8 179.7 16.2 172.9 55C170.5 69.3 167.4 87.4 166.1 95.3C161.1 126.2 154.9 162 146.9 206C144.2 221.4 139.5 248.4 132.3 290.7C123 345.7 116.5 383.3 115.2 390.1C114.6 393.4 113.6 398.9 113.2 402.3C112.7 405.6 111.8 411 111.1 414.1C110.5 417.2 108.3 429.5 106.2 441.4C98.4 487.1 96.4 498.3 95.9 498.9C95.4 499.3 61.2 499.6 32.8 499.4Z"}, "0": {"w": 318.1, "d": "M56.7 498.8C36.2 494.3 12 474.5 4.5 456.1C-0.2 444.5 -0.9 425.7 2.7 405.4C7.9 376.3 10.7 359.8 13.9 340.1C15.7 328.7 19.4 306.3 22.1 290.4C24.8 274.4 29.4 247.7 32.2 230.8C35.1 214 38.6 193.8 40 186C43.2 167.6 45.3 155.6 52.3 114.2C60.6 64.8 61.4 62 71.5 46.7C76.5 39.2 78.3 37.1 81.8 35C84.3 33.5 87.7 30.3 90.1 27.2C99.2 15.6 112.4 7.4 129.7 2.6L137.4 0.4L197.4 0.2C269.3 -0.1 270 -0 287.5 10.2C297.6 16.1 310.1 32.2 314 44.2C314.7 46.4 315.4 47.3 316.5 47.3C318 47.3 318.1 48.1 318.1 68.9C318.1 90 318.1 90.5 316.5 90.5C315.3 90.5 314.8 91.1 314.8 92.4C314.8 95.4 304.9 153.7 296.5 200.8C294.5 211.9 291.9 226.8 290.7 233.8C289.6 240.9 284.8 269.1 280.1 296.5C275.4 323.9 270.6 351.4 269.6 357.7C261.8 403.3 258.4 422.9 257.3 427.8C249.2 465.1 224.2 491.1 189.5 498.3C182 499.9 178.9 500 121.6 499.9C75.3 499.9 60.5 499.6 56.7 498.8ZM149.8 403.7C151.1 402.6 152.2 397.7 154.5 383.2C158.6 357.5 175.3 259.1 178.7 241.4C179.5 236.6 184.3 208.9 189.2 179.8C194.1 150.7 199.3 119.8 200.8 111.1C203.1 97.4 203.3 95.3 202.3 94.6C201.6 94.2 191.9 93.8 180.5 93.8L160 93.8L159.1 99.7C158.6 103 157.4 110.2 156.5 115.8C155.6 121.4 153.8 132.3 152.5 139.9C151.2 147.5 149.2 159.3 148 166C142.6 198 140.1 212.3 138.6 219.6C137.8 223.9 132.4 254.9 126.8 288.5C121.2 322.1 114.8 360.3 112.5 373.5C108.6 397 107.9 403.6 109.1 404.9C110 405.8 148.6 404.7 149.8 403.7Z"}};

const GLYPHS: Record<string, Glyph> = {
  "0": TRACED["0"],
  "1": TRACED["1"],
  "2": TWO,
  "3": {
    w: W,
    contours: [[[0, 0, 20], [W, 0, R], [W, H, R], [0, H, 20], [0, H - T], [IR, H - T], [IR, 300], [55, 300], [55, 258], [IR, 258 - (IR - 55) * K], [IR, T], [0, T]]],
  },
  "4": TRACED["4"],
  // 2 を上下反転(上の角は角ばらせる)
  "5": { w: W, contours: [TWO.contours[0].map(([x, y, r]) => [x, H - y, y === H ? 0 : r] as Pt)] },
  "6": SIX,
  "7": { w: W, contours: [[[0, 0, 20], [W, 0, R], [W, 190], [132, H], [40, H], [150, T], [0, T]]] },
  "8": TRACED["8"],
  "9": rot180(SIX),
  B: {
    w: W,
    contours: [
      [[0, 0], [W, 0, R], [W, 228], [W - 26, 246], [W, 256], [W, H, R], [0, H]],
      [[S, T], [IR, T], [IR, 190], [S, 190 + (IR - S) * K]],
      [[S, 300], [IR, 300 - (IR - S) * K], [IR, H - T], [S, H - T]],
    ],
  },
  I: { w: 104, contours: [[[0, 0], [104, 0], [104, H], [0, H]]] },
  N: { w: 280, contours: [[[0, 0], [S, 0], [280 - S, 300], [280 - S, 0], [280, 0], [280, H], [280 - S, H], [S, 200], [S, H], [0, H]]] },
  G: {
    w: W,
    contours: [[[0, 0, R], [W, 0, R], [W, 130], [IR, 130], [IR, T], [S, T], [S, H - T], [IR, H - T], [IR, 310], [112, 310], [112, 264], [W, 264 - (W - 112) * K], [W, H, R], [0, H, R]]],
  },
  O: TRACED["0"],
};

const fmt = (n: number) => String(Math.round(n * 10) / 10);

function contourPath(c: Pt[], dx: number): string {
  // 斜体をかけた点
  const pts = c.map(([x, y, r]) => ({ x: x + dx + (H - y) * SLANT, y, r: r ?? 0 }));
  const n = pts.length;
  let d = "";
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    const prev = pts[(i - 1 + n) % n];
    const next = pts[(i + 1) % n];
    if (!p.r) {
      d += `${i === 0 ? "M" : "L"}${fmt(p.x)} ${fmt(p.y)}`;
      continue;
    }
    const toward = (q: { x: number; y: number }) => {
      const len = Math.hypot(q.x - p.x, q.y - p.y);
      const t = Math.min(p.r, len / 2) / len;
      return { x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t };
    };
    const a = toward(prev);
    const b = toward(next);
    d += `${i === 0 ? "M" : "L"}${fmt(a.x)} ${fmt(a.y)}Q${fmt(p.x)} ${fmt(p.y)} ${fmt(b.x)} ${fmt(b.y)}`;
  }
  return d + "Z";
}

const GAP = 18;

/** 絶対座標(M/L/C/Z)だけのパスを x 方向にずらす */
function shiftPath(d: string, dx: number): string {
  if (!dx) return d;
  let isX = true;
  return d.replace(/[MLCZ]|-?\d+(?:\.\d+)?/g, (tok) => {
    if (/[MLCZ]/.test(tok)) return tok;
    const v = isX ? Number(tok) + dx : Number(tok);
    isX = !isX;
    return ` ${fmt(v)}`;
  });
}
const cache = new Map<string, { d: string; width: number }>();

/** 文字列のパスと全体幅(viewBox用) */
export function textPath(text: string): { d: string; width: number } {
  const hit = cache.get(text);
  if (hit) return hit;
  let x = 0;
  let d = "";
  for (const ch of text) {
    const g = (ROUND_GLYPHS[ch] ?? GLYPHS[ch]) as Glyph | undefined;
    if (!g) continue;
    if ("d" in g) {
      d += shiftPath(g.d, x);
      x += g.w + GAP;
    } else {
      for (const c of g.contours) d += contourPath(c, x);
      x += g.w + H * SLANT + GAP;
    }
  }
  const res = { d, width: x - GAP };
  cache.set(text, res);
  return res;
}

const NS = "http://www.w3.org/2000/svg";

/**
 * 書体で描いた SVG 要素を返す。fill は CSS(currentColor)か、"url(#id)" を渡す。
 */
export function numText(text: string, opts: { fill?: string; className?: string } = {}): SVGSVGElement {
  const { d, width } = textPath(text);
  const pad = 6;
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", `${-pad} ${-pad} ${fmt(width + pad * 2)} ${H + pad * 2}`);
  svg.setAttribute("class", `num ${opts.className ?? ""}`.trim());
  svg.setAttribute("aria-label", text);
  svg.setAttribute("role", "img");
  const path = document.createElementNS(NS, "path");
  path.setAttribute("d", d);
  path.setAttribute("fill-rule", "evenodd");
  path.setAttribute("fill", opts.fill ?? "currentColor");
  svg.append(path);
  return svg;
}

/** Tシャツ「Numbers」の配色: 数字ごとの差し色 */
export const DIGIT_COLORS: Record<string, string> = {
  "0": "#4cc3e6",
  "1": "#f26383",
  "2": "#6fd35a",
  "3": "#f9cf4a",
  "4": "#b18cf2",
  "5": "#f26383",
  "6": "#4cc3e6",
  "7": "#f9cf4a",
  "8": "#b18cf2",
  "9": "#6fd35a",
};

const maskCache = new Map<string, { url: string; ratio: number }>();

/** CSS mask-image 用の data URL と縦横比 */
export function maskOf(text: string): { url: string; ratio: number } {
  const hit = maskCache.get(text);
  if (hit) return hit;
  const { d, width } = textPath(text);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fmt(width)} ${H}"><path fill-rule="evenodd" d="${d}"/></svg>`;
  const res = { url: `url("data:image/svg+xml,${encodeURIComponent(svg)}")`, ratio: width / H };
  maskCache.set(text, res);
  return res;
}

/**
 * 書体の形で切り抜いた span。中身の塗りは CSS の background で自由に(ホロ・グリッター等)。
 * className で .holo / .ink などを指定する。
 */
export function glyph(text: string, className = "", style: Record<string, string> = {}): HTMLSpanElement {
  const m = maskOf(text);
  const el = document.createElement("span");
  el.className = `glyph ${className}`.trim();
  el.setAttribute("role", "img");
  el.setAttribute("aria-label", text);
  el.style.setProperty("--mask", m.url);
  el.style.aspectRatio = String(m.ratio);
  for (const [k, v] of Object.entries(style)) el.style.setProperty(k, v);
  return el;
}

/** 数字を1桁ずつ、Tシャツ風の斜め差し色つきで並べる */
export function colorNumber(n: number | string, className = ""): HTMLSpanElement {
  const wrap = document.createElement("span");
  wrap.className = `glyphs ${className}`.trim();
  wrap.setAttribute("aria-label", String(n));
  for (const ch of String(n)) {
    // 差し色の境目を数字ごとにずらして手作業感を出す
    const split = 38 + ((ch.charCodeAt(0) * 37) % 30);
    wrap.append(glyph(ch, "tee", { "--c": DIGIT_COLORS[ch] ?? "#fff", "--split": `${split}%` }));
  }
  return wrap;
}

/** ことみんの顔(小さいロゴ) */
export function numbersLogo(className = ""): HTMLElement {
  const el = document.createElement("img");
  el.className = `kt-face ${className}`.trim();
  el.src = "/kotomin/kotomin-color.png";
  el.alt = "ことみん";
  return el;
}

/** イベントロゴ「ことみんカンファレンス」 */
export function eventLogo(className = ""): HTMLElement {
  const el = document.createElement("img");
  el.className = `event-logo kt-logo ${className}`.trim();
  el.src = "/kotomin/logo.png";
  el.alt = "ことみんカンファレンス";
  return el;
}

/** タイトルロゴ「ことみんカンファレンス + BINGO」 */
export function titleLogo(className = ""): HTMLElement {
  const wrap = document.createElement("div");
  wrap.className = `title-logo ${className}`.trim();
  wrap.setAttribute("aria-label", "ことみん BINGO");
  const bingo = document.createElement("span");
  bingo.className = "title-bingo";
  bingo.append(...["B", "I", "N", "G", "O"].map((l) => glyph(l, "holo")));
  wrap.append(eventLogo("title-kt"), bingo);
  return wrap;
}
