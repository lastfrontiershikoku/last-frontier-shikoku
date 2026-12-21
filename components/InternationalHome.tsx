import Link from "next/link";
import type {Locale} from "../data/messages";
import {getMessages} from "../data/messages";
import {themes} from "../data/themes";
import {FoodIllustration,OnsenIllustration,ThemeIllustration} from "./EditorialIllustrations";
export default function InternationalHome({locale}:{locale:Locale}){
 const t=getMessages(locale);
 const featured=themes.slice(0,4);
 return <main className="intl-home">
  <section className="intl-home-hero" id="explore"><div className="section-wrap"><span className="intl-home-kicker">{t.home.kicker}</span><h1>{t.home.title}</h1><p>{t.home.lead}</p><Link className="plan-button" href={"/"+locale+"/food"}>{t.home.explore} ↗</Link><span className="intl-home-note">TOKUSHIMA / KAGAWA / EHIME / KOCHI</span></div></section>
  <section className="section-wrap intl-home-feature"><div><span className="section-label">01 — FOOD & DRINK</span><h2>{t.home.food}</h2><p>{t.home.foodLead}</p><Link href={"/"+locale+"/food"} className="outline-link">{t.food.details} ↗</Link></div><div className="intl-home-feature-art"><FoodIllustration subject="Sanuki udon and regional seafood"/></div><div className="intl-home-number">01</div></section>
  <section className="section-wrap intl-home-feature intl-home-feature-onsen"><div><span className="section-label">02 — THE ONSEN ENCYCLOPEDIA</span><h2>{t.home.onsen}</h2><p>{t.home.onsenLead}</p><Link href={"/"+locale+"/onsen"} className="outline-link">{t.onsen.details} ↗</Link></div><div className="intl-home-feature-art"><OnsenIllustration subject="mountain valley hot spring"/></div><div className="intl-home-number">02</div></section>
  <section className="section-wrap intl-home-themes" id="journal"><div className="section-heading"><div><span className="section-label">03 — THE FIELD NOTES</span><h2>{t.home.features}</h2><p>{t.home.featuresLead}</p></div><Link href={"/"+locale+"/themes"} className="outline-link">{t.themes.back} ↗</Link></div><div className="intl-theme-grid">{featured.map(item=>{const copy=item.translations[locale];return <Link href={"/"+locale+"/themes/"+item.slug} key={item.slug}><ThemeIllustration slug={item.slug} category={item.category}/><span>{item.category} / {item.prefecture}</span><h3>{copy.title}</h3><p>{copy.excerpt}</p><b>{t.themes.read} ↗</b></Link>})}</div></section>
  <section className="section-wrap intl-home-themes"><span className="section-label">04 — THE FIELD GUIDE</span><h2>{locale==="en"?"Explore places.":"여행 장소 둘러보기."}</h2><p>{locale==="en"?"Nature, culture and destinations across four prefectures.":"시코쿠 4개 현의 자연과 문화, 여행지를 살펴보세요."}</p><Link href={"/"+locale+"/places"} className="outline-link">{locale==="en"?"OPEN THE FIELD GUIDE":"필드 가이드 열기"} ↗</Link></section>
 </main>;
}
