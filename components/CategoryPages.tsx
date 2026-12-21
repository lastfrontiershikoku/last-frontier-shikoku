"use client";
import Link from "next/link";
import {useMemo,useState} from "react";
import type {GuideArticle,CategorySlug} from "../data/categories";
import {categoryDefinitions} from "../data/categories";
import type {Locale} from "../data/messages";

type Props={articles:GuideArticle[];locale?:Locale;activeCategory?:CategorySlug};
const prefOptions=[["徳島","tokushima"],["香川","kagawa"],["愛媛","ehime"],["高知","kochi"]] as const;
const prefix=(locale?:Locale)=>locale?"/"+locale:"";
function categoryTitle(c:typeof categoryDefinitions[number],locale?:Locale){return locale==="en"?c.en:locale==="ko"?c.ko:c.ja}
function categoryDescription(c:typeof categoryDefinitions[number],locale?:Locale){return locale==="en"?c.enDescription:locale==="ko"?c.koDescription:c.description}
function localizedPrefecture(value:string,locale?:Locale){const name=prefOptions.find(x=>value.includes(x[0]))?.[0];if(!name)return value;return locale==="en"?({ "徳島":"TOKUSHIMA","香川":"KAGAWA","愛媛":"EHIME","高知":"KOCHI"} as Record<string,string>)[name]:locale==="ko"?({ "徳島":"도쿠시마","香川":"가가와","愛媛":"에히메","高知":"고치"} as Record<string,string>)[name]:name}
function ArticleGrid({articles,locale}:{articles:GuideArticle[];locale?:Locale}){
 const pre=prefix(locale);
 return <div className="category-article-grid">{articles.map(a=><Link href={pre+a.href} key={a.id} className="category-article-card"><div className={"category-article-art "+a.category}><span>{a.type}</span><b>↗</b></div><div className="category-article-copy"><span>{a.prefecture} {a.area&&a.area!==a.prefecture?"/ "+a.area:""}</span><h3>{a.title}</h3><p>{locale==="en"?"Open the guide for visitor information, local context and related details.":locale==="ko"?"방문 정보와 지역의 특징을 가이드에서 확인하세요.":a.excerpt}</p><strong>{locale==="en"?"READ THE GUIDE":locale==="ko"?"가이드 보기":"記事を読む"} ↗</strong></div></Link>)}</div>;
}
export function CategoryIndex({articles,locale}:{articles:GuideArticle[];locale?:Locale}){
 return <main className="listing-page category-index-page"><div className="section-wrap"><span className="section-label">JOURNAL / BROWSE BY CATEGORY</span><h1 className="page-title">{locale==="en"?"Stories by category.":locale==="ko"?"카테고리별 이야기.":"興味から、四国を探す。"}</h1><p className="page-lead">{locale==="en"?"Explore the island through nature, regional food, hot springs, history, islands and outdoor experiences.":locale==="ko"?"자연과 향토 음식, 온천, 역사, 섬 여행과 액티비티를 통해 시코쿠를 만나보세요.":"自然、食、温泉、文化、島旅、アクティビティ。テーマに合わせて四国の記事を絞り込めるカテゴリーディレクトリです。"}</p><div className="category-index-grid">{categoryDefinitions.map(c=>{const count=articles.filter(a=>a.category===c.slug).length;return <Link href={prefix(locale)+"/categories/"+c.slug} key={c.slug} className={"category-index-card "+c.slug}><span>{c.en}</span><h2>{categoryTitle(c,locale)}</h2><p>{categoryDescription(c,locale)}</p><strong>{count} {locale==="en"?"GUIDES":locale==="ko"?"개의 가이드":"記事"} ↗</strong></Link>})}</div><CategoryExplorer articles={articles} locale={locale}/></div></main>;
}
export function CategoryDetail({articles,slug,locale}:{articles:GuideArticle[];slug:string;locale?:Locale}){
 const category=categoryDefinitions.find(c=>c.slug===slug);if(!category)return <main className="listing-page"><div className="section-wrap"><h1 className="page-title">Category not found</h1></div></main>;
 const filtered=articles.filter(a=>a.category===category.slug);
 return <main className="listing-page category-detail-page"><div className="section-wrap"><Link href={prefix(locale)+"/categories"} className="back-link">← {locale==="en"?"ALL CATEGORIES":locale==="ko"?"전체 카테고리":"カテゴリー一覧"}</Link><div className={"category-detail-banner "+category.slug}><span>{category.en}</span><h1>{categoryTitle(category,locale)}</h1><p>{categoryDescription(category,locale)}</p><strong>{filtered.length.toString().padStart(2,"0")} {locale==="en"?"GUIDES":locale==="ko"?"개의 가이드":"ARTICLES"}</strong></div><CategoryExplorer articles={filtered} locale={locale} activeCategory={category.slug}/></div></main>;
}
function CategoryExplorer({articles,locale,activeCategory}:Props){
 const [pref,setPref]=useState("all");const [query,setQuery]=useState("");
 const filtered=useMemo(()=>articles.filter(a=>(pref==="all"||a.prefecture.includes(pref))&&(a.title+" "+a.excerpt+" "+a.area+" "+a.type).toLowerCase().includes(query.toLowerCase())),[articles,pref,query]);
 return <section className="category-explorer"><div className="category-explorer-heading"><div><span className="section-label">THE FIELD GUIDE / FILTER</span><h2>{locale==="en"?"Find your next story.":locale==="ko"?"다음 여행 이야기를 찾아보세요.":"記事を絞り込む。"}</h2></div><span>{filtered.length} / {articles.length} ARTICLES</span></div>
  <div className="category-filter-bar"><div className="category-filter-links">{categoryDefinitions.map(c=><Link href={prefix(locale)+"/categories/"+c.slug} key={c.slug} className={activeCategory===c.slug?"active":""}>{categoryTitle(c,locale)}</Link>)}</div><div className="category-search-controls"><select aria-label="都道府県で絞り込む" value={pref} onChange={e=>setPref(e.target.value)}><option value="all">{locale==="en"?"All prefectures":locale==="ko"?"모든 현":"すべての県"}</option>{prefOptions.map(([name])=><option value={name} key={name}>{localizedPrefecture(name,locale)}</option>)}</select><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={locale==="en"?"Search guides and places":locale==="ko"?"가이드 및 장소 검색":"記事・地域・キーワードで検索"} aria-label="記事検索"/></div></div>
  {filtered.length?<ArticleGrid articles={filtered} locale={locale}/>:<p className="empty">{locale==="en"?"No matching articles. Try another prefecture or keyword.":locale==="ko"?"조건에 맞는 기사가 없습니다. 검색 조건을 바꿔보세요.":"該当する記事がありません。県や検索語を変えてください。"}</p>}
 </section>;
}
