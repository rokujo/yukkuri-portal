export default function AnkiAllLink() {
  return (
    <section className="container-narrow pb-10">
      <a
        href="https://anki-seven-black.vercel.app/"
        className="bg-white/60 border border-sumi/10 rounded-lg shadow-soft px-5 sm:px-7 py-4 flex items-center justify-between gap-4 hover:bg-kinari-deep/40 transition-colors"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span aria-hidden className="text-xl sm:text-2xl shrink-0">
            🗂️
          </span>
          <div className="min-w-0">
            <p className="font-serif text-base font-semibold text-sumi">
              暗記カード全デッキ一覧
            </p>
            <p className="text-xs sm:text-sm text-sumi-soft mt-0.5">
              全22種（発展デッキ・今日の復習数まとめ）
            </p>
          </div>
        </div>
        <span className="text-sm font-medium text-ai shrink-0">開く →</span>
      </a>
    </section>
  );
}
