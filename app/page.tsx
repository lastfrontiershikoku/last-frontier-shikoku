"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import PlaceCard from "../components/PlaceCard";
import { places } from "../data/places";

const prefectures = [
 {name:"TOKUSHIMA",jp:"徳島",desc:"Untamed nature & hidden valleys",img:"https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=85"},
 {name:"KAGAWA",jp:"香川",desc:"Art islands & the perfect udon",img:"https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1000&q=85"},
 {name:"EHIME",jp:"愛媛",desc:"Historic towns & citrus-scented air",img:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85"},
 {name:"KOCHI",jp:"高知",desc:"Wild rivers & the Pacific coast",img:"https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1000&q=85"}
];
const filters = ["すべて","絶景・自然","グルメ","温泉","カフェ","アクティビティ"];

export default function Home() {
 const [filter,setFilter] = useState("すべて");
 const [query,setQuery] = useState("");
 const filtered = useMemo(() => places.filter((p) => (filter === "すべて" || p.category === filter) && (p.name + " " + p.area + " " + p.description + " " + p.tags.join(" ")).toLowerCase().includes(query.toLowerCase())), [filter,query]);

 return <main>
  <section className="hero"><div className="hero-photo"/><div className="hero-shade"/><div className="hero-content"><span className="hero-kicker">A JOURNEY THROUGH JAPAN’S UNDISCOVERED HEART</span><h1>THE JAPAN<br/><i>YOU HAVEN’T</i><br/>DISCOVERED.</h1><p>最後の秘境、四国。</p><Link href="#explore" className="hero-link">EXPLORE SHIKOKU <span>↓</span></Link></div><div className="hero-side">34° N — 133° E <span>THE ISLAND OF FOUR PREFECTURES</span></div><div className="hero-index">01 / 04</div></section>
  <section className="intro section-wrap"><div className="section-label">01 — THE DESTINATION</div><div className="intro-main"><p className="intro-kicker">FAR FROM THE FAMILIAR.</p><h2>Somewhere between<br/>the mountains and the sea,<br/><em>Japan reveals another side.</em></h2><div className="intro-bottom"><p>四国。瀬戸内海と太平洋に囲まれ、深い山々、清らかな川、歴史ある温泉街、そして土地に根付いた食文化が息づく場所。まだ知られていない日本の魅力を、ひとつずつ巡ります。</p><Link href="#explore" className="text-link">MEET SHIKOKU <b>↗</b></Link></div></div></section>
  <section id="explore" className="section-wrap prefecture-section"><div className="section-heading"><div><div className="section-label">02 — FOUR PREFECTURES</div><h2>Explore <em>Shikoku.</em></h2></div><p>Four distinct worlds.<br/>One extraordinary island.</p></div><div className="prefecture-grid">{prefectures.map((p,i)=><Link href={"/?area=" + p.jp + "#discover"} key={p.jp} className="pref-card"><div className="pref-image" style={{backgroundImage:"url('" + p.img + "')"}}/><div className="pref-number">0{i+1}</div><div className="pref-info"><span>{p.jp} PREFECTURE</span><h3>{p.name}</h3><p>{p.desc}</p></div><span className="pref-arrow">↗</span></Link>)}</div></section>
  <section id="discover" className="discover-section"><div className="section-wrap"><div className="section-heading"><div><div className="section-label">03 — THE FIELD GUIDE</div><h2>Find your <em>Shikoku.</em></h2></div><p>Places worth the journey.<br/>Stories worth knowing.</p></div><div className="discover-tools"><div className="filter-list">{filters.map((f)=><button key={f} onClick={()=>setFilter(f)} className={filter===f ? "filter active" : "filter"}>{f}</button>)}</div><input aria-label="スポット検索" placeholder="スポット・エリア・キーワードで検索" value={query} onChange={(e)=>setQuery(e.target.value)}/></div><div className="place-grid">{filtered.slice(0,6).map((p)=><PlaceCard key={p.slug} place={p}/>)}</div>{filtered.length===0&&<p className="empty">該当するスポットがありません。検索語を変えてください。</p>}<div className="center-link"><Link href="/places" className="outline-link">VIEW ALL DISCOVERIES <span>↗</span></Link></div></div></section>
  <section className="feature-band" id="food"><div className="feature-image"/><div className="feature-copy"><div className="section-label">04 — TASTE THE ISLAND</div><p className="feature-kicker">LOCAL FOOD, LOCAL STORIES.</p><h2>A place is<br/>best understood<br/><em>through its food.</em></h2><p>讃岐うどん、鯛めし、かつおのたたき。四国の食を、味・文化・作り手の物語から読み解く。</p><Link href="/food" className="text-link">EXPLORE FOOD <b>↗</b></Link></div></section>
  <section className="onsen-strip" id="onsen"><div className="onsen-photo"/><div className="onsen-copy"><div className="section-label">05 — THE ONSEN FILE</div><h2>Find your<br/><em>own hot spring.</em></h2><p>湯の個性、泉質、景色、入り心地。温泉を深く知るためのフィールドガイド。</p><Link href="/places?category=温泉" className="light-link">DISCOVER ONSEN <b>↗</b></Link></div></section>
  <section className="journal-section section-wrap" id="journal">
    <div className="section-heading"><div><div className="section-label">06 — JOURNAL / FIELD NOTES</div><h2>Stories from <em>Shikoku.</em></h2></div><p>Independent reviews.<br/>Local discoveries.</p></div>
    <Link href="/food/yamadaya" className="journal-feature">
      <div className="journal-feature-image"><span>ILLUSTRATIVE IMAGE</span></div>
      <div className="journal-feature-copy"><span className="eyebrow">FOOD FILE 001 / KAGAWA</span><h3>屋敷と庭園で味わう、<br/><em>讃岐うどん。</em></h3><p>高松「うどん本陣 山田家」。歴史ある屋敷と庭園、メニュー、営業時間、訪問前に知りたい情報をまとめたレストランガイド。</p><span className="read-more">READ THE FIELD NOTE <b>↗</b></span></div>
    </Link>
  </section>
  <section className="plan-section section-wrap" id="plan"><div className="section-label">07 — MAKE IT YOUR JOURNEY</div><div className="plan-content"><div><h2>Your Shikoku.<br/><em>Your own pace.</em></h2><p>週末の小旅行から、四国一周のロードトリップまで。旅のスタイルに合ったルートを見つけよう。</p></div><Link href="/plan" className="plan-button">PLAN YOUR JOURNEY <span>↗</span></Link></div></section>
 </main>;
}