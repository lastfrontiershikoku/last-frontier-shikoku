import type {Metadata} from "next";
import Link from "next/link";
import OnsenDirectory from "../../components/OnsenDirectory";
import {onsens} from "../../data/onsen";

export const metadata:Metadata={
 title:"The Onsen Encyclopedia | Shikoku Hot Springs — THE LAST FRONTIER SHIKOKU",
 description:"徳島・香川・愛媛・高知の温泉郷、日帰り温泉、公衆浴場、宿泊施設の温泉を泉質・景観・利用スタイルから探せる四国温泉ガイド。"
};

export default function OnsenPage(){
 return <main className="listing-page onsen-page">
  <section className="onsen-page-hero">
   <div className="onsen-page-hero-image" role="img" aria-label="愛媛県・道後温泉本館の公式観光写真"/>
   <div className="onsen-page-hero-shade"/>
   <div className="onsen-page-hero-content section-wrap">
    <span className="onsen-hero-kicker">THE ONSEN ENCYCLOPEDIA / SHIKOKU, JAPAN</span>
    <h1>Find your<br/><em>own hot spring.</em></h1>
    <p>山の谷間に湧く秘湯。歴史ある湯の町。海を見晴らす露天風呂。<br/>四国4県の温泉を、湯の個性と旅のスタイルから探す。</p>
    <a href="#onsen-directory" className="hero-link">EXPLORE THE ONSEN DIRECTORY <span>↓</span></a>
   </div>
   <span className="onsen-hero-credit">PHOTO: IYOKANNET / DOGO ONSEN HONKAN</span>
  </section>

  <section className="onsen-intro section-wrap">
   <div className="section-label">01 — A JOURNEY INTO THE WATERS</div>
   <div>
    <p className="onsen-intro-kicker">MOUNTAIN AIR. MINERAL WATER. TIMELESS RITUALS.</p>
    <h2>Four prefectures,<br/><em>many ways to unwind.</em></h2>
    <p>四国の温泉は、ひとつの表情に収まりません。徳島の渓谷にある秘湯、香川の町なかの日帰り湯、小豆島のリゾート温泉、愛媛の歴史ある共同浴場、高知の清流沿いや山里の温泉宿まで。温泉郷だけでなく、日帰り施設や宿泊施設の浴場も含め、施設ごとの湯の個性と利用条件を調べられるエンサイクロペディアです。</p>
   </div>
  </section>

  <section className="onsen-featured section-wrap">
   <div className="section-heading"><div><div className="section-label">02 — SIGNATURE EXPERIENCES</div><h2>Choose your <em>way to bathe.</em></h2></div><p>Not just a bath.<br/>A reason to travel.</p></div>
   <div className="onsen-experience-grid">
    <Link href="/onsen/iya-onsen" className="onsen-experience-card"><span>01 / TOKUSHIMA</span><h3>Ride down<br/>to the river.</h3><p>ケーブルカーで谷底へ。祖谷渓の断崖と清流に寄り添う露天風呂。</p><b>EXPLORE IYA ↗</b></Link>
    <Link href="/onsen/dogo-onsen" className="onsen-experience-card"><span>02 / EHIME</span><h3>Walk through<br/>a bathhouse town.</h3><p>本館・飛鳥乃湯泉・椿の湯。湯めぐりと街歩きを楽しむ道後。</p><b>EXPLORE DOGO ↗</b></Link>
    <Link href="/onsen/ashizuri-onsenkyo" className="onsen-experience-card"><span>03 / KOCHI</span><h3>Look out<br/>to the Pacific.</h3><p>足摺岬の海を望む温泉郷と、白山洞門を見晴らす万次郎足湯。</p><b>EXPLORE ASHIZURI ↗</b></Link>
   </div>
  </section>

  <section id="onsen-directory" className="onsen-directory-section">
   <div className="section-wrap">
    <div className="section-heading"><div><div className="section-label">03 — THE ONSEN DIRECTORY</div><h2>Explore <em>Shikoku's waters.</em></h2></div><p>{onsens.length} destinations and bathing places.<br/>From remote valleys to city retreats.</p></div>
    <OnsenDirectory/>
    <div className="onsen-theme-promo"><span className="section-label">THE ONSEN FIELD NOTES</span><h2>Follow the waters,<br/><em>not just the map.</em></h2><p>山と渓谷の温泉、歴史ある湯の町、太平洋を望む海辺の湯。テーマ別の温泉特集もご覧ください。</p><Link href="/themes" className="outline-link">EXPLORE ONSEN FEATURES ↗</Link></div>
   </div>
  </section>

  <section className="onsen-guide-notes section-wrap">
   <div className="section-label">04 — UNDERSTANDING ONSEN</div>
   <div className="onsen-guide-notes-grid">
    <div><h2>Read the spring,<br/><em>not only the view.</em></h2><p>温泉を選ぶときは、泉質名、源泉かけ流しかどうか、加水・加温・循環の有無、日帰り入浴の受付条件を分けて確認しましょう。温泉郷の紹介にある泉質が、その地域のすべての宿に共通するとは限りません。</p></div>
    <div className="onsen-guide-note-list">
     <article><span>01 / SPRING QUALITY</span><h3>泉質</h3><p>アルカリ性単純温泉、塩化物泉、冷鉱泉など、公式に掲示された泉質名をそのまま掲載しています。</p></article>
     <article><span>02 / WATER HANDLING</span><h3>源泉かけ流し・循環・加温</h3><p>源泉の使い方は施設ごとに異なります。掲示や公式案内に記載がない場合は、推定していません。</p></article>
     <article><span>03 / DAY BATHING</span><h3>日帰り入浴</h3><p>営業時間・最終受付・定休日・料金は変更されることがあります。訪問当日の公式案内を確認してください。</p></article>
    </div>
   </div>
  </section>

  <section className="onsen-plan-band">
   <div className="section-wrap">
    <span className="section-label">05 — MAKE IT A JOURNEY</span>
    <h2>Let the hot spring<br/><em>set the pace.</em></h2>
    <p>温泉を旅の目的地にして、近くの町や食、景色をつないでみる。四国の旅程づくりに温泉を加えよう。</p>
    <Link href="/plan" className="plan-button">PLAN YOUR SHIKOKU JOURNEY <span>↗</span></Link>
   </div>
  </section>
 </main>;
}