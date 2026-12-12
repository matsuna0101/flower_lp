import { useState, type CSSProperties } from "react";
import { getCurrentSeason, type SeasonKey } from "./utils/season";
import { SEASON_CONFIG } from "./data/seasonConfig";
import { FadeIn } from "./components/FadeIn";

const SEASON_TABS: { key: SeasonKey; label: string }[] = [
  { key: "spring", label: "春" },
  { key: "summer", label: "夏" },
  { key: "autumn", label: "秋" },
  { key: "winter", label: "冬" },
];

export function App() {
  const [seasonKey, setSeasonKey] = useState<SeasonKey>(() =>
    getCurrentSeason(),
  );
  const data = SEASON_CONFIG[seasonKey];

  const themeStyle = {
    "--accent": data.accentColor,
    "--badge-bg": data.badgeBgColor,
  } as CSSProperties;

  return (
    <div
      style={themeStyle}
      className="min-h-screen bg-[#FAF9F6] text-[#2C2C2A]"
    >
      {/* ヘッダー */}
      <header className="border-b border-stone-200/80 bg-[#FAF9F6]/90 backdrop-blur-sm sticky top-0 z-20">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a
            href="#"
            className="font-serif-jp text-lg tracking-widest text-[#2C2C2A]"
          >
            和田生花
          </a>
          <nav className="hidden gap-8 text-xs tracking-wider text-[#5A5A56] md:flex">
            <a
              href="#concept"
              className="hover:text-[var(--accent)] transition-colors"
            >
              季節のこと
            </a>
            <a
              href="#lineup"
              className="hover:text-[var(--accent)] transition-colors"
            >
              取扱植物
            </a>
            <a
              href="#care"
              className="hover:text-[var(--accent)] transition-colors"
            >
              育て方Q&A
            </a>
            <a
              href="#store"
              className="hover:text-[var(--accent)] transition-colors"
            >
              店舗案内
            </a>
          </nav>
          <span
            style={{
              backgroundColor: "var(--badge-bg)",
              color: "var(--accent)",
            }}
            className="rounded-full px-3 py-1 text-[11px] font-medium tracking-[0.15em]"
          >
            {data.label}
          </span>
        </div>
      </header>

      {/* 1. ファーストビュー */}
      <section className="mx-auto max-w-6xl px-6 pt-12 pb-20 md:pt-20 md:pb-28">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <p className="inline-flex items-center gap-2.5 text-xs font-medium tracking-[0.2em] text-[var(--accent)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              {data.label} / {data.period}
            </p>
            <h1 className="font-serif-jp mt-5 text-3xl leading-[1.6] tracking-wide md:text-[38px]">
              {data.heroTitle}
            </h1>
            <p className="mt-5 text-sm leading-7 text-[#5E5E59]">
              {data.heroSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#lineup"
                className="inline-block border border-[var(--accent)] bg-[var(--accent)] px-6 py-3 text-xs tracking-[0.15em] text-white transition-opacity hover:opacity-90"
              >
                今季の植物を見る
              </a>
              <a
                href="#store"
                className="inline-block border border-stone-300 bg-transparent px-6 py-3 text-xs tracking-[0.15em] text-[#3B3B38] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                店舗・アクセス
              </a>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="aspect-[4/3] overflow-hidden rounded-sm bg-stone-200/60">
              <img
                src={data.heroImage}
                alt={data.heroTitle}
                className="h-full w-full object-cover transition-opacity duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. 季節の挨拶・コンセプト */}
      <section
        id="concept"
        className="border-y border-stone-200/70 bg-white py-20 px-6 md:py-24"
      >
        <FadeIn className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] tracking-[0.25em] text-[var(--accent)]">
            SEASONAL NOTE
          </span>
          <h2 className="font-serif-jp mt-3 text-2xl tracking-wide md:text-[26px]">
            {data.messageTitle}
          </h2>
          <p className="mt-6 text-sm leading-8 text-[#52524E]">
            {data.messageBody}
          </p>
        </FadeIn>
      </section>

      {/* 3. 今季の取扱植物（Lineup） */}
      <section id="lineup" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <FadeIn className="mb-12 flex items-baseline justify-between border-b border-stone-200 pb-4">
          <div>
            <span className="block text-[11px] tracking-[0.22em] text-[var(--accent)]">
              LINEUP
            </span>
            <h2 className="font-serif-jp mt-1 text-2xl tracking-wide">
              季節の取扱植物
            </h2>
          </div>
          <p className="text-xs text-[#73736E]">{data.period} のおすすめ</p>
        </FadeIn>

        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {data.lineup.map((item, index) => (
            <FadeIn key={item.name} delayMs={index * 100}>
              <article className="group">
                <div className="aspect-[4/3] overflow-hidden rounded-sm bg-stone-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-2">
                  <h3 className="text-base font-medium tracking-wide text-[#2C2C2A]">
                    {item.name}
                  </h3>
                  <span className="text-[11px] tracking-wider text-[var(--accent)]">
                    {item.en}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-6 text-[#666661]">
                  {item.note}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>
      {/* 4. 季節の育て方・Q&A */}
      <section
        id="care"
        className="border-t border-stone-200/70 bg-white py-20 px-6 md:py-24"
      >
        <div className="mx-auto max-w-4xl">
          <div className="mb-10">
            <span className="block text-[11px] tracking-[0.22em] text-[var(--accent)]">
              CARE & Q&A
            </span>
            <h2 className="font-serif-jp mt-1 text-2xl tracking-wide">
              この時期のお手入れ相談
            </h2>
          </div>

          <div className="divide-y divide-stone-200 border-y border-stone-200">
            {data.careTips.map((tip) => (
              <div key={tip.question} className="py-6">
                <h3 className="flex items-start gap-3 text-sm font-medium text-[#2C2C2A]">
                  <span className="font-serif-jp text-base text-[var(--accent)]">
                    Q.
                  </span>
                  <span className="leading-7">{tip.question}</span>
                </h3>
                <p className="mt-2.5 flex items-start gap-3 text-sm leading-7 text-[#5A5A56]">
                  <span className="font-serif-jp text-base text-stone-400">
                    A.
                  </span>
                  <span>{tip.answer}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 店舗案内（年間共通の固定導線） */}
      <section id="store" className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="rounded-sm border border-stone-200 bg-white p-8 md:p-12">
          <div className="grid gap-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-7">
              <span className="text-[11px] tracking-[0.22em] text-[var(--accent)]">
                INFORMATION
              </span>
              <h2 className="font-serif-jp mt-1 text-2xl tracking-wide">
                店舗のご案内
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#5A5A56]">
                季節の花苗から観葉植物、用土・園芸資材まで幅広く取り揃えています。育て方や鉢選びのご相談も店頭でお気軽にお声がけください。
              </p>
              <dl className="mt-6 space-y-2 text-xs text-[#5A5A56]">
                <div className="flex gap-4">
                  <dt className="w-20 text-stone-400">営業時間</dt>
                  <dd>9:00 – 17:00（定休日：水曜）</dd>
                </div>
                <div className="flex gap-4">
                  <dt className="w-20 text-stone-400">お問い合わせ</dt>
                  <dd>店頭または公式LINE・お電話にて承ります</dd>
                </div>
              </dl>
            </div>
            <div className="flex flex-col gap-3 md:col-span-5">
              <a
                href="#"
                className="block w-full bg-[var(--accent)] py-3.5 text-center text-xs tracking-[0.15em] text-white transition-opacity hover:opacity-90"
              >
                公式LINEで入荷情報を受け取る
              </a>
              <a
                href="#"
                className="block w-full border border-stone-300 py-3.5 text-center text-xs tracking-[0.15em] text-[#3B3B38] transition-colors hover:border-[var(--accent)]"
              >
                アクセス・駐車場案内を見る
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* フッター */}
      <footer className="border-t border-stone-200 py-10 px-6 text-center text-xs text-[#7A7A75]">
        © Seasonal Plants & Flowers. All rights reserved.
      </footer>

      {/* 開発用：季節切り替えテストバー（本番ビルドでは自動非表示） */}
      {import.meta.env.DEV && (
        <div className="fixed right-4 bottom-4 z-50 flex items-center gap-1.5 rounded-full border border-stone-300 bg-white/95 px-3 py-2 shadow-sm backdrop-blur">
          <span className="mr-1 text-[11px] text-stone-400">確認:</span>
          {SEASON_TABS.map((tab) => {
            const active = seasonKey === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setSeasonKey(tab.key)}
                className={`rounded-full px-2.5 py-1 text-xs transition-colors ${
                  active
                    ? "bg-[#2C2C2A] text-white"
                    : "text-stone-600 hover:bg-stone-100"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default App;
