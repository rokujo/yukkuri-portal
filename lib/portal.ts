import appsData from "@/data/apps.json";
import type { AppData, AppsJson, Subject } from "./apps";

export type PortalSubject =
  | "すべて"
  | "新着"
  | "英語"
  | "国語"
  | "数学"
  | "理科"
  | "地歴"
  | "公民"
  | "情報Ⅰ"
  | "学習法・資料";

type PortalGroupName = Exclude<PortalSubject, "すべて" | "新着">;

export const PORTAL_SUBJECTS: PortalSubject[] = [
  "すべて",
  "新着",
  "英語",
  "国語",
  "数学",
  "理科",
  "地歴",
  "公民",
  "情報Ⅰ",
  "学習法・資料",
];

const GROUP_ORDER: PortalGroupName[] = [
  "英語",
  "国語",
  "数学",
  "理科",
  "地歴",
  "公民",
  "情報Ⅰ",
  "学習法・資料",
];

const SUBJECT_TO_GROUP: Record<Subject, PortalGroupName> = {
  english: "英語",
  japanese: "国語",
  math: "数学",
  chemistry: "理科",
  biology: "理科",
  physics: "理科",
  history: "地歴",
  civics: "公民",
  information: "情報Ⅰ",
  general: "学習法・資料",
};

type CopyOverride = {
  title?: string;
  desc?: string;
  meta?: string;
  searchExtra?: string;
  order?: number;
};

