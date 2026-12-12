import type { SeasonKey } from "../utils/season";

export interface LineupItem {
  name: string;
  en: string;
  note: string;
  image: string;
}

export interface CareTipItem {
  question: string;
  answer: string;
}

export interface SeasonConfig {
  key: SeasonKey;
  label: string;
  period: string;
  accentColor: string;
  badgeBgColor: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  messageTitle: string;
  messageBody: string;
  lineup: LineupItem[];
  careTips: CareTipItem[];
}

export const SEASON_CONFIG: Record<SeasonKey, SeasonConfig> = {
  spring: {
    key: "spring",
    label: "SPRING",
    period: "3.1 – 5.31",
    accentColor: "#5F7F62",
    badgeBgColor: "#EEF3EE",
    heroTitle: "やわらかな光と、芽吹きの花苗。",
    heroSubtitle: "春の庭やベランダに迎える、季節の花と寄せ植えのご案内",
    heroImage: "https://placehold.co/1200x900/EAECE6/4A5247?text=Spring+Hero",
    messageTitle: "一鉢から始まる、春の気配",
    messageBody:
      "朝晩の空気が少しずつ緩み、草木が目を覚ます季節。初めての方でも育てやすい花苗や、玄関先を軽やかに彩る寄せ植えを取り揃えています。",
    lineup: [
      {
        name: "季節の寄せ植え",
        en: "Seasonal plants",
        note: "春らしい色合わせで仕立てた一鉢",
        image: "https://placehold.co/800x600/EAECE6/4A5247?text=Spring+01",
      },
      {
        name: "草花苗",
        en: "Flower seedlings",
        note: "花壇や鉢植えに使いやすい定番の苗",
        image: "https://placehold.co/800x600/EAECE6/4A5247?text=Spring+02",
      },
      {
        name: "ハーブ・香りの植物",
        en: "Herbs",
        note: "日々の暮らしにそっと香りを添える苗",
        image: "https://placehold.co/800x600/EAECE6/4A5247?text=Spring+03",
      },
    ],
    careTips: [
      {
        question: "春に迎えた花苗は、いつ植え替えるのがよいですか？",
        answer:
          "ポット苗のままでもしばらく楽しめますが、根が回ってきたら一回り大きな鉢や花壇へ植え替えると株が健やかに育ちます。",
      },
      {
        question: "水やりの時間帯に決まりはありますか？",
        answer:
          "気温が落ち着いている朝のうちに与えるのが基本です。土の表面が乾いたのを確認してからたっぷり与えます。",
      },
    ],
  },
  summer: {
    key: "summer",
    label: "SUMMER",
    period: "6.1 – 8.31",
    accentColor: "#3D6B63",
    badgeBgColor: "#E9F0EE",
    heroTitle: "強い日差しの中でも、瑞々しく。",
    heroSubtitle: "暑さに順応する植物と、夏を乗り切るお手入れの工夫",
    heroImage: "https://placehold.co/1200x900/E6ECEA/3B4B47?text=Summer+Hero",
    messageTitle: "緑の陰影と、水やりのリズム",
    messageBody:
      "日差しが強まり、植物の生長スピードが上がる夏。暑さに強い草花や観葉植物とともに、蒸れや乾燥を防ぐ管理のポイントをまとめました。",
    lineup: [
      {
        name: "暑さに強い花苗",
        en: "Summer flowers",
        note: "真夏の陽射しにも負けにくい品種",
        image: "https://placehold.co/800x600/E6ECEA/3B4B47?text=Summer+01",
      },
      {
        name: "観葉植物",
        en: "Houseplants",
        note: "室内の空気を涼やかに整えるグリーン",
        image: "https://placehold.co/800x600/E6ECEA/3B4B47?text=Summer+02",
      },
      {
        name: "用土・鉢底資材",
        en: "Soil & drainage",
        note: "水はけと通気性を保つための基本資材",
        image: "https://placehold.co/800x600/E6ECEA/3B4B47?text=Summer+03",
      },
    ],
    careTips: [
      {
        question: "夏の水やりで気をつけることは何ですか？",
        answer:
          "日中の高温時に水を与えると鉢内の温度が上がることがあるため、朝か夕方の涼しい時間帯に行うのが安心です。",
      },
      {
        question: "葉が黄色くなったり元気がないときは？",
        answer:
          "西日の当たりすぎや鉢皿にたまった水の放置が原因になることがあります。置き場所と水はけを見直してみてください。",
      },
    ],
  },
  autumn: {
    key: "autumn",
    label: "AUTUMN",
    period: "9.1 – 11.30",
    accentColor: "#7C5843",
    badgeBgColor: "#F3ECE7",
    heroTitle: "深まる色合いと、実りの季節。",
    heroSubtitle: "秋の花苗・鉢花・植え替えに適した心地よいシーズン",
    heroImage: "https://placehold.co/1200x900/EFEAE5/534339?text=Autumn+Hero",
    messageTitle: "落ち着きを取り戻す、秋の植物たち",
    messageBody:
      "夏の暑さが和らぎ、花の色味がぐっと深まる秋。秋植えの草花や寄せ植え、春に向けた土づくりなど、植物と向き合いやすい季節です。",
    lineup: [
      {
        name: "秋の花苗・ビオラ類",
        en: "Autumn seedlings",
        note: "秋から長く楽しめる定番の苗もの",
        image: "https://placehold.co/800x600/EFEAE5/534339?text=Autumn+01",
      },
      {
        name: "秋の寄せ植え",
        en: "Seasonal arrangements",
        note: "落ち着いたトーンでまとめた一鉢",
        image: "https://placehold.co/800x600/EFEAE5/534339?text=Autumn+02",
      },
      {
        name: "球根・植え替え資材",
        en: "Bulbs & soil",
        note: "次の季節へつなぐ準備のアイテム",
        image: "https://placehold.co/800x600/EFEAE5/534339?text=Autumn+03",
      },
    ],
    careTips: [
      {
        question: "秋に植え替えや株分けをしても大丈夫ですか？",
        answer:
          "真夏に比べて根への負担が少なく、多くの植物で植え替えや株分けに向いています。",
      },
      {
        question: "花がら摘みはこまめに必要ですか？",
        answer:
          "咲き終わった花を早めに摘み取ることで、次の蕾へ養分が回りやすくなります。",
      },
    ],
  },
  winter: {
    key: "winter",
    label: "WINTER",
    period: "12.1 – 2.28",
    accentColor: "#485A52",
    badgeBgColor: "#EBF0EE",
    heroTitle: "静かな冬に、凛と咲く緑と花。",
    heroSubtitle: "寒さに強い植物と、室内で楽しむグリーンのある暮らし",
    heroImage: "https://placehold.co/1200x900/E8ECEA/3C4843?text=Winter+Hero",
    messageTitle: "澄んだ空気の中で際立つ、静かな表情",
    messageBody:
      "冷え込みが深まる冬は、常緑の深い緑や寒さの中で咲く花の美しさが際立ちます。屋外の防寒と室内の管理、それぞれのポイントを押さえて楽しみます。",
    lineup: [
      {
        name: "冬咲きの鉢花",
        en: "Winter potted flowers",
        note: "季節の贈り物や室内飾りに映える一鉢",
        image: "https://placehold.co/800x600/E8ECEA/3C4843?text=Winter+01",
      },
      {
        name: "観葉植物",
        en: "Indoor foliage",
        note: "暖房の効いた部屋でも育てやすいグリーン",
        image: "https://placehold.co/800x600/E8ECEA/3C4843?text=Winter+02",
      },
      {
        name: "常緑の寄せ植え",
        en: "Evergreen planters",
        note: "冬の庭や玄関を落ち着かせる構成",
        image: "https://placehold.co/800x600/E8ECEA/3C4843?text=Winter+03",
      },
    ],
    careTips: [
      {
        question: "冬の水やりはどのくらいの頻度が目安ですか？",
        answer:
          "生育が緩やかになるため、土が乾いてから数日おいて与える程度が目安です。凍結を避けるため午前中に与えます。",
      },
      {
        question: "暖房の風が直接当たる場所でも大丈夫ですか？",
        answer:
          "温風が直接当たると葉が乾燥して傷みやすくなるため、エアコンの風向きや置き場所を少し離すのがおすすめです。",
      },
    ],
  },
};
