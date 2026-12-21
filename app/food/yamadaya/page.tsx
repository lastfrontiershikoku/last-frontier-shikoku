import type { Metadata } from "next";
import Link from "next/link";
import RestaurantTools from "../../../components/RestaurantTools";
import InstagramPosts from "../../../components/InstagramPosts";
import UdonProfileSection from "../../../components/UdonProfile";
import FoodVisualProfile from "../../../components/FoodVisualProfile";
import { restaurants } from "../../../data/restaurants";
import { ReviewSection } from "../../../components/ReviewWidgets";

const restaurant = restaurants.find((item) => item.slug === "yamadaya")!;

export const metadata: Metadata = {
  title: "うどん本陣 山田家 讃岐本店 | THE LAST FRONTIER SHIKOKU",
  description: "香川県高松市牟礼町の「うどん本陣 山田家 讃岐本店」。屋敷と庭園、讃岐うどんのメニュー、営業時間、駐車場、予約・アクセス情報を紹介します。",
  openGraph: {
    title: "うどん本陣 山田家 讃岐本店 | THE LAST FRONTIER SHIKOKU",
    description: "屋敷と庭園で味わう讃岐うどん。訪問前に知りたい店舗情報をまとめました。"
  }
};

export default function YamadayaArticle() {
  return (
    <main className="restaurant-article">
      <section className="restaurant-hero" style={{ backgroundImage: "linear-gradient(90deg, rgba(10,25,31,.72), rgba(10,25,31,.16)), url('" + restaurant.image + "')" }}>
        <div className="restaurant-hero-content">
          <div className="section-label">SHIKOKU FOOD FILE / 001 — KAGAWA</div>
          <span className="restaurant-hero-kicker">RESTAURANT / SANUKI UDON / TAKAMATSU</span>
          <h1>屋敷と庭園で味わう、<br /><em>讃岐うどん。</em></h1>
          <p>{restaurant.name}</p>
          <a href="#restaurant-guide" className="hero-link">EXPLORE THE RESTAURANT <span>↓</span></a>
        </div>
        <span className="restaurant-hero-index">01 / FOOD DIRECTORY</span>
      </section>

      <div className="section-wrap restaurant-article-body" id="restaurant-guide">
        <p className="restaurant-image-note">{restaurant.imageNote} <span>{restaurant.imageCredit}</span> <a href={restaurant.imageSourceUrl} target="_blank" rel="noreferrer">PHOTO SOURCE ↗</a></p>
        <div className="restaurant-breadcrumb"><Link href="/">HOME</Link><span>/</span><Link href="/food">FOOD</Link><span>/</span><span>YAMADAYA</span></div>
        <div className="restaurant-status"><span className="status-dot" /><span>OFFICIAL INFORMATION REVIEWED</span><span className="status-divider">·</span><span>EDITORIAL VISIT REVIEW PENDING</span></div>

        <div className="restaurant-lead-grid">
          <div>
            <div className="section-label">01 — THE RESTAURANT</div>
            <h2>A historic setting<br />for <em>Sanuki udon.</em></h2>
            <p>香川県高松市牟礼町にある「うどん本陣 山田家 讃岐本店」。公式案内によると、約800坪の敷地に建つ屋敷は登録有形文化財で、歴史ある建物と庭園のある空間で讃岐うどんを楽しめます。</p>
            <p>公式サイトでは、本館に約90席、酒造や長屋門を改装した離れに約170席、天候の良い日に利用できる庭園席に約30席を案内。総座席数は300席以上とされています。建物や庭の雰囲気も、この店を訪れる楽しみのひとつです。</p>
          </div>
          <aside className="restaurant-score-card">
            <span className="section-label">LAST FRONTIER REVIEW</span>
            <strong>FIELD REVIEW<br />PENDING</strong>
            <p>現地での実食・接客・待ち時間の取材が完了するまで、編集部評価は掲載しません。</p>
          </aside>
        </div>

        <FoodVisualProfile restaurant={restaurant} />

        <section className="restaurant-section">
          <div className="section-label">02 — WHAT TO ORDER</div>
          <div className="section-heading"><h2>Choose your <em>udon.</em></h2><p>MENU GUIDE / PRICE REFERENCE</p></div>
          <div className="restaurant-menu-list">
            {restaurant.menu.map((item) => (
              <div className="restaurant-menu-row" key={item.id}>
                <div><span>{item.category}</span><h3>{item.name}</h3><p>{item.description}</p></div>
                <strong>{typeof item.priceYen === "number" ? "¥" + item.priceYen.toLocaleString("ja-JP") : "価格は公式メニューで確認"}</strong>
              </div>
            ))}
          </div>
          <p className="restaurant-small-note">※掲載価格は公式お品書きで確認した参考価格です。季節・メニュー改定・繁忙期の内容変更などにより変わる場合があります。来店前に公式のお品書きを確認してください。</p>
          {restaurant.udonProfile && <UdonProfileSection profile={restaurant.udonProfile} />}
          <RestaurantTools slug={restaurant.slug} menu={restaurant.menu} />
        </section>

        <section className="restaurant-section restaurant-space-section">
          <div className="restaurant-space-image" role="img" aria-label="香川県観光協会フォトライブラリーの栗林公園の写真">
            <span className="restaurant-space-photo-credit">写真提供：（公社）香川県観光協会「栗林公園」</span>
          </div>
          <div>
            <div className="section-label">03 — THE SPACE</div>
            <h2>More than a bowl.<br /><em>A place to linger.</em></h2>
            <p>山田家の特徴は、うどんだけではありません。公式案内では、登録有形文化財の屋敷と庭園を開放し、本館・離れ・庭園席など300席以上を備えると紹介されています。</p>
            <p>どの建物・席に案内されるかによって、過ごし方も変わりそうです。庭園席の利用可否や座席の希望については、当日の運営状況を店舗に確認してください。</p>
            <p className="restaurant-image-note inline">写真は香川県の別の庭園「栗林公園」です。山田家の敷地・建物を撮影したものではありません。 <a href="https://www.my-kagawa.jp/photo/10000087" target="_blank" rel="noreferrer">PHOTO SOURCE ↗</a></p>
          </div>
        </section>

        <section className="restaurant-section">
          <div className="section-label">04 — PLAN YOUR VISIT</div>
          <div className="section-heading"><h2>Before <em>you go.</em></h2><p>QUICK INFORMATION / CHECK BEFORE VISITING</p></div>
          <div className="restaurant-info-grid">
            <div><span>ADDRESS</span><strong>{restaurant.address}</strong></div>
            <div><span>PHONE</span><strong>{restaurant.phone}</strong></div>
            <div><span>OPENING HOURS</span>{restaurant.hours.map((hours) => <strong key={hours}>{hours}</strong>)}</div>
            <div><span>CLOSED</span><strong>{restaurant.closed}</strong></div>
            <div><span>PARKING</span><strong>{restaurant.parking}</strong></div>
            <div><span>SEATING</span><strong>{restaurant.seats}</strong></div>
            <div className="wide"><span>RESERVATION & WAITING</span><strong>{restaurant.reservation}</strong></div>
          </div>
          <p className="restaurant-small-note">営業時間・休業日・受付方法は臨時変更される場合があります。特に大型連休・年末年始は、公式のお知らせと営業カレンダーを確認してください。</p>
          <div className="restaurant-map-wrap">
            <iframe title="うどん本陣 山田家 讃岐本店の地図" src="https://www.google.com/maps?q=うどん本陣%20山田家%20讃岐本店&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            <a href={restaurant.mapUrl} target="_blank" rel="noreferrer" className="outline-link">OPEN IN GOOGLE MAPS <span>↗</span></a>
          </div>
        </section>

        <section className="restaurant-section restaurant-social-section">
          <div>
            <div className="section-label">05 — FOLLOW THE STORY</div>
            <h2>More from <em>Yamadaya.</em></h2>
            <p>最新のお知らせや写真は、店舗の公式サイト・公式Instagramでも確認できます。個別投稿URLを確認できたものは、記事内で直接確認できるように埋め込んでいます。</p>
            <div className="restaurant-social-links">
              <a href={restaurant.officialUrl} target="_blank" rel="noreferrer">OFFICIAL WEBSITE ↗</a>
              <a href={restaurant.instagramUrl} target="_blank" rel="noreferrer">INSTAGRAM ↗</a>
              <a href={restaurant.menuUrl} target="_blank" rel="noreferrer">OFFICIAL MENU ↗</a>
            </div>
          </div>
          <InstagramPosts name={restaurant.name} profileUrl={restaurant.instagramUrl || undefined} posts={restaurant.instagramPosts || []} />
          <aside className="source-panel">
            <span className="section-label">EDITORIAL TRANSPARENCY</span>
            <p>店舗の住所・営業時間・席数・駐車場・受付方法・メニュー情報は、公式サイトの店舗案内とお品書きを参照しています。編集部の訪問・実食レビューは未実施のため、味・接客・待ち時間・総合点は評価していません。</p>
            <p>情報確認日：{restaurant.lastVerified}</p>
            <p><a href={restaurant.officialUrl} target="_blank" rel="noreferrer">公式店舗案内 ↗</a>　<a href={restaurant.menuUrl} target="_blank" rel="noreferrer">公式お品書き ↗</a></p>
          </aside>
        </section>
        <ReviewSection spotType="restaurant" spotSlug={restaurant.slug} spotName={restaurant.name} area={restaurant.prefecture+"県・"+restaurant.area}/>
        <div className="restaurant-back-link"><Link href="/food" className="outline-link">BACK TO FOOD DIRECTORY <span>↗</span></Link></div>
      </div>
    </main>
  );
}