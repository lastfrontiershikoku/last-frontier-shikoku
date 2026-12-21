"use client";
import {useMemo,useState} from "react";
import Link from "next/link";
import {restaurants} from "../data/restaurants";
import {onsens} from "../data/onsen";
import type {Locale} from "../data/messages";
import {getMessages} from "../data/messages";
import {getVenueCopy,getOnsenCopy,getPrefectureName} from "../data/international";
import {FoodIllustration,OnsenIllustration} from "./EditorialIllustrations";

export default function InternationalDirectory({kind,locale}:{kind:"food"|"onsen";locale:Locale}){
 const [prefecture,setPrefecture]=useState("all");
 const [type,setType]=useState("all");
 const [query,setQuery]=useState("");
 const t=getMessages(locale);
 const isFood=kind==="food";
 const visibleFood=useMemo(()=>restaurants.filter(item=>{
  const matchesPrefecture=prefecture==="all"||item.prefecture===prefecture;
  const matchesType=type==="all"||(type==="cafe"?item.venueType==="cafe":item.venueType!=="cafe");
  const c=getVenueCopy(item,locale);
  const q=query.trim().toLowerCase();
  const matchesQuery=!q||[c.title,c.summary,item.name,item.englishName,item.area,item.category,...item.signatureDishes].join(" ").toLowerCase().includes(q);
  return matchesPrefecture&&matchesType&&matchesQuery;
 }),[prefecture,type,query,locale]);
 const visibleOnsen=useMemo(()=>onsens.filter(item=>{
  const matchesPrefecture=prefecture==="all"||item.prefecture===prefecture;
  const c=getOnsenCopy(item,locale);
  const q=query.trim().toLowerCase();
  const matchesQuery=!q||[c.title,c.subtitle,c.summary,item.name,item.englishName,item.area,item.onsenType].join(" ").toLowerCase().includes(q);
  return matchesPrefecture&&matchesQuery;
 }),[prefecture,query,locale]);
 const prefectures=[["徳島",getPrefectureName("徳島",locale)],["香川",getPrefectureName("香川",locale)],["愛媛",getPrefectureName("愛媛",locale)],["高知",getPrefectureName("高知",locale)]] as const;
 if(isFood)return <div className="intl-directory">
  <div className="intl-directory-tools">
   <div className="intl-filter-row"><div className="intl-filter-label">{t.food.prefecture}</div><div className="intl-filter-options">
    <button type="button" className={prefecture==="all"?"active":""} onClick={()=>setPrefecture("all")}>{t.common.allPrefectures}</button>
    {prefectures.map(([value,label])=><button type="button" className={prefecture===value?"active":""} key={value} onClick={()=>setPrefecture(value)}>{label}</button>)}
   </div></div>
   <div className="intl-filter-row"><div className="intl-filter-label">TYPE</div><div className="intl-filter-options">
    {[["all",t.food.all],["restaurant",t.food.restaurants],["cafe",t.food.cafes]].map(([value,label])=><button type="button" className={type===value?"active":""} key={value} onClick={()=>setType(value)}>{label}</button>)}
   </div></div>
   <input className="intl-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.food.search} aria-label={t.food.search}/>
  </div>
  <div className="intl-results-row"><strong>{visibleFood.length.toString().padStart(2,"0")} <span>{t.food.results}</span></strong><span>FOUR PREFECTURES / LOCAL FOOD & CAFÉS</span></div>
  {visibleFood.length?<div className="intl-card-grid">{visibleFood.map(item=>{
   const c=getVenueCopy(item,locale);
   return <Link className="intl-place-card" href={"/"+locale+"/food/"+item.slug} key={item.slug}>
    <div className="intl-card-image"><FoodIllustration subject={[item.category,item.foodGroup,...item.signatureDishes].join(" ")} className="intl-card-art"/><span>{getPrefectureName(item.prefecture,locale)} · {item.area}</span><b>{item.venueType==="cafe"?t.food.cafes.toUpperCase():t.food.restaurants.toUpperCase()}</b></div>
    <div className="intl-card-copy"><span className="eyebrow">{c.category.toUpperCase()}</span><h2>{c.title}</h2><p className="intl-native-name">{item.name}</p><p>{c.summary}</p><div className="intl-chip-row">{c.signatures.slice(0,3).map((dish)=><span key={dish}>{dish}</span>)}</div><strong className="intl-card-link">{t.food.details} ↗</strong></div>
   </Link>;
  })}</div>:<p className="intl-empty">{t.common.noResults}</p>}
 </div>;
 return <div className="intl-directory">
  <div className="intl-directory-tools">
   <div className="intl-filter-row"><div className="intl-filter-label">{t.onsen.prefecture}</div><div className="intl-filter-options">
    <button type="button" className={prefecture==="all"?"active":""} onClick={()=>setPrefecture("all")}>{t.common.allPrefectures}</button>
    {prefectures.map(([value,label])=><button type="button" className={prefecture===value?"active":""} key={value} onClick={()=>setPrefecture(value)}>{label}</button>)}
   </div></div>
   <input className="intl-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.onsen.search} aria-label={t.onsen.search}/>
  </div>
  <div className="intl-results-row"><strong>{visibleOnsen.length.toString().padStart(2,"0")} <span>{t.onsen.results}</span></strong><span>SPRING PROFILES / OFFICIAL VISITOR INFORMATION</span></div>
  {visibleOnsen.length?<div className="intl-card-grid">{visibleOnsen.map(item=>{
   const c=getOnsenCopy(item,locale);
   return <Link className="intl-place-card intl-onsen-card" href={"/"+locale+"/onsen/"+item.slug} key={item.slug}>
    <div className="intl-card-image"><OnsenIllustration subject={[item.onsenType,item.area,item.name].join(" ")} className="intl-card-art"/><span>{getPrefectureName(item.prefecture,locale)} · {item.area}</span><b>ONSEN</b></div>
    <div className="intl-card-copy"><span className="eyebrow">{item.onsenType.toUpperCase()}</span><h2>{c.title}</h2><p className="intl-native-name">{item.name}</p><p>{c.summary}</p><div className="intl-chip-row">{item.tags.slice(0,3).map(tag=><span key={tag}>{tag}</span>)}</div><strong className="intl-card-link">{t.onsen.details} ↗</strong></div>
   </Link>;
  })}</div>:<p className="intl-empty">{t.common.noResults}</p>}
 </div>;
}
