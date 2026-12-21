import type { Metadata } from "next";
import Link from "next/link";
import FoodDirectory from "../../components/FoodDirectory";
export const metadata: Metadata = {
  title: "Food, Restaurants & Cafes of Shikoku | THE LAST FRONTIER SHIKOKU",
  description: "徳島・香川・愛媛・高知のレストランとカフェを、県・エリア・料理ジャンル・メニュー・利用シーンから探せる四国グルメディレクトリ。"
};
export default function FoodPage() {
  return <main className="listing-page food-page"><div className="section-wrap">
    <div className="section-label">EAT & DRINK — THE SHIKOKU FOOD DIRECTORY</div>
    <h1 className="page-title">Taste <em>Shikoku.</em></h1>
    <p className="page-lead">阿波尾鶏、骨付鳥、讃岐うどん、鯛めし、土佐のカツオから、地元のカフェや喫茶店まで。四国4県の食文化とお店を、メニューや利用シーンから探せます。</p>
    <div className="food-intro-band"><div><span className="feature-kicker">LOCAL FOOD, LOCAL STORIES.</span><h2>Four prefectures.<br/><em>One table of Shikoku.</em></h2></div><p>公式メニューをもとに料理の種類や特徴を紹介し、確認できた価格だけを掲載。店舗のInstagram投稿も、個別URLを確認できたものから埋め込んでいます。</p></div>
    <FoodDirectory />
    <section className="food-theme-promo"><div><span className="section-label">THE SHIKOKU FOOD NOTES</span><h2>One island,<br/><em>many flavours.</em></h2></div><p>讃岐うどん、土佐のカツオ、愛媛の鯛めし、四国のカフェ時間。食文化をテーマごとに深掘りする特集記事も公開しています。</p><Link href="/themes" className="outline-link">EXPLORE FOOD FEATURES ↗</Link></section>
  </div></main>;
}
