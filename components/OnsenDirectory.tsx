"use client";
import {useMemo,useState} from "react";
import Link from "next/link";
import OnsenCard from "./OnsenCard";
import {onsens} from "../data/onsen";
import type {Onsen} from "../data/onsen";

const prefectures=["すべて","徳島","香川","愛媛","高知"];
const types=["すべて",...Array.from(new Set(onsens.map(item=>item.onsenType)))];
const accessTypes=["すべて","日帰り入浴可","宿泊施設・温泉郷中心","足湯あり"];
const categories=["すべて","温泉郷","温泉施設","宿泊施設の温泉","人工温泉施設"];

function entryKind(onsen:Onsen){
 if(onsen.entryKind) return onsen.entryKind;
 if(["konpira-onsenkyo","shionoe-onsenkyo","ashizuri-onsenkyo","dogo-onsen","nibukawa-onsen"].includes(onsen.slug)) return "温泉郷";
 return "温泉施設";
}

function matchesAccess(type:string,onsen:Onsen){
 if(type==="すべて") return true;
 const dayUse=onsen.dayUseAvailable ?? /日帰り入浴可|日帰り入浴施設/.test(onsen.dayUse);
 if(type==="日帰り入浴可") return dayUse;
 if(type==="足湯あり") return onsen.footbathAvailable ?? /足湯/.test([onsen.dayUse,onsen.description,...onsen.tags].join(" "));
 return entryKind(onsen)==="温泉郷" || entryKind(onsen)==="宿泊施設の温泉" || !dayUse;
}

export default function OnsenDirectory(){
 const [prefecture,setPrefecture]=useState("すべて");
 const [type,setType]=useState("すべて");
 const [access,setAccess]=useState("すべて");
 const [category,setCategory]=useState("すべて");
 const [query,setQuery]=useState("");
 const filtered=useMemo(()=>{
  const q=query.trim().toLocaleLowerCase("ja-JP");
  return onsens.filter(onsen=>{
   const text=[onsen.name,onsen.englishName,onsen.prefecture,onsen.area,onsen.onsenType,onsen.subtitle,onsen.description,onsen.springQuality,onsen.bathingStyle,onsen.dayUse,onsen.entryKind||"",...onsen.highlights,...onsen.tags].join(" ").toLocaleLowerCase("ja-JP");
   return (prefecture==="すべて"||onsen.prefecture===prefecture)
    &&(type==="すべて"||onsen.onsenType===type)
    &&(category==="すべて"||entryKind(onsen)===category)
    &&matchesAccess(access,onsen)
    &&(!q||text.includes(q));
  });
 },[prefecture,type,access,category,query]);
 const counts=prefectures.slice(1).map(name=>({name,count:onsens.filter(item=>item.prefecture===name).length}));
 function reset(){setPrefecture("すべて");setType("すべて");setAccess("すべて");setCategory("すべて");setQuery("");}
 return <div className="onsen-directory">
  <div className="onsen-overview">
   <div className="onsen-overview-total"><strong>{onsens.length.toString().padStart(2,"0")}</strong><span>ONSEN DESTINATIONS & BATHS</span></div>
   <div className="onsen-prefecture-counts">{counts.map(item=><button key={item.name} type="button" onClick={()=>setPrefecture(item.name)} className={prefecture===item.name?"onsen-prefecture-count selected":"onsen-prefecture-count"}><span>{item.name}</span><strong>{item.count.toString().padStart(2,"0")}</strong></button>)}</div>
  </div>
  <div className="onsen-filter-panel">
   <div className="onsen-filter-heading"><div><div className="section-label">FIND YOUR ONSEN</div><p>県・温泉のタイプ・施設区分・利用スタイルから探す</p></div><button type="button" onClick={reset} className="onsen-reset">RESET FILTERS ↺</button></div>
   <div className="onsen-filter-block"><span className="onsen-filter-label">PREFECTURE</span><div className="onsen-filter-buttons">{prefectures.map(item=><button key={item} type="button" onClick={()=>setPrefecture(item)} className={prefecture===item?"filter active":"filter"}>{item}</button>)}</div></div>
   <div className="onsen-filter-selects">
    <label><span className="onsen-filter-label">ONSEN SETTING</span><select value={type} onChange={e=>setType(e.target.value)} aria-label="温泉のタイプ">{types.map(item=><option value={item} key={item}>{item}</option>)}</select></label>
    <label><span className="onsen-filter-label">FACILITY TYPE</span><select value={category} onChange={e=>setCategory(e.target.value)} aria-label="施設区分">{categories.map(item=><option value={item} key={item}>{item}</option>)}</select></label>
    <label><span className="onsen-filter-label">BATHING STYLE</span><select value={access} onChange={e=>setAccess(e.target.value)} aria-label="入浴スタイル">{accessTypes.map(item=><option value={item} key={item}>{item}</option>)}</select></label>
   </div>
   <div className="onsen-search"><input placeholder="温泉名・泉質・景色・看板の特徴で検索" aria-label="温泉検索" value={query} onChange={e=>setQuery(e.target.value)}/><span>⌕</span></div>
  </div>
  <div className="onsen-results-row"><strong>{filtered.length.toString().padStart(2,"0")} <span>RESULTS</span></strong><span>SPRING DATA / OFFICIAL VISITOR INFORMATION</span></div>
  {filtered.length>0?<div className="onsen-grid">{filtered.map(item=><OnsenCard key={item.slug} onsen={item}/>)}</div>:<div className="onsen-empty"><strong>NO MATCHING ONSEN</strong><p>条件に一致する温泉がありません。検索条件を変更してください。</p><button className="outline-link" type="button" onClick={reset}>RESET SEARCH ↺</button></div>}
  <div className="onsen-editorial-note"><span className="section-label">A NOTE ON ONSEN DATA</span><p>泉質表示は公式施設・自治体・観光協会が掲載する表記に基づいています。「温泉郷」は複数の源泉や宿泊施設の集合を指す場合があり、共通の泉質・営業時間・料金があるとは限りません。入浴前に各施設の最新案内をご確認ください。</p><Link href="/photo-credits">PHOTO CREDITS & IMAGE POLICY ↗</Link></div>
 </div>;
}