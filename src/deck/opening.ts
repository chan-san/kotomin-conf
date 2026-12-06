/**
 * オープニングのスライド(ぬるぬる動く HTML デッキ)。
 * - 1920x1080 のステージを画面に合わせて拡大縮小
 * - ステップ番号は URL の #N (1始まり)。アプリの LT シーンから埋め込まれ、#N が変わるとアニメーションで遷移
 * - 単体で開いたときは ← → / スペース / クリックで操作
 * ステップ数を変えたら src/seed/event.ts の OPENING_STEPS(steps の合計 + 枚数)も合わせる
 */
import qrcode from "qrcode-generator";
import { CHEERS, EVENT, PRIZES, SCHEDULE } from "../seed/event";
import { h } from "../client/common";
import { runDeck, type Slide } from "./runtime";

const JOIN_URL = `${location.origin}/`;

const it = (step: number, ...children: (Node | string)[]) => h("div", { class: "it", "data-s": String(step) }, ...children);
const big = (t: string | Node, cls = "") => h("h1", { class: `big ${cls}`, "data-s": "0" }, t);

function qr(text: string): HTMLElement {
  const q = qrcode(0, "M");
  q.addData(text);
  q.make();
  const box = h("div", { class: "qr" });
  box.innerHTML = q.createSvgTag({ cellSize: 8, margin: 2, scalable: true });
  return box;
}

function phone(...children: (Node | string)[]) {
  return h("div", { class: "phone" }, h("div", { class: "phone-notch" }), h("div", { class: "phone-screen" }, ...children));
}

