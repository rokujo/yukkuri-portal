import { getSite } from "@/lib/apps";

export default function KampaInfo() {
  const { blogUrl } = getSite();

  return (
    <section className="container-narrow pb-12">
      <div className="bg-white/60 border border-sumi/10 rounded-lg shadow-soft px-5 sm:px-7 py-5 sm:py-6">
        <h2 className="font-serif text-base sm:text-lg font-semibold text-sumi">
          有料プランの新規受付を停止しました
        </h2>
        <div className="mt-2.5 space-y-2 text-sm text-sumi-soft leading-relaxed">
          <p>
            ブラウザ版の学習アプリ（暗記カード等）は、順次どなたでもご利用いただける形へ移行を予定しているため、Stripeでの新規販売を停止しました。
          </p>
          <p>
            すでにご購入いただいている方・塾生の方は、引き続き現在のパスワードでそのままご利用いただけます。
          </p>
          <p>
            公式Ankiアプリ用の専用ファイル（.apkg）は、引き続き{" "}
            <a
              href={blogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ai underline underline-offset-2 hover:text-ai/80"
            >
              note
            </a>{" "}
            で販売しています。
          </p>
        </div>
      </div>
    </section>
  );
}