const PORTAL_COPY_OVERRIDES: Record<string, CopyOverride> = {
  // 英語
  "english-yukkuri2000": {
    title: "ゆっくり英単語2000",
    desc: "大学受験でよく出る2,000語。頻度順に覚えられます。",
    meta: "覚える・暗記カード",
    searchExtra: "大学受験 頻度順",
    order: 1,
  },
  anki: {
    title: "自分で作る暗記カード",
    desc: "覚えたい単語や表現を登録して復習できます。例文や和訳も作成しやすい構成です。",
    meta: "覚える・暗記カード",
    searchExtra: "自作 単語",
    order: 2,
  },
  "english-grammar": {
    title: "英文法・語法 1000問",
    desc: "英文法・語法の問題を1,000問以上収録した暗記カードです。",
    meta: "覚える・暗記カード",
    searchExtra: "1000問",
    order: 3,
  },
  "english-en-ja": {
    title: "暗記英文 中学231・高校862",
    desc: "英作文の基礎体力をつくる暗記カード。意外と抜けやすい中学レベルから収録。",
    meta: "覚える・暗記カード",
    searchExtra: "英作文",
    order: 4,
  },
  "english-yukkuri2000-reader": {
    title: "ゆっくり速単2000",
    desc: "ゆっくり英単語2000の全2,000語を、レベル別の100本の英文で読むアプリ。音声読み上げ・タップ辞書・和訳切替つき。",
    meta: "解く・長文読解",
    searchExtra: "速単 速読 長文 語彙 単語 音声 辞書 100本",
    order: 5,
  },
  "english-yukkuri2000-story": {
    title: "ゆっくり物語英単語",
    desc: "大学受験の必須単語を織り込んだ約15,000語の長編物語。チェック問題つき。",
    meta: "解く・長文読解",
    searchExtra: "長編 物語",
    order: 6,
  },
  "english-writing-prompt": {
    title: "和文英訳を、自分のAIに添削させる",
    desc: "基礎231・標準258・応用100問＋自由入力。ChatGPTなどに貼る指示文を作ります。採点は目安です。",
    meta: "書く・AI添削",
    searchExtra: "和文英訳 英作文 添削 AI プロンプト",
    order: 7,
  },
  "english-free-writing-prompt": {
    title: "自由英作文を、自分のAIに添削させる",
    desc: "収録30問＋自由入力。お題・語数・英文から、語数自動計測つきの添削指示文を作ります。採点は目安です。",
    meta: "書く・AI添削",
    searchExtra: "自由英作文 英作文 添削 AI プロンプト 語数",
    order: 8,
  },

  // 国語
  "japanese-kobun-tangoi": {
    title: "ゆっくり古文単語300",
    desc: "「ゆっくり古文速単」と連動した重要古文単語300語の暗記カード。速単と併用して効率よく定着できます。",
    meta: "覚える・暗記カード",
    searchExtra: "古文 単語 300 速単 連動",
    order: 1,
  },
  "japanese-kobun-sokutan": {
    title: "ゆっくり古文速単",
    desc: "重要古文単語300語を古典原文全40編＋補遺で完全網羅。「ゆっくり古文単語300」と連動し、文法・古文常識も学べます。",
    meta: "解く・読解演習",
    searchExtra: "古文 速単 300語 40編 文法 古文常識 連動",
    order: 2,
  },
  "japanese-kobun-100": {
    title: "古文読解100本ノック",
    desc: "古文の読解問題を100問収録。数をこなして読む感覚をつかめます。",
    meta: "解く・読解演習",
    searchExtra: "古文 読解",
    order: 3,
  },
  "japanese-kanbun-reading": {
    title: "漢文読解問題集",
    desc: "漢文の読解演習。いまは30問を収録しています。",
    meta: "解く・読解演習",
    searchExtra: "漢文 読解",
    order: 4,
  },
  "japanese-kanbun-kukei": {
    title: "漢文句形100＋重要漢字100",
    desc: "大学入試必須の漢文句形100と重要漢字100を、縦書き・訓点付きで収録した暗記カードです。",
    meta: "覚える・暗記カード",
    searchExtra: "漢文 句形 重要漢字 訓点",
    order: 5,
  },
  "japanese-kobun-genji": {
    title: "源氏物語 学習文庫",
    desc: "全54帖に対応。現代語訳と詳しい解説つきで、和歌・敬語・古文常識までまとめて学べます。",
    meta: "調べる・現代語訳",
    searchExtra: "源氏物語 学習文庫 54帖 全54帖 古文 現代語訳 和歌 敬語",
    order: 6,
  },

  // 数学
  "math-formula-drill": {
    title: "数学公式即答ドリル",
    desc: "sin60°や弧度法、微積分の定番公式までスマホで即答トレーニング。自動送り・図解つき。",
    meta: "覚える・公式ドリル",
    searchExtra: "公式 ドリル 基礎 数Ⅲ",
    order: 1,
  },
  "math-shote-drill": {
    title: "数学初手瞬殺ドリル",
    desc: "紙とペン不要。問題を見た瞬間に「最初の一手」を見抜くⅠAⅡBC〜数Ⅲのスマホ演習です。",
    meta: "解く・解法ドリル",
    searchExtra: "初手 定石 共テ 国公立二次 数Ⅲ",
    order: 2,
  },
  "math-debug-drill": {
    title: "数学記述答案デバッグ",
    desc: "正しそうな記述答案から最初に論理が崩れた1行をタップで見抜く、減点防止トレーニングです。",
    meta: "解く・記述対策",
    searchExtra: "記述 添削 減点対策 国公立二次 数Ⅲ",
    order: 3,
  },

  // 理科
  "physics-formula-drill": {
    title: "物理公式・法則 即答ドリル",
    desc: "力学・熱力学・波動・電磁気・原子の定番公式をスマホで即答トレーニング。自動送り・図解つき。",
    meta: "覚える・公式ドリル",
    searchExtra: "物理 公式 法則 力学 熱力学 波動 電磁気 原子 単位 次元",
    order: 1,
  },
  "physics-shote-drill": {
    title: "物理初手瞬殺ドリル",
    desc: "紙とペン不要。問題を見た瞬間に「最初の一手（立式方針）」を見抜く高校物理のスマホ演習です。",
    meta: "解く・解法ドリル",
    searchExtra: "物理 初手 定石 立式 力学 熱力学 波動 電磁気 原子 共テ 国公立二次",
    order: 2,
  },
  "chemistry-memorize": {
    title: "化学暗記帳",
    desc: "半反応式、無機の色・沈殿、有機の反応など、覚えることが多い範囲を復習できます。",
    meta: "覚える・復習",
    searchExtra: "化学 無機 有機 半反応式",
    order: 3,
  },
  "chemistry-basic-anki": {
    title: "化学基礎問題集",
    desc: "共通テストに必要な基本事項をひととおり確認できます。",
    meta: "覚える・暗記カード",
    searchExtra: "化学基礎 共テ",
    order: 4,
  },
  "biology-basic-anki": {
    title: "生物基礎問題集",
    desc: "赤シートの代わりに使える、共通テスト向けの生物基礎カードです。",
    meta: "覚える・暗記カード",
    searchExtra: "生物基礎 共テ",
    order: 5,
  },
  "biology-kyote-drill": {
    title: "共テ・センター生物 問題演習",
    desc: "知識確認から考察問題まで幅広く解ける演習ツールです。",
    meta: "解く・共テ演習",
    searchExtra: "共テ センター生物",
    order: 6,
  },

  // 地歴
  "history-world": {
    title: "世界史用語集",
    desc: "標準3,800語と発展1,200語の暗記カードです。",
    meta: "覚える・暗記カード",
    searchExtra: "3800 1200",
    order: 1,
  },
  "history-japanese": {
    title: "日本史用語集",
    desc: "標準4,300語と発展1,900語の暗記カードです。",
    meta: "覚える・暗記カード",
    searchExtra: "4300 1900",
    order: 2,
  },
  "history-geography": {
    title: "地理用語集",
    desc: "共通テスト向けに基本用語を早めに固めて、過去問へ進むためのカードです。",
    meta: "覚える・暗記カード",
    searchExtra: "共テ",
    order: 3,
  },
  "history-geo-drill": {
    title: "共テ地理 資料読解300問",
    desc: "資料・統計・地図の読解問題を300問収録しています。",
    meta: "解く・共テ演習",
    searchExtra: "統計 地図 資料読解",
    order: 4,
  },
  "history-3d-drill": {
    title: "歴史立体化ドリル",
    desc: "用語は覚えたのに、出来事の前後関係や因果関係がつながらない人向けの教材です。",
    meta: "解く・歴史演習",
    searchExtra: "因果関係 前後関係",
    order: 5,
  },
  "history-essay-prompt": {
    title: "世界史・日本史の論述を、自分のAIに本番基準で添削させる",
    desc: "世界史123問・日本史150問＋自由入力。字数自動計測と採点基準つきの指示文を作ります。採点は目安です。",
    meta: "書く・AI添削",
    searchExtra: "論述 記述 添削 AI プロンプト",
    order: 6,
  },

  // 公民
  "civics-public": {
    title: "公共用語集",
    desc: "政経・倫理の前段階になる基本用語と発展カードです。",
    meta: "覚える・暗記カード",
    searchExtra: "共テ",
    order: 1,
  },
  "civics-politics-economy": {
    title: "政経用語集",
    desc: "公共と重複なし。公共と合わせて1,400語、発展カードも収録。",
    meta: "覚える・暗記カード",
    searchExtra: "政治 経済 共テ 1400",
    order: 2,
  },
  "civics-ethics": {
    title: "倫理用語集",
    desc: "公共と重複なし。公共と合わせて1,600語、現代文の読解土台にもなります。",
    meta: "覚える・暗記カード",
    searchExtra: "現代文 共テ 1600",
    order: 3,
  },
  "civics-seikei-ox": {
    title: "共テ政経 ○✕問題集",
    desc: "共通テスト政治・経済の正誤判定を、スキマ時間に確認できます。",
    meta: "解く・共テ演習",
    searchExtra: "政治 経済",
    order: 4,
  },
  "civics-ethics-ox": {
    title: "共テ倫理 ○✕問題集",
    desc: "思想と用語の理解を、テンポよく○✕で確認できます。",
    meta: "解く・共テ演習",
    searchExtra: "倫理",
    order: 5,
  },

  // 情報Ⅰ
  "information-words": {
    title: "情報Ⅰ 用語集",
    desc: "現役のIT技術者が選んだ、あまり見かけない情報Ⅰの暗記カードです。",
    meta: "覚える・暗記カード",
    searchExtra: "情報 情報Ⅰ",
    order: 1,
  },

  // 学習法・資料
  "general-sel": {
    title: "スタディ・エビデンス・ラボ（SEL）",
    desc: "よくある勉強法100個を科学的裏付けで分析し、Tier（ランク）と塾長コメントつきで解説しています。",
    meta: "調べる・勉強法",
    searchExtra: "スタディ エビデンス ラボ SEL 勉強法 科学 Tier",
    order: 1,
  },
  "general-kyote-30years": {
    title: "共通テスト・センター試験 30年分の資料集",
    desc: "1997〜2026年の全科目の情報を30年分まとめました（問題文の転載はありません）。",
    meta: "調べる・資料集",
    searchExtra: "共通テスト センター試験 30年 資料集 1997 2026",
    order: 2,
  },
};

