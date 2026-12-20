"use client";
import {useMemo,useState} from "react";
import Link from "next/link";
import RestaurantCard from "./RestaurantCard";
import {restaurants} from "../data/restaurants";
const prefectures=["すべて","徳島","香川","愛媛","高知"];
const groups=["すべて",...Array.from(new Set(restaurants.map(r=>r.foodGroup)))];
const categories=["すべて",...Array.from(new Set(restaurants.map(r=>r.category)))];
export default function FoodDirectory(){
 const [prefecture,setPrefecture]=useState("すべて");
 const [group,setGroup]=useState("すべて");
 const [category,setCategory]=useState("すべて");
 const [query,setQuery]=useState("");
 const filtered=useMemo(()=>{
  const q=query.trim().toLocaleLowerCase("ja-JP");
  return restaurants.filter(r=>{
   const haystack=[r.name,r.englishName,r.prefecture,r.area,r.category,r.foodGroup,r.description,...r.signatureDishes,...r.tags].join(" ").toLocaleLowerCase("ja-JP");
   return (prefecture==="すべて"||r.prefecture===prefecture)&&(group==="すべて"||r.foodGroup===group)&&(category==="すべて"||r.category===category)&&(!q||haystack.includes(q));
  });
 },[prefecture,group,category,query]);
 const counts=prefectures.slice(1).map(name=>({name,count:restaurants.filter(r=>r.prefecture===name).length}));
 function reset(){setPrefecture("すべて");setGroup("すべて");setCategory("すべて");setQuery("");}
 return <div className="food-directory">
  <div className="food-directory-overview">
   <div className="food-directory-stat"><strong>{restaurants.length}</strong><span>RESTAURANTS & FOOD SPOTS</span></div>
   <div className="food-directory-prefectures">{counts.map(item=><button key={item.name} type="button" onClick={()=>setPrefecture(item.name)} className={prefecture===item.name?"food-prefecture-count selected":"food-prefecture-count"}><span>{item.name}</span><strong>{item.count.toString().padStart(2,"0")}</strong></button>)}</div>
  </div>
  <div className="food-filter-panel">
   <div className="food-filter-heading"><div><div className="section-label">FIND YOUR TABLE</div><p>県・料理ジャンル・店名から探す</p></div><button type="button" className="food-reset-button" onClick={reset}>RESET FILTERS ↺</button></div>
   <div className="food-filter-block"><span className="food-filter-label">PREFECTURE</span><div className="food-filter-group" aria-label="県で絞り込む">{prefectures.map(item=><button className={prefecture===item?"filter active":"filter"} key={item} onClick={()=>setPrefecture(item)} type="button">{item}</button>)}</div></div>
   <div className="food-filter-selects">
    <label><span className="food-filter-label">FOOD CATEGORY</span><select aria-label="料理の大分類" value={group} onChange={e=>{setGroup(e.target.value);setCategory("すべて");}}>{groups.map(item=><option key={item} value={item}>{item==="すべて"?"すべての料理ジャンル":item}</option>)}</select></label>
    <label><span className="food-filter-label">LOCAL SPECIALTY</span><select aria-label="料理の種類" value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(item=><option key={item} value={item}>{item==="すべて"?"すべての郷土料理・料理名":item}</option>)}</select></label>
   </div>
   <div className="food-search-row"><input aria-label="レストラン・料理検索" placeholder="店名・地域・看板料理・キーワードで検索" value={query} onChange={e=>setQuery(e.target.value)}/><span className="food-search-icon">⌕</span></div>
  </div>
  <div className="food-results-heading"><div><strong>{filtered.length.toString().padStart(2,"0")}</strong><span> RESULTS</span></div><span>OFFICIAL INFORMATION / FIELD REVIEW STATUS SHOWN</span></div>
  {filtered.length>0?<div className="restaurant-grid">{filtered.map(r=><RestaurantCard key={r.slug} restaurant={r}/>)}</div>:<div className="food-empty-state"><span>NO MATCHING RESTAURANTS</span><p>検索条件に一致するお店はありません。条件をリセットするか、別の料理名で検索してください。</p><button type="button" className="outline-link" onClick={reset}>RESET SEARCH ↺</button></div>}
  <div className="directory-editorial-note"><span className="section-label">ABOUT THIS DIRECTORY</span><p>掲載情報は各店舗の公式案内・自治体や観光協会の公式情報を中心に整理しています。営業時間や休業日は変更される場合があります。現地取材を行っていない店舗には、編集部評価を付けていません。</p><Link href="/photo-credits">PHOTO CREDITS & IMAGE POLICY ↗</Link></div>
 </div>;
}