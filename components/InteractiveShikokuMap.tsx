"use client";
import Link from "next/link";
import {useState} from "react";
import {municipalBoundaries,mapViewBox} from "../data/shikoku-map";
import {prefectureProfiles} from "../data/regions";
import type {Locale} from "../data/messages";

export default function InteractiveShikokuMap({locale,selectedPrefecture}:{locale?:"ja"|Locale;selectedPrefecture?:string}){
 const [active,setActive]=useState(selectedPrefecture||"all");
 const [hovered,setHovered]=useState("");
 const prefix=locale&&locale!=="ja"?"/"+locale:"";
 const shown=active==="all"?municipalBoundaries:municipalBoundaries.filter(m=>m.prefectureSlug===active);
 const activeProfile=prefectureProfiles.find(p=>p.slug===active);
 const regionLabel=(name:string)=>locale==="en"?({ "徳島県":"TOKUSHIMA","香川県":"KAGAWA","愛媛県":"EHIME","高知県":"KOCHI"} as Record<string,string>)[name]||name:locale==="ko"?({ "徳島県":"도쿠시마","香川県":"가가와","愛媛県":"에히메","高知県":"고치"} as Record<string,string>)[name]||name:name;
 return <section className="regional-map-section">
  <div className="regional-map-heading"><div><span className="section-label">THE ISLAND / 95 MUNICIPALITIES</span><h2>{locale==="en"?"Explore the map.":locale==="ko"?"지도로 시코쿠 둘러보기":"Map your Shikoku."}</h2><p>{locale==="en"?"Select a municipality on the map, or choose a prefecture to browse its local guides.":locale==="ko"?"지도에서 시정촌을 선택하거나 현을 골라 지역 가이드를 살펴보세요.":"地図の市町村を選ぶか、県を選択して地域ガイドを探せます。"}</p></div><span className="regional-map-count">04 PREFECTURES / 95 MUNICIPALITIES</span></div>
  <div className="regional-map-layout">
   <div className="regional-map-canvas">
    <div className="regional-map-legend">{prefectureProfiles.map(p=><button key={p.slug} className={active===p.slug?"active":""} onClick={()=>setActive(p.slug)}><i className={"legend-dot "+p.slug}/>{regionLabel(p.name)}</button>)}</div>
    <svg className="shikoku-map-svg" viewBox={mapViewBox} role="img" aria-label="四国4県95市町村の行政区域地図">
     {municipalBoundaries.map(m=><path key={m.code} d={m.path} className={"map-municipality "+m.prefectureSlug+(active!=="all"&&active!==m.prefectureSlug?" map-muted":"")} role="link" tabIndex={0} aria-label={m.prefecture+" "+m.name+" の紹介"} onMouseEnter={()=>setHovered(m.name)} onMouseLeave={()=>setHovered("")} onFocus={()=>setHovered(m.name)} onBlur={()=>setHovered("")} onClick={()=>{window.location.href=prefix+"/regions/"+m.prefectureSlug+"/"+m.code}} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();window.location.href=prefix+"/regions/"+m.prefectureSlug+"/"+m.code}}}><title>{m.prefecture} {m.name}</title></path>)}
    </svg>
    <div className="regional-map-caption"><span>{hovered? "SELECTED / "+hovered:activeProfile?activeProfile.englishName:"SHIKOKU, JAPAN"}</span><span>BOUNDARY DATA: 2021</span></div>
   </div>
   <aside className="regional-map-aside">
    <div className="regional-map-filter"><button className={active==="all"?"active":""} onClick={()=>setActive("all")}>{locale==="en"?"ALL PREFECTURES":locale==="ko"?"전체 현":"四県すべて"}</button>{prefectureProfiles.map(p=><Link key={p.slug} href={prefix+"/regions/"+p.slug} className={active===p.slug?"active":""} onMouseEnter={()=>setActive(p.slug)}>{regionLabel(p.name)} <span>↗</span></Link>)}</div>
    <div className="regional-map-municipalities"><span className="section-label">{activeProfile?regionLabel(activeProfile.name):locale==="en"?"MUNICIPALITIES":"市町村を選択"}</span><div>{shown.map(m=><Link key={m.code} href={prefix+"/regions/"+m.prefectureSlug+"/"+m.code}>{m.name}<span>↗</span></Link>)}</div></div>
   </aside>
  </div>
  <p className="map-source-note">行政区域の境界形状：国土交通省「国土数値情報（行政区域データ）」2021年版を基にした簡素化GeoJSON（SmartNews Media Research Institute）。現行の市町村名・構成は2026年資料に基づき確認。境界線は参考表示です。</p>
 </section>;
}