const SLIDES: Slide[] = [
  {
    id: "title",
    steps: 1,
    build(el) {
      el.append(
        h("p", { class: "t-sub it", "data-s": "0" }, EVENT.subtitle),
        h("p", { class: "t-date it", "data-s": "0" }, "2026.12.14 ", h("small", {}, "(MON)"), " 19:00〜 / 大崎"),
        h("p", { class: "t-catch it", "data-s": "1" }, "きてくれて ", h("b", {}, "ありがとう"), "！"),
      );
    },
  },
  {
    id: "phone",
    steps: 3,
    build(el) {
      el.append(
        h("p", { class: "kicker it", "data-s": "0" }, "まずは"),
        big("スマホを出して！", "it"),
        h(
          "div",
          { class: "join" },
          h("div", { class: "join-qr it", "data-s": "1" }, qr(JOIN_URL), h("p", { class: "join-tag" }, EVENT.hashtag)),
          h(
            "div",
            { class: "join-steps" },
            it(1, h("div", { class: "jstep" }, h("i", {}, "1"), "QRを読み込む")),
            it(2, h("div", { class: "jstep" }, h("i", {}, "2"), "「はじめての人」ボタンで", h("br"), "名前とアイコンを決める")),
            it(3, h("div", { class: "jstep" }, h("i", {}, "3"), "スクリーンに", h("br"), "WELCOME!! が出たら成功")),
          ),
          h(
            "div",
            { class: "join-phone it", "data-s": "2" },
            phone(h("img", { class: "ph-logo", src: "/kotomin/logo.png", alt: "" }), h("p", { class: "ph-k" }, "ようこそ！"), h("div", { class: "ph-btn" }, "はじめての人は ここから参加 ✨"), h("div", { class: "ph-name" }, "名前"), h("div", { class: "ph-icons" }, ..."🐶🐱🐰🦊🐼🐨🐸🐧".split(/(?:)/u).map((e) => h("span", {}, e)))),
          ),
        ),
      );
    },
  },
  {
    id: "about",
    steps: 2,
    build(el) {
      el.append(
        h("p", { class: "kicker it", "data-s": "0" }, "ことみんカンファレンスとは"),
        h(
          "div",
          { class: "about" },
          h("img", { class: "about-face it", "data-s": "0", src: "/kotomin/icon.jpg", alt: "" }),
          h(
            "div",
            { class: "about-text" },
            it(0, h("h1", { class: "big" }, "ことみんの", h("br"), "お誕生日会です！🎂")),
            it(1, h("p", { class: "about-line" }, "テックカンファレンスが趣味なのでこのタイトルですが、", h("b", {}, "技術イベントではありません"))),
            it(2, h("p", { class: "about-line" }, "お誕生日は ", h("b", { class: "pink-word" }, EVENT.birthday), " です！")),
          ),
        ),
      );
    },
  },
  {
    id: "rules",
    steps: 2,
    build(el) {
      const rule = (s: number, n: string, title: Node | string, desc: string) => it(s, h("div", { class: "rule" }, h("i", {}, n), h("div", {}, h("b", {}, title), h("span", {}, desc))));
      el.append(
        h("p", { class: "kicker it", "data-s": "0" }, "参加者の心得"),
        big("今日はこれだけ！", "it"),
        h(
          "div",
          { class: "rules" },
          rule(1, "1", h("span", {}, "ドレスコード「", h("span", { class: "pink-word" }, "ピンク"), "」"), "ピンクの服・小物でみんなで楽しもう(任意です！)"),
          rule(2, "2", "交流を楽しもう！", "ことみんのお友達 ↔ ことみんのお友達 で仲良くなってね。はじめましての人とも話そう！"),
        ),
      );
    },
  },
  {
    id: "actions",
    steps: 3,
    build(el) {
      const row = (s: number, icon: string, title: string, desc: string) => it(s, h("div", { class: "act" }, h("span", { class: "act-ic" }, icon), h("div", {}, h("b", {}, title), h("span", {}, desc))));
      const first = CHEERS[0];
      el.append(
        h("p", { class: "kicker it", "data-s": "0" }, "スマホでできること"),
        big("どんどん送ろう", "it"),
        h(
          "div",
          { class: "acts" },
          row(1, "🎉", "スタンプ・コメント", "送るとこのスクリーンに流れます。いま送ってみて！"),
          row(2, first.emoji, "お祝いボタン", `「${first.text}」がふわっと出てきたらタップ`),
          row(3, "📷", "写真", "撮った写真もスクリーンに出せます"),
          row(3, "✨", "ポイント", "送るほど貯まる。最後に TOP10 を発表！"),
        ),
      );
    },
  },
  {
    id: "timetable",
    steps: 1,
    build(el) {
      el.append(
        h("p", { class: "kicker it", "data-s": "0" }, "このあと"),
        big("タイムテーブル", "it"),
        h("ol", { class: "tt it", "data-s": "1" }, ...SCHEDULE.map((s) => h("li", {}, h("time", {}, s.time), h("span", {}, s.title)))),
      );
    },
  },
  {
    id: "bingo",
    steps: 1,
    build(el) {
      const total = PRIZES.reduce((n, z) => n + z.total, 0);
      el.append(
        h("p", { class: "kicker it", "data-s": "0" }, "お楽しみ"),
        h("h1", { class: "big it", "data-s": "0" }, "BINGO ", h("span", { class: "pink-word" }, `景品${total}個`)),
        h("div", { class: "pz" }, ...PRIZES.map((z, i) => {
          const c = h("div", { class: "pz-item it", "data-s": "1" }, z.image ? h("img", { src: z.image, alt: "" }) : h("span", { class: "pz-emoji" }, z.emoji), h("b", {}, z.name), h("small", {}, `${z.tier} ×${z.total}`));
          c.style.setProperty("--d", `${i * 0.08}s`);
          return c;
        })),
      );
    },
  },
  {
    id: "enjoy",
    steps: 1,
    build(el) {
      el.append(
        h("h1", { class: "enjoy it", "data-s": "0" }, ...[..."楽しもう！"].map((c, i) => {
          const s = h("span", {}, c);
          s.style.setProperty("--i", String(i));
          return s;
        })),
        it(1, h("p", { class: "next" }, "まずは ", h("b", {}, "ことみんのトーク"), " から！")),
      );
    },
  },
];

runDeck(SLIDES);
