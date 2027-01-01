import "./portal.css";
import PortalCatalog from "@/components/PortalCatalog";
import { getSite } from "@/lib/apps";
import {
  getPortalGroups,
  getRecentPortalItems,
  PORTAL_PICKS,
  PORTAL_SUBJECTS,
} from "@/lib/portal";

export default function HomePage() {
  const site = getSite();
  const groups = getPortalGroups();
  const recentItems = getRecentPortalItems(groups, 3);

  return (
    <div className="portal-page">
      <header className="site-header">
        <div className="header-inner">
          <a href="#top" className="site-brand">
            上松ゆっくり塾｜道具箱
          </a>
          <a
            href="https://ameblo.jp/yukkuri-jyuku/"
            className="header-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            塾について
          </a>
        </div>
      </header>

      <main id="top" className="container">
        <section className="hero">
          <h1>
            塾で使っている道具を、
            <br />
            そのまま置いておきます。
          </h1>
          <p className="lead">
            単語、用語、過去問演習、記述の添削。長野高校から歩いて3分の小さな塾で、実際に使っているものです。ブラウザで使うぶんは無料で、登録なしですぐ始められます（暗記カードはログインすると記録をアカウントに引き継げます）。
          </p>
        </section>

        <PortalCatalog
          groups={groups}
          picks={PORTAL_PICKS}
          recentItems={recentItems}
          subjects={PORTAL_SUBJECTS}
        />

        <section className="info-box" aria-labelledby="whyFreeHeading">
          <h2 id="whyFreeHeading">なぜ無料なのか</h2>
          <p>
            「自分でもこれで勉強したい」と思えるものしか作っていません。教科に偏りがありますが、使えそうなものだけ勝手に使ってください。
          </p>
          <p>
            毎回同じ説明をするのが面倒で、道具にしました。一度作れば、何人が使っても手間は変わりません。だから、塾の生徒でなくても使えるようにしてあります。
          </p>
          <p>
            道具で済むことは、道具で済ませてください。それでも分からないところを一緒に考えるのが、塾の仕事だと思っています。
          </p>
          <p>間違いを見つけたら、教えてください。直します。</p>
          {site.requestFormUrl && (
            <div className="about-links">
              <a
                className="text-link"
                href={site.requestFormUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                教材リクエスト・不具合報告を送る ↗
              </a>
            </div>
          )}

          <div className="apkg-note">
            <p style={{ marginBottom: "4px" }}>
              公式のAnkiアプリに入れて使いたい方には、専用のファイル（.apkg）をnoteで販売しています。中身はブラウザ版と同じです。
            </p>
            <a
              className="text-link"
              href={site.blogUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              noteで販売ページを見る ↗
            </a>
          </div>
        </section>

        <section className="info-box" aria-labelledby="aboutHeading">
          <h2 id="aboutHeading">上松ゆっくり塾</h2>
          <p>
            長野高校から歩いて3分の個別指導塾です。高校生は塾長が、小中学生は主に妻が教えています。科目は、基本的に何でも。
          </p>
          <div className="about-links">
            <a
              className="text-link"
              href="https://ameblo.jp/yukkuri-jyuku/"
              target="_blank"
              rel="noopener noreferrer"
            >
              長高新聞の連載コラムを読む ↗
            </a>
            <a
              className="text-link"
              href="https://ameblo.jp/yukkuri-jyuku/"
              target="_blank"
              rel="noopener noreferrer"
            >
              塾の紹介・お問い合わせ（アメブロ） ↗
            </a>
          </div>
        </section>

        <footer className="site-footer">
          <span>© 上松ゆっくり塾（長野市）</span>
          {site.requestFormUrl && (
            <div className="footer-links">
              <a
                className="footer-link"
                href={site.requestFormUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                教材リクエスト ↗
              </a>
            </div>
          )}
        </footer>
      </main>
    </div>
  );
}
