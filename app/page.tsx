"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import PlaceCard from "../components/PlaceCard";
import { places } from "../data/places";
import { HomeThemeShowcase } from "../components/EditorialIllustrations";
import { photoAssets } from "../data/photoAssets";

const prefectures = [
  {
    name: "TOKUSHIMA", jp: "徳島", desc: "Untamed nature & hidden valleys",
    img: "https://www.awanavi.jp/wp-content/uploads/attachment/21461.jpg", credit: "阿波ナビ / 鳴門の渦潮", alt: "徳島県・鳴門の渦潮"
  },
  {
    name: "KAGAWA", jp: "香川", desc: "Art islands & the perfect udon",
    img: "https://www.my-kagawa.jp/photo/thumbnail/10000087?v=160e2ef597ed8d086b76bb1557d465c49c9ca3bb", credit: "香川県観光協会 / 栗林公園", alt: "香川県・栗林公園"
  },
  {
    name: "EHIME", jp: "愛媛", desc: "Historic towns & citrus-scented air",
    img: "https://www.iyokannet.jp/photo/download/1189/1ed5d3ec602ef5d09d1c77be37911d10146b3ba8", credit: "いよ観ネット / 道後温泉本館", alt: "愛媛県・道後温泉本館"
  },
  {
    name: "KOCHI", jp: "高知", desc: "Wild rivers & the Pacific coast",
    img: "https://tosareihoku-kanko.com/images/photolibrary/otoyo/images2022040617002260.jpg", credit: "土佐れいほく観光協議会 / 大豊町・吉野川", alt: "高知県嶺北地域・吉野川の川下り"
  }
];
const filters = ["すべて", "絶景・自然", "グルメ", "温泉", "カフェ", "アクティビティ"];

