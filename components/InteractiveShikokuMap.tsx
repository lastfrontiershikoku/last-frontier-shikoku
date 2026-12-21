"use client";
import Link from "next/link";
import {useMemo,useState} from "react";
import {municipalBoundaries,mapViewBox} from "../data/shikoku-map";
import {prefectureProfiles} from "../data/regions";
import {categoryDefinitions} from "../data/categories";
import type {GuideArticle,CategorySlug} from "../data/categories";
import type {Locale} from "../data/messages";

type Props={locale?:"ja"|Locale;selectedPrefecture?:string;selectedMunicipalityCode?:string;articles:GuideArticle[]};
const categoryLabel=(slug:CategorySlug,locale?:"ja"|Locale)=>{
 const item=categoryDefinitions.find(c=>c.slug===slug);
 return !item?slug:locale==="en"?item.en:locale==="ko"?item.ko:item.ja;
};
export default function InteractiveShikokuMap({locale,selectedPrefecture,selectedMunicipalityCode,articles}:Props){
 const [active,setActive]=useState(selectedPrefecture||"all");
 const [activeMunicipalityCode,setActiveMunicipalityCode]=useState(selectedMunicipalityCode||"");
 const [hovered,setHovered]=useState("");
 const [query,setQuery]=useState("");
 const [category,setCategory]=useState<"all"|CategorySlug>("all");
 const prefix=locale&&locale!=="ja"?"/"+locale:"";
 const shown=useMemo(()=>municipalBoundaries.filter(m=>active==="all"||m.prefectureSlug===active),[active]);
 const activeProfile=prefectureProfiles.find(p=>p.slug===active);
 const activeMunicipality=municipalBoundaries.find(m=>m.code===activeMunicipalityCode);
 const activePrefectureName=activeProfile?.name||activeMunicipality?.prefecture;
 const prefectureArticles=useMemo(()=>articles.filter(a=>active==="all"||a.prefecture.includes(activePrefectureName?.replace("県","")||"")||a.area?.includes(activePrefectureName?.replace("県","")||"")),[articles,active,activePrefectureName]);
 const searchedArticles=useMemo(()=>prefectureArticles.filter(a=>(category==="all"||a.category===category)&&(!query||(a.title+" "+a.prefecture+" "+(a.area||"")+" "+a.excerpt+" "+a.type).toLowerCase().includes(query.toLowerCase()))),[prefectureArticles,category,query]);
 const isLocal=(article:GuideArticle)=>!!activeMunicipality&&((article.area||"").includes(activeMunicipality.name)||article.title.includes(activeMunicipality.name)||article.excerpt.includes(activeMunicipality.name));
 const localArticles=activeMunicipality?searchedArticles.filter(isLocal):[];
 const widerArticles=activeMunicipality?searchedArticles.filter(a=>!isLocal(a)):searchedArticles;
 const regionLabel=(name:string)=>locale==="en"?({ "徳島県":"TOKUSHIMA","香川県":"KAGAWA","愛媛県":"EHIME","高知県":"KOCHI"} as Record<string,string>)[name]||name:locale==="ko"?({ "徳島県":"도쿠시마","香川県":"가가와","愛媛県":"에히메","高知県":"고치"} as Record<string,string>)[name]||name:name;
 const text=(ja:string,en:string,ko:string)=>locale==="en"?en:locale==="ko"?ko:ja;
 const choosePrefecture=(slug:string)=>{setActive(slug);setActiveMunicipalityCode("");};
 const chooseMunicipality=(m:typeof municipalBoundaries[number])=>{setActive(m.prefectureSlug);setActiveMunicipalityCode(m.code);setHovered(m.name);};
 const articleCards=(items:GuideArticle[])=>items.slice(0,8).map(a=><Link key={a.id} href={prefix+a.href} className="map-article-result"><span className="map-article-meta"><i>{a.type}</i><em>{categoryLabel(a.category,locale)}</em></span><strong>{a.title}</strong><span className="map-article-foot"><small>{a.area||a.prefecture}</small><b aria-hidden="true">↗</b></span></Link>);
 return <section className="regional-map-section">
  <div className="regional-map-heading"><div><span className="section-label">THE ISLAND / 95 MUNICIPALITIES</span><h2>{text("Map your Shikoku.","Explore the map.","지도로 시코쿠 둘러보기")}</h2><p>{text("地図の市町村を選ぶと、その地域の記事を検索できます。県全体から探すこともできます。","Select a municipality to find local stories, or search across a whole prefecture.","시정촌을 선택해 지역 기사를 찾거나 현 전체에서 검색할 수 있습니다.")}</p></div><span className="regional-map-count">04 PREFECTURES / 95 MUNICIPALITIES</span></div>
  <div className="regional-map-layout">
   <div className="regional-map-canvas">
    <div className="regional-map-legend">{prefectureProfiles.map(p=><button key={p.slug} className={active===p.slug?"active":""} onClick={()=>choosePrefecture(p.slug)}><i className={"legend-dot "+p.slug}/>{regionLabel(p.name)}</button>)}</div>
    <svg className="shikoku-map-svg" viewBox={mapViewBox} role="img" aria-label="四国4県95市町村の行政区域地図">
     {municipalBoundaries.map(m=><path key={m.code} d={m.path} className={"map-municipality "+m.prefectureSlug+(active!=="all"&&active!==m.prefectureSlug?" map-muted":"")+(activeMunicipalityCode===m.code?" map-selected":"")} role="button" tabIndex={0} aria-pressed={activeMunicipalityCode===m.code} aria-label={m.prefecture+" "+m.name+" の記事を検索"} onMouseEnter={()=>setHovered(m.name)} onMouseLeave={()=>setHovered("")} onFocus={()=>setHovered(m.name)} onBlur={()=>setHovered("")} onClick={()=>chooseMunicipality(m)} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();chooseMunicipality(m)}}}><title>{m.prefecture} {m.name} — 記事を探す</title></path>)}
    </svg>
    <div className="regional-map-caption"><span>{hovered? "SELECTED / "+hovered:activeMunicipality?activeMunicipality.name:activeProfile?activeProfile.englishName:"SHIKOKU, JAPAN"}</span><span>BOUNDARY DATA: 2021</span></div>
   </div>
   <aside className="regional-map-aside map-search-aside">
    <div className="regional-map-filter"><button className={active==="all"?"active":""} onClick={()=>choosePrefecture("all")}>{text("四県すべて","ALL PREFECTURES","전체 현")}</button>{prefectureProfiles.map(p=><button key={p.slug} className={active===p.slug?"active":""} onClick={()=>choosePrefecture(p.slug)}>{regionLabel(p.name)} <span>↗</span></button>)}</div>
    {activeMunicipality&&<div className="map-selected-place"><div><span>{text("選択中の市町村","SELECTED MUNICIPALITY","선택한 시정촌")}</span><strong>{activeMunicipality.name}</strong></div><Link href={prefix+"/regions/"+activeMunicipality.prefectureSlug+"/"+activeMunicipality.code}>{text("地域ページ","AREA GUIDE","지역 가이드")} ↗</Link></div>}
    <div className="map-search-controls"><label htmlFor="map-article-query">{text("記事・スポットを検索","SEARCH ARTICLES & PLACES","기사 및 장소 검색")}</label><input id="map-article-query" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={text("料理名・温泉名・市町村名など","Dish, onsen, place or municipality","음식·온천·장소·시정촌명")}/><div className="map-category-chips"><button className={category==="all"?"active":""} onClick={()=>setCategory("all")}>{text("すべて","ALL","전체")}</button>{categoryDefinitions.map(c=><button key={c.slug} className={category===c.slug?"active":""} onClick={()=>setCategory(c.slug)}>{categoryLabel(c.slug,locale)}</button>)}</div></div>
    <div className="regional-map-municipalities map-municipality-picker"><div className="map-list-heading"><span className="section-label">{activeProfile?regionLabel(activeProfile.name):text("市町村から選ぶ","CHOOSE A MUNICIPALITY","시정촌 선택")}</span><small>{shown.length} / {active==="all"?95:municipalBoundaries.filter(m=>m.prefectureSlug===active).length}</small></div><div>{shown.map(m=><button key={m.code} className={activeMunicipalityCode===m.code?"active":""} onClick={()=>chooseMunicipality(m)} aria-pressed={activeMunicipalityCode===m.code}>{m.name}<span>＋</span></button>)}</div></div>
    <div className="map-article-results">
     <div className="map-list-heading"><span className="section-label">{text("記事検索結果","ARTICLE RESULTS","기사 검색 결과")}</span><small>{searchedArticles.length} {text("件","RESULTS","건")}</small></div>
     {activeMunicipality&&localArticles.length>0&&<><p className="map-result-group-title">{text(activeMunicipality.name+"に関連する記事","LOCAL TO "+activeMunicipality.name," "+activeMunicipality.name+" 관련 기사")}</p>{articleCards(localArticles)}</>}
     {activeMunicipality&&localArticles.length===0&&<p className="map-search-note">{text("この市町村に直接紐づく記事はまだありません。県内の関連記事を表示しています。","No guide is tagged directly to this municipality yet. Showing other guides from the prefecture.","이 시정촌에 직접 연결된 기사는 아직 없습니다. 같은 현의 다른 가이드를 표시합니다.")}</p>}
     {activeMunicipality&&localArticles.length>0&&widerArticles.length>0&&<p className="map-result-group-title">{text("同じ県の関連記事","MORE IN THIS PREFECTURE","같은 현의 다른 기사")}</p>}
     {articleCards(widerArticles)}
     {searchedArticles.length===0&&<p className="map-search-note">{text("該当する記事がありません。検索語やカテゴリーを変えてください。","No matching guides. Try another keyword or category.","일치하는 기사가 없습니다. 검색어나 카테고리를 바꿔보세요.")}</p>}
     {searchedArticles.length>8&&<Link href={prefix+"/categories"} className="map-all-results">{text("カテゴリー一覧ですべて見る","VIEW ALL IN CATEGORIES","전체 카테고리에서 보기")} ↗</Link>}
    </div>
   </aside>
  </div>
  <p className="map-source-note">行政区域の境界形状：国土交通省「国土数値情報（行政区域データ）」2021年版を基にした簡素化GeoJSON（SmartNews Media Research Institute）。現行の市町村名・構成は2026年資料に基づき確認。境界線は参考表示です。</p>
 </section>;
}
