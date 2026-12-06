/**
 * 隠しコマンド「omedeto」(イベントサイトと同じ)。
 * キーボードで omedeto と打つか、ことみんの顔(ロゴ)を5回タップするとクラッカーが鳴る。
 */
import { h } from "./common";
import { confetti } from "./fx";

const COMMAND = "omedeto";
let playing = false;

export function celebrate() {
  if (playing) return;
  playing = true;
  confetti(160);
  const face = h("img", { class: "omedeto-face", src: "/kotomin/kotomin-color.png", alt: "", "aria-hidden": "true" });
  const word = h("div", { class: "omedeto-word", "aria-live": "polite" }, "🎉 おめでとう〜！ 🎂");
  document.body.append(face, word);
  setTimeout(() => {
    face.remove();
    word.remove();
    playing = false;
  }, 3000);
}

export function startOmedeto() {
  let typed = "";
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || !e.key || e.key.length !== 1) return;
    const t = e.target as HTMLElement | null;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
    typed = (typed + e.key.toLowerCase()).slice(-COMMAND.length);
    if (typed === COMMAND) {
      typed = "";
      celebrate();
    }
  });
}

/** この要素を5回タップ(1.5秒以内)すると発動 */
export function tapToCelebrate(el: HTMLElement) {
  let taps = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  el.style.cursor = "pointer";
  el.addEventListener("click", () => {
    el.classList.remove("is-tapped");
    void el.offsetWidth;
    el.classList.add("is-tapped");
    taps++;
    clearTimeout(timer);
    timer = setTimeout(() => (taps = 0), 1500);
    if (taps >= 5) {
      taps = 0;
      celebrate();
    }
  });
}