export type PortalItem = {
  id: string;
  title: string;
  desc: string;
  meta: string;
  url: string;
  group: PortalGroupName;
  subject: Subject;
  searchText: string;
  order: number;
  lastUpdated: string;
  isNew: boolean;
};

export type PortalGroup = {
  name: PortalGroupName;
  items: PortalItem[];
};

const NEW_DAYS_WINDOW = 14;

function isWithinDaysJst(
  dateStr: string,
  days: number,
  now: Date = new Date()
): boolean {
  const parsed = /^\d{4}-\d{2}-\d{2}$/.test(dateStr)
    ? new Date(`${dateStr}T00:00:00+09:00`)
    : new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return false;
  const diffDays = (now.getTime() - parsed.getTime()) / (1000 * 60 * 60 * 24);
  return diffDays >= 0 && diffDays <= days;
}

export type PortalPick = {
  id: string;
  purpose: string;
  title: string;
  desc: string;
  url: string;
  subject: Subject;
};

export const PORTAL_PICKS: PortalPick[] = [
  {
    id: "information-words",
    purpose: "覚える｜情報Ⅰ",
    title: "情報Ⅰ 用語集",
    desc: "現役のIT技術者が選んだ、あまり見かけない情報Ⅰの暗記カードです。",
    url: "https://anki-seven-black.vercel.app/decks/joho1",
    subject: "information",
  },
  {
    id: "japanese-kobun-100",
    purpose: "解く｜国語",
    title: "古文読解100本ノック",
    desc: "古文の読解問題を100問収録。数をこなして読む感覚をつかめます。",
    url: "https://greenfrog.sakura.ne.jp/jpc100",
    subject: "japanese",
  },
  {
    id: "english-writing-prompt",
    purpose: "書く｜英語",
    title: "和文英訳を、自分のAIに添削させる",
    desc: "基礎231・標準258・応用100問＋自由入力。本番基準かつ丁寧に返す指示文を作ります。採点は目安です。",
    url: "https://prompt-tool-snowy.vercel.app/?tab=writing",
    subject: "english",
  },
];

