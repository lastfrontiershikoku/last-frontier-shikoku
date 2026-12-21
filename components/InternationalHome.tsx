import Link from "next/link";
import type {Locale} from "../data/messages";
import {getMessages} from "../data/messages";
import {themes} from "../data/themes";
import {FoodIllustration,OnsenIllustration,ThemeIllustration} from "./EditorialIllustrations";
import {photoAssets} from "../data/photoAssets";
export default function InternationalHome({locale}:{locale:Locale}){
 const t=getMessages(locale);
 const featured=themes.slice(0,4);
 return <main className="intl-home">
  <section className="intl-home-hero" id="explore"><div className="section-wrap"><span className="intl-home-kicker">{t.home.kicker}</span><h1>{t.home.title}</h1><p>{t.home.lead}</p><Link className="plan-button" href={"/"+locale+"/food"}>{t.home.explore} ↗</Link><span className="intl-home-note">TOKUSHIMA / KAGAWA / EHIME / KOCHI</span></div></section>
  <section className="section-wrap intl-home-feature"><div><span className="section-label">01 — FOOD & DRINK</span><h2>{t.home.food}</h2><p>{t.home.foodLead}</p><Link href={"/"+locale+"/food"} className="outline-link">{t.food.details} ↗</Link></div><div className="intl-home-feature-art intl-home-feature-photo"><img src={photoAssets.udon.src} alt={photoAssets.udon.alt} loading="lazy"/><small>ILLUSTRATIVE FOOD PHOTO · PAKUTASO</small></div><div className="intl-home-number">01</div></section>
  <section className="section-wrap intl-home-feature intl-home-feature-onsen"><div><span className="section-label">02 — THE ONSEN ENCYCLOPEDIA</span><h2>{t.home.onsen}</h2><p>{t.home.onsenLead}</p><Link href={"/"+locale+"/onsen"} className="outline-link">{t.onsen.details} ↗</Link></div><div className="intl-home-feature-art intl-home-feature-photo"><img src={photoAssets.dogo.src} alt={photoAssets.dogo.alt} loading="lazy"/><small>PHOTO: IYOKANNET / DOGO ONSEN HONKAN</small></div><div className="intl-home-number">02</div></section>
  <section className="section-wrap intl-home-photo-gallery">
   <div className="section-heading"><div><span className="section-label">A VISUAL JOURNEY / SHIKOKU</span><h2>{locale==="en"?"Sea, land & local stories.":"바다와 산, 지역의 이야기."}</h2><p>{locale==="en"?"A few views of the island, from island bridges to mountain roads and quiet cafe moments.":"섬을 잇는 다리, 산길, 조용한 카페의 시간까지. 시코쿠의 풍경을 사진으로 만나보세요."}</p></div></div>
   <div className="intl-home-photo-grid">
    <figure><img src={photoAssets.setouchi.src} alt={photoAssets.setouchi.alt} loading="lazy"/><figcaption><span>SETouchi / EHIME</span><strong>{locale==="en"?"Crossing the blue islands":"푸른 섬들을 건너다"}</strong></figcaption></figure>
    <figure><img src={photoAssets.shikokuKarst.src} alt={photoAssets.shikokuKarst.alt} loading="lazy"/><figcaption><span>NATURE / SHIKOKU KARST</span><strong>{locale==="en"?"A road through the highlands":"고원의 능선을 따라"}</strong></figcaption></figure>
    <figure><img src={photoAssets.cafe.src} alt={photoAssets.cafe.alt} loading="lazy"/><figcaption><span>CAFÉ / IMAGE PHOTO</span><strong>{locale==="en"?"A pause along the way":"여행 중 잠시 쉬어가기"}</strong></figcaption></figure>
   </div>
  </section>
  <section className="section-wrap intl-home-themes" id="journal"><div className="section-heading"><div><span className="section-label">03 — THE FIELD NOTES</span><h2>{t.home.features}</h2><p>{t.home.featuresLead}</p></div><Link href={"/"+locale+"/themes"} className="outline-link">{t.themes.back} ↗</Link></div><div className="intl-theme-grid">{featured.map(item=>{const copy=item.translations[locale];return <Link href={"/"+locale+"/themes/"+item.slug} key={item.slug}><ThemeIllustration slug={item.slug} category={item.category}/><span>{item.category} / {item.prefecture}</span><h3>{copy.title}</h3><p>{copy.excerpt}</p><b>{t.themes.read} ↗</b></Link>})}</div></section>
  <section className="section-wrap intl-home-themes"><span className="section-label">04 — THE FIELD GUIDE</span><h2>{locale==="en"?"Explore places.":"여행 장소 둘러보기."}</h2><p>{locale==="en"?"Nature, culture and destinations across four prefectures.":"시코쿠 4개 현의 자연과 문화, 여행지를 살펴보세요."}</p><Link href={"/"+locale+"/places"} className="outline-link">{locale==="en"?"OPEN THE FIELD GUIDE":"필드 가이드 열기"} ↗</Link></section>
 </main>;
}
