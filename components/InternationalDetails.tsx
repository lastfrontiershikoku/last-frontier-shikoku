import Link from "next/link";
import type {Locale} from "../data/messages";
import {getMessages} from "../data/messages";
import {getVenueCopy,getOnsenCopy,getPrefectureName,localizedMenuCategory} from "../data/international";
import type {Restaurant} from "../data/restaurants";
import type {Onsen} from "../data/onsen";
import FoodVisualProfile from "./FoodVisualProfile";
import OnsenVisualProfile from "./OnsenVisualProfile";
import {FoodIllustration,OnsenIllustration} from "./EditorialIllustrations";

export function InternationalFoodDetail({restaurant,locale}:{restaurant:Restaurant;locale:Locale}){
 const t=getMessages(locale);const c=getVenueCopy(restaurant,locale);const isCafe=restaurant.venueType==="cafe";
 return <main className="intl-detail-page">
  <section className="intl-detail-hero"><FoodIllustration subject={[restaurant.category,restaurant.foodGroup,...restaurant.signatureDishes].join(" ")} className="editorial-hero-art"/><div className="section-wrap"><span>{getPrefectureName(restaurant.prefecture,locale)} / SHIKOKU FOOD DIRECTORY</span><h1>{c.title}</h1><p>{c.summary}</p><div className="intl-chip-row">{c.signatures.map(item=><span key={item}>{item}</span>)}</div></div></section>
  <div className="section-wrap intl-detail-body">
   <div className="intl-breadcrumb"><Link href={"/"+locale}>HOME</Link><span>/</span><Link href={"/"+locale+"/food"}>FOOD</Link><span>/</span>{getPrefectureName(restaurant.prefecture,locale)}</div>
   <section className="intl-detail-intro"><div><span className="section-label">01 — {t.detail.about}</span><h2>{restaurant.name}</h2><p>{c.summary}</p><p className="intl-native-note">The local name and original menu terms are retained for use when ordering.</p></div><aside><span>{isCafe?t.food.cafes.toUpperCase():t.food.restaurants.toUpperCase()}</span><strong>{c.category}</strong><small>{restaurant.area}</small></aside></section>
   <FoodVisualProfile restaurant={restaurant} locale={locale}/>
   <section className="intl-detail-section"><div className="section-label">02 — {t.detail.menu}</div><h2>{t.food.menu}</h2><div className="intl-menu-list">
    {restaurant.menu.length?restaurant.menu.map(item=><article key={item.id}><span>{localizedMenuCategory(item.category,locale)}</span><h3>{item.name}</h3><p>{item.description}</p><small>{typeof item.priceYen==="number"?"¥"+item.priceYen.toLocaleString("en-US"):(locale==="en"?"Check the current official menu": "최신 공식 메뉴에서 확인하세요")}</small></article>):<p>See the official menu for current offerings.</p>}
   </div><p className="intl-source-note">{t.detail.menuSource}</p></section>
   <section className="intl-detail-section"><div className="section-label">03 — {t.detail.visit}</div><h2>{t.detail.visit}</h2>
    <div className="intl-info-grid">
     <div><span>{t.detail.address}</span><strong>{restaurant.address}</strong></div>
     {restaurant.phone&&<div><span>{t.detail.phone}</span><strong>{restaurant.phone}</strong></div>}
     <div><span>{t.detail.hours}</span>{restaurant.hours.map(v=><strong key={v}>{v}</strong>)}</div>
     <div><span>{t.detail.closed}</span><strong>{restaurant.closed}</strong></div>
     <div><span>{t.detail.parking}</span><strong>{restaurant.parking}</strong></div>
     <div><span>{t.detail.seats}</span><strong>{restaurant.seats}</strong></div>
     <div><span>{t.detail.reservation}</span><strong>{restaurant.reservation}</strong></div>
     <div><span>{t.detail.access}</span><strong>{restaurant.access}</strong></div>
    </div>
    <p className="intl-source-note">{t.detail.verify} {restaurant.priceGuide}</p>
    <div className="intl-map"><iframe title={restaurant.name+" map"} src={"https://www.google.com/maps?q="+encodeURIComponent(restaurant.address)+"&output=embed"} loading="lazy"/><a href={restaurant.mapUrl} target="_blank" rel="noreferrer">{t.detail.map} ↗</a></div>
   </section>
   <section className="intl-official-links"><div><span className="section-label">04 — {t.detail.official}</span><p>{t.common.sourceNote}</p></div><div>{restaurant.officialUrl&&<a href={restaurant.officialUrl} target="_blank" rel="noreferrer">{t.common.official} ↗</a>}{restaurant.menuUrl&&<a href={restaurant.menuUrl} target="_blank" rel="noreferrer">MENU ↗</a>}{restaurant.instagramUrl&&<a href={restaurant.instagramUrl} target="_blank" rel="noreferrer">INSTAGRAM ↗</a>}</div></section>
   <Link className="outline-link intl-back" href={"/"+locale+"/food"}>{t.detail.backFood} ↗</Link>
  </div>
 </main>;
}