export default function Home() {
  const [filter, setFilter] = useState("すべて");
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () => places.filter((place) =>
      (filter === "すべて" || place.category === filter) &&
      (place.name + " " + place.area + " " + place.description + " " + place.tags.join(" ")).toLowerCase().includes(query.toLowerCase())
    ),
    [filter, query]
  );

  return (
    <main>
      <section className="hero">
        <div className="hero-photo" role="img" aria-label="愛媛県・しまなみ海道来島海峡第三大橋" />
        <div className="hero-shade" />
        <div className="hero-content">
          <span className="hero-kicker">A JOURNEY THROUGH JAPAN’S UNDISCOVERED HEART</span>
          <h1>THE JAPAN<br /><i>YOU HAVEN’T</i><br />DISCOVERED.</h1>
          <p>最後の秘境、四国。</p>
          <Link href="#explore" className="hero-link">EXPLORE SHIKOKU <span>↓</span></Link>
        </div>
        <div className="hero-side">34° N — 133° E <span>THE ISLAND OF FOUR PREFECTURES</span></div>
        <div className="hero-index">01 / 04</div>
        <span className="hero-photo-credit">PHOTO: IYOKANNET / SHIMANAMI KAIDO</span>
      </section>

      <section className="intro section-wrap">
        <div className="section-label">01 — THE DESTINATION</div>
        <div className="intro-main">
          <p className="intro-kicker">FAR FROM THE FAMILIAR.</p>
          <h2>Somewhere between<br />the mountains and the sea,<br /><em>Japan reveals another side.</em></h2>
          <div className="intro-bottom">
            <p>四国。瀬戸内海と太平洋に囲まれ、深い山々、清らかな川、歴史ある温泉街、そして土地に根付いた食文化が息づく場所。まだ知られていない日本の魅力を、ひとつずつ巡ります。</p>
            <Link href="#explore" className="text-link">MEET SHIKOKU <b>↗</b></Link>
          </div>
        </div>
      </section>

      <section className="home-photo-gallery section-wrap" aria-label="四国の風景と食の写真">
        <div className="home-photo-gallery-heading">
          <div><span className="section-label">A VISUAL JOURNEY / SHIKOKU</span><h2>Sea, land & <em>local stories.</em></h2></div>
          <p>海を渡り、山を越え、土地の味に出会う。<br/>四国の旅を写真から始めよう。</p>
        </div>
        <div className="home-photo-grid">
          <figure className="home-photo-tile home-photo-tile-wide">
            <img src={photoAssets.setouchi.src} alt={photoAssets.setouchi.alt} loading="lazy"/>
            <figcaption><span>01 / SETOUCHI</span><strong>瀬戸内の島々を渡る。</strong><small>{photoAssets.setouchi.credit}</small></figcaption>
          </figure>
          <figure className="home-photo-tile">
            <img src={photoAssets.udon.src} alt={photoAssets.udon.alt} loading="lazy"/>
            <figcaption><span>02 / FOOD</span><strong>うどんのある風景。</strong><small>{photoAssets.udon.credit} · イメージ写真</small></figcaption>
          </figure>
          <figure className="home-photo-tile">
            <img src={photoAssets.shikokuKarst.src} alt={photoAssets.shikokuKarst.alt} loading="lazy"/>
            <figcaption><span>03 / NATURE</span><strong>山の稜線をたどる。</strong><small>{photoAssets.shikokuKarst.credit}</small></figcaption>
          </figure>
          <figure className="home-photo-tile home-photo-tile-wide">
            <img src={photoAssets.cafe.src} alt={photoAssets.cafe.alt} loading="lazy"/>
            <figcaption><span>04 / CAFÉ TIME</span><strong>旅の途中に、ひと休み。</strong><small>{photoAssets.cafe.credit} · イメージ写真</small></figcaption>
          </figure>
        </div>
      </section>

      <section id="explore" className="section-wrap prefecture-section">
        <div className="section-heading">
          <div><div className="section-label">02 — FOUR PREFECTURES</div><h2>Explore <em>Shikoku.</em></h2></div>
          <p>Four distinct worlds.<br />One extraordinary island.</p>
        </div>
        <div className="prefecture-grid">
          {prefectures.map((prefecture, index) => (
            <Link href={"/regions/" + ({"徳島":"tokushima","香川":"kagawa","愛媛":"ehime","高知":"kochi"} as Record<string,string>)[prefecture.jp]} key={prefecture.jp} className="pref-card">
              <div className="pref-image" style={{ backgroundImage: "url('" + prefecture.img + "')" }} role="img" aria-label={prefecture.alt} />
              <div className="pref-number">0{index + 1}</div>
              <div className="pref-info"><span>{prefecture.jp} PREFECTURE</span><h3>{prefecture.name}</h3><p>{prefecture.desc}</p></div>
              <span className="pref-arrow">↗</span>
              <span className="pref-photo-credit">{prefecture.credit}</span>
            </Link>
          ))}
        </div>
      </section>

      <div className="section-wrap center-link region-home-cta"><Link href="/regions" className="outline-link">EXPLORE ALL 95 MUNICIPALITIES <span>↗</span></Link></div>

      <section id="discover" className="discover-section">
        <div className="section-wrap">
          <div className="section-heading">
            <div><div className="section-label">03 — THE FIELD GUIDE</div><h2>Find your <em>Shikoku.</em></h2></div>
            <p>Places worth the journey.<br />Stories worth knowing.</p>
          </div>
          <div className="discover-tools">
            <div className="filter-list">
              {filters.map((item) => <button key={item} onClick={() => setFilter(item)} className={filter === item ? "filter active" : "filter"}>{item}</button>)}
            </div>
            <input aria-label="スポット検索" placeholder="スポット・エリア・キーワードで検索" value={query} onChange={(event) => setQuery(event.target.value)} />
          </div>
          <div className="place-grid">{filtered.slice(0, 6).map((place) => <PlaceCard key={place.slug} place={place} />)}</div>
          {filtered.length === 0 && <p className="empty">該当するスポットがありません。検索語を変えてください。</p>}
          <div className="center-link"><Link href="/places" className="outline-link">VIEW ALL DISCOVERIES <span>↗</span></Link><p><Link href="/categories" className="text-link">BROWSE BY CATEGORY <b>↗</b></Link></p></div>
        </div>
      </section>

      <section className="feature-band" id="food">
        <div className="feature-image" role="img" aria-label="香川県観光協会フォトライブラリーの釜玉うどん" />
        <div className="feature-copy">
          <div className="section-label">04 — TASTE THE ISLAND</div>
          <p className="feature-kicker">LOCAL FOOD, LOCAL STORIES.</p>
          <h2>A place is<br />best understood<br /><em>through its food.</em></h2>
          <p>讃岐うどん、鯛めし、かつおのたたき。四国の食を、味・文化・作り手の物語から読み解く。</p>
          <Link href="/food" className="text-link">EXPLORE FOOD <b>↗</b></Link>
          <span className="section-label image-credit-inline">PHOTO: KAGAWA TOURISM ASSOCIATION / KAMA-TAMA UDON</span>
        </div>
      </section>

      <section className="onsen-strip" id="onsen">
        <div className="onsen-photo" role="img" aria-label="愛媛県・道後温泉本館" />
        <div className="onsen-copy">
          <div className="section-label">05 — THE ONSEN FILE</div>
          <h2>Find your<br /><em>own hot spring.</em></h2>
          <p>四国4県の温泉郷、秘湯、日帰り温泉を、泉質・景色・湯めぐりの楽しみから探す。四国4県の温泉郷・日帰り施設・宿泊温泉を66件掲載。</p>
          <Link href="/onsen" className="light-link">EXPLORE ONSEN <b>↗</b></Link>
          <span className="section-label image-credit-inline">PHOTO: IYOKANNET / DOGO ONSEN HONKAN</span>
        </div>
      </section>

      <HomeThemeShowcase />


      <section className="special-guides-promo section-wrap">
        <div className="special-guides-promo-heading">
          <div><span className="section-label">06 — THE SHIKOKU FIELD GUIDES</span><h2>Three journeys.<br /><em>One unforgettable region.</em></h2></div>
          <p>信仰の道、島々のアート、海に浮かぶ小さな集落。<br />四国をもっと深く知るための特集ディレクトリ。</p>
        </div>
        <div className="special-guides-promo-grid">
          <Link href="/shikoku-88" className="special-guides-promo-card">
            <img src={photoAssets.shikokuKarst.src} alt={photoAssets.shikokuKarst.alt} loading="lazy" />
            <span>THE SACRED ROUTE / 88 TEMPLES</span><h3>四国八十八ヶ所</h3><p>徳島から香川へ。全88札所を番号順にたどる遍路ガイド。</p><b>EXPLORE PILGRIMAGE ↗</b>
          </Link>
          <Link href="/setouchi-triennale" className="special-guides-promo-card">
            <img src={photoAssets.setouchi.src} alt={photoAssets.setouchi.alt} loading="lazy" />
            <span>CONTEMPORARY ART / 2028</span><h3>瀬戸内国際芸術祭</h3><p>次回2028年の会期・17会場エリアと島々のアートを紹介。</p><b>EXPLORE ART FESTIVAL ↗</b>
          </Link>
          <Link href="/islands" className="special-guides-promo-card">
            <img src={photoAssets.ehime.src} alt={photoAssets.ehime.alt} loading="lazy" />
            <span>ISLAND ENCYCLOPEDIA / 4 PREFECTURES</span><h3>四国の島々</h3><p>瀬戸内海から太平洋まで、四県の島を資料区分から探す。</p><b>EXPLORE ISLANDS ↗</b>
          </Link>
        </div>
      </section>

      <section className="plan-section section-wrap" id="plan">
        <div className="section-label">07 — MAKE IT YOUR JOURNEY</div>
        <div className="plan-content">
          <div><h2>Your Shikoku.<br /><em>Your own pace.</em></h2><p>週末の小旅行から、四国一周のロードトリップまで。旅のスタイルに合ったルートを見つけよう。</p></div>
          <Link href="/plan" className="plan-button">PLAN YOUR JOURNEY <span>↗</span></Link>
        </div>
      </section>
    </main>
  );
}