function deriveMeta(app: AppData): string {
  if (app.techStack?.includes("Anki")) return "覚える・暗記カード";
  if (app.category === "drill") return "解く・演習";
  if (app.category === "memorize") return "覚える・復習";
  if (app.category === "reading") return "解く・読解演習";
  if (app.category === "writing" || app.category === "essay") return "書く・AI添削";
  if (app.category === "study-method" || app.category === "exam") return "調べる・資料";
  return "学習道具";
}

export function getPortalGroups(): PortalGroup[] {
  const data = appsData as AppsJson;
  const liveApps = data.apps.filter(
    (app) =>
      app.status !== "planned" &&
      app.status !== "development" &&
      Boolean(app.url && app.url.trim() !== "")
  );

  const buckets = new Map<PortalGroupName, PortalItem[]>();
  for (const group of GROUP_ORDER) {
    buckets.set(group, []);
  }

  const now = new Date();
  for (const app of liveApps) {
    const group = SUBJECT_TO_GROUP[app.subject];
    const override = PORTAL_COPY_OVERRIDES[app.id];
    const title = override?.title ?? app.name;
    const desc = override?.desc ?? app.description;
    const meta = override?.meta ?? deriveMeta(app);
    const searchText = [
      title,
      app.name,
      desc,
      group,
      meta,
      override?.searchExtra ?? "",
      ...app.tags,
    ]
      .join(" ")
      .toLowerCase();

    buckets.get(group)!.push({
      id: app.id,
      title,
      desc,
      meta,
      url: app.url,
      group,
      subject: app.subject,
      searchText,
      order: override?.order ?? 999,
      lastUpdated: app.lastUpdated,
      isNew: isWithinDaysJst(app.lastUpdated, NEW_DAYS_WINDOW, now),
    });
  }

  return GROUP_ORDER.map((name) => {
    const items = buckets.get(name)!;
    items.sort((a, b) => a.order - b.order);
    return { name, items };
  }).filter((g) => g.items.length > 0);
}

export function getRecentPortalItems(
  groups: PortalGroup[],
  limit: number = 3
): PortalItem[] {
  return groups
    .flatMap((g) => g.items)
    .filter((item) => item.isNew)
    .sort((a, b) => b.lastUpdated.localeCompare(a.lastUpdated))
    .slice(0, limit);
}