export function InternationalOnsenDetail({onsen,locale}:{onsen:Onsen;locale:Locale}){
 const t=getMessages(locale);const c=getOnsenCopy(onsen,locale);const entry=onsen.entryKind||"温泉施設";
 return <main className="intl-detail-page intl-onsen-detail">
  <section className="intl-detail-hero intl-onsen-detail-hero"><OnsenIllustration subject={[onsen.onsenType,onsen.area,onsen.name].join(" ")} className="editorial-hero-art"/><div className="section-wrap"><span>{getPrefectureName(onsen.prefecture,locale)} / THE ONSEN ENCYCLOPEDIA</span><h1>{c.title}</h1><p>{c.subtitle}</p><div className="intl-chip-row"><span>{c.experience}</span><span>{onsen.area}</span></div></div></section>
  <div className="section-wrap intl-detail-body">
   <div className="intl-breadcrumb"><Link href={"/"+locale}>HOME</Link><span>/</span><Link href={"/"+locale+"/onsen"}>ONSEN</Link><span>/</span>{getPrefectureName(onsen.prefecture,locale)}</div>
   <section className="intl-detail-intro"><div><span className="section-label">01 — {t.detail.about}</span><h2>{onsen.name}</h2><p>{c.summary}</p><p className="intl-native-note">{c.experience}</p></div><aside><span>{entry.toUpperCase()}</span><strong>{c.profile}</strong><small>{onsen.onsenType}</small></aside></section>
   <OnsenVisualProfile onsen={onsen} locale={locale}/>
   <section className="intl-detail-section"><div className="section-label">02 — {t.detail.visit}</div><h2>{t.detail.visitNotes}</h2>
    <div className="intl-info-grid">
     <div><span>{t.detail.spring}</span><strong>{c.profile}</strong></div>
     <div><span>{t.detail.bath}</span><strong>{onsen.bathingStyle}</strong></div>
     <div><span>{t.detail.address}</span><strong>{onsen.address}</strong></div>
     <div><span>{t.detail.phone}</span><strong>{onsen.phone||"See the official facility information"}</strong></div>
     <div><span>{t.detail.hours}</span><strong>{onsen.hours}</strong></div>
     <div><span>{t.detail.closed}</span><strong>{onsen.closed}</strong></div>
     <div><span>{t.detail.access}</span><strong>{onsen.access}</strong></div>
     <div><span>{t.detail.parking}</span><strong>{onsen.parking}</strong></div>
     <div><span>DAY USE / ADMISSION</span><strong>{onsen.dayUse} {onsen.fee}</strong></div>
    </div>
    <p className="intl-source-note">{t.detail.verify} {t.detail.menuSource}</p>
    <div className="intl-map"><iframe title={onsen.name+" map"} src={"https://www.google.com/maps?q="+encodeURIComponent(onsen.address)+"&output=embed"} loading="lazy"/><a href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(onsen.address)} target="_blank" rel="noreferrer">{t.detail.map} ↗</a></div>
   </section>
   <section className="intl-official-links"><div><span className="section-label">03 — {t.detail.official}</span><p>{t.common.sourceNote}</p></div><div>{onsen.officialUrl&&<a href={onsen.officialUrl} target="_blank" rel="noreferrer">{t.common.official} ↗</a>}{onsen.officialInfoUrl&&onsen.officialInfoUrl!==onsen.officialUrl&&<a href={onsen.officialInfoUrl} target="_blank" rel="noreferrer">TOURISM INFORMATION ↗</a>}</div></section>
   <Link className="outline-link intl-back" href={"/"+locale+"/onsen"}>{t.detail.backOnsen} ↗</Link>
  </div>
 </main>;
}
