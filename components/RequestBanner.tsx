import { getSite } from "@/lib/apps";

export default function RequestBanner() {
  const { requestFormUrl } = getSite();
  if (!requestFormUrl) return null;

  return (
    <section className="container-narrow pt-14 sm:pt-20">
      <div className="bg-white/70 border border-sumi/10 rounded-xl shadow-soft px-6 py-7 sm:px-9 sm:py-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div className="max-w-xl">
          <p className="text-xs tracking-[0.3em] text-matcha font-sans mb-2">
            REQUEST
          </p>
          <h2 className="font-serif text-xl sm:text-2xl font-semibold text-sumi mb-2.5 leading-snug">
            教材・アプリのリクエスト
          </h2>
          <p className="text-sm text-sumi-soft leading-relaxed">
            「こんな学習アプリや問題集があったらいいな」というアイデアがあれば、お気軽にお寄せください。ログイン不要で送信できます。
          </p>
          <p className="text-xs text-sumi-soft/80 mt-2">
            ※ すべてにお応えできるとは限りませんが、今後の制作の参考にさせていただきます。
          </p>
        </div>
        <div className="shrink-0">
          <a
            href={requestFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-ai text-kinari px-6 py-3 rounded-md text-sm font-medium hover:bg-ai/90 hover:-translate-y-0.5 hover:shadow-soft-hover transition-all"
          >
            リクエストを送る
            <span aria-hidden>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
