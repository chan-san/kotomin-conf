/**
 * ことみんカンファレンス〜ことみん生誕祭2026スペシャル〜 のシードデータ。
 * 招待制で参加者は当日その場で登録する(名前+アイコン)。ここには主役だけ入れておく。
 * (リセットしてもシードデータは消えない)
 */

export const EVENT = {
  title: "ことみんカンファレンス",
  subtitle: "〜ことみん生誕祭2026スペシャル〜",
  date: "2026-12-14",
  venue: "ファインディ株式会社 イベントスペース(大崎駅直結)",
  hashtag: "#ことみんカンファレンス",
  /** 主役の参加者ID */
  star: "kotomin",
  birthday: "12月16日",
};

/** タイムテーブル(日本時間) */
export const SCHEDULE: { time: string; title: string; scene?: string }[] = [
  { time: "18:30", title: "受付開始" },
  { time: "19:00", title: "オープニング・ことみんのトーク", scene: "lt" },
  { time: "19:30", title: "かんぱい 🥂・パーティ", scene: "kanpai" },
  { time: "20:00", title: "コンテンツ(ビンゴなど)", scene: "bingo" },
  { time: "21:00", title: "ハッピーバースデー 🎂", scene: "ending" },
  { time: "21:20", title: "集合写真 📷", scene: "photo" },
  { time: "21:30", title: "おひらき" },
  { time: "22:00", title: "完全撤収" },
];

export interface SeedParticipant {
  id: string;
  name: string;
  /** 表示用の番号(なくてよい) */
  number?: string;
  /** アイコン */
  icon: string;
  /** 写真(本人が自分を見つけやすいように) */
  photo?: string;
  connpass?: string;
}

/** 最初からいる参加者(主役)。ほかの人は当日「はじめて参加」から自分で登録する */
export const PARTICIPANTS: SeedParticipant[] = [
  { id: "kotomin", name: "ことみん", number: "1216", icon: "/kotomin/kotomin-color.png", photo: "/kotomin/icon.jpg" },
];

/** その場登録できる人数の上限 */
export const MAX_GUESTS = 150;

/** 景品(仮)。当日は投影画面の ⚙ から名前・数を編集できる。image は public/ に置く(なければ絵文字) */
export const PRIZES: { id: string; name: string; emoji: string; total: number; tier: string; note?: string; image?: string }[] = [
  { id: "z1", tier: "ことみん賞", name: "ことみんセレクトのお土産", emoji: "🎁", total: 3 },
  { id: "z2", tier: "ピンク賞", name: "ピンクのなにか", emoji: "💗", total: 5 },
  { id: "z3", tier: "おめでと賞", name: "お菓子セット", emoji: "🍬", total: 10 },
];

/** スポンサー(個人運営なのでなし) */
export const SPONSORS: { id: string; name: string; kind: string }[] = [];

/** お祝いメッセージ(ふわふわ出てきて、押すと投稿・集計される) */
export const CHEERS: { id: string; text: string; emoji: string }[] = [
  { id: "hbd", text: "ことみんおめでとう！", emoji: "🎂" },
  { id: "love", text: "ことみん大好き！", emoji: "💖" },
  { id: "pink", text: "ピンクかわいい！", emoji: "🎀" },
  { id: "friend", text: "はじめましての人と話せた！", emoji: "🤝" },
  { id: "fun", text: "めっちゃ楽しい！", emoji: "🤩" },
  { id: "cake", text: "ケーキおいしい！", emoji: "🍰" },
  { id: "drink", text: "かんぱい！", emoji: "🥂" },
  { id: "again", text: "来年もやりたい！", emoji: "🔁" },
  { id: "thanks-org", text: "ことみん主催ありがとう！", emoji: "🙏" },
  { id: "venue", text: "ファインディさん会場ありがとう！", emoji: "🏙️" },
];

/**
 * LT。slides は次のいずれか(当日は投影画面の ⚙ から PDF アップロード / Googleスライド取り込みで差し替えもできる):
 *  - { type: "images", base: "/slides/opening/", count: 10, ext: "png" } → base + "1.png" 〜
 *  - { type: "pdf", url: "/slides/opening.pdf" }  (public/ に置いた PDF)
 *  - { type: "embed", url: "https://docs.google.com/presentation/d/.../embed" }
 */
/** オープニングデッキのステップ数(src/deck/opening.ts の steps の合計 + スライド枚数) */
export const OPENING_STEPS = 22;

export type Slides =
  | { type: "images"; base: string; count: number; ext: string }
  | { type: "pdf"; url: string }
  /** このアプリ内の HTML デッキ(#N でステップが進み、ぬるぬる動く) */
  | { type: "deck"; url: string; steps: number }
  | { type: "embed"; url: string }
  | null;
export const LTS: { id: string; title: string; speaker: string; minutes: number; slides: Slides }[] = [
  { id: "opening", title: "オープニング", speaker: "主催", minutes: 5, slides: { type: "deck", url: "/slides/opening/", steps: OPENING_STEPS } },
  { id: "talk", title: "ことみんのトーク", speaker: "ことみん", minutes: 20, slides: null },
  { id: "c1", title: "コンテンツ 1", speaker: "", minutes: 10, slides: null },
  { id: "c2", title: "コンテンツ 2", speaker: "", minutes: 10, slides: null },
  { id: "c3", title: "コンテンツ 3", speaker: "", minutes: 10, slides: null },
];

/** ポイント(意味はないけどドパドパ) */
export const POINTS = {
  checkin: 100,
  stamp: 1,
  comment: 5,
  cheer: 10,
  photo: 20,
  superchat: 15,
  reach: 50,
  bingo: 300,
};
