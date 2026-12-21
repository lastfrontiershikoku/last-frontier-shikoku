import Link from "next/link";
import {getCategoryArticles,categoryDefinitions} from "../data/categories";
import type {GuideArticle} from "../data/categories";
import type {Locale} from "../data/messages";
import {getPrefecture} from "../data/regions";
import {themes} from "../data/themes";
import {ThemeIllustration} from "./EditorialIllustrations";

type Props={prefectureSlug:string;locale?:"ja"|Locale};
const categoryLabel=(slug:GuideArticle["category"],locale?:"ja"|Locale)=>{
 const item=categoryDefinitions.find(c=>c.slug===slug);
 return item?(locale==="en"?item.en:locale==="ko"?item.ko:item.ja):slug;
};
export default function RegionalEditorial({prefectureSlug,locale}:Props){
 const prefecture=getPrefecture(prefectureSlug);
 if(!prefecture)return null;
 const shortName=prefecture.name.replace("県","");
 const regionalThemes=themes
  .filter(item=>item.prefecture==="四国4県"||item.prefecture.includes(shortName))
  .sort((a,b)=>{
   const aLocal=a.prefecture.includes(shortName)?0:1;
   const bLocal=b.prefecture.includes(shortName)?0:1;
   return aLocal-bLocal;
  });
 const regionalArticles=getCategoryArticles()
  .filter(article=>article.source!=="theme"&&(article.prefecture.includes(shortName)||(article.area||"").includes(shortName)))
  .sort((a,b)=>a.title.localeCompare(b.title,"ja"));
 const prefix=locale&&locale!=="ja"?"/"+locale:"";
 const copy=(ja:string,en:string,ko:string)=>locale==="en"?en:locale==="ko"?ko:ja;
 const themeCopy=(item:typeof themes[number])=>{
  if(locale==="en")return item.translations.en;
  if(locale==="ko")return item.translations.ko;
  return {title:item.title,excerpt:item.excerpt};
 };
 return <section className="regional-editorial">
  <div className="regional-editorial-intro">
   <div><span className="section-label">FIELD NOTES / {prefecture.englishName}</span><h2>{copy("この地域を深く知る特集","Regional field notes.","지역별 특집 가이드")}</h2><p>{copy("県の食文化や温泉、土地の魅力をテーマ別に掘り下げた特集記事。","Curated features exploring the food, hot springs and local character of this prefecture.","이 지역의 음식 문화와 온천, 매력을 주제별로 깊이 있게 소개합니다.")}</p></div>
   <Link href={prefix+"/themes"} className="regional-editorial-all">{copy("すべての特集を見る","ALL FEATURES","전체 특집 보기")} ↗</Link>
  </div>
  {regionalThemes.length>0?<div className="regional-feature-grid">{regionalThemes.map(item=>{
   const text=themeCopy(item);
   return <Link href={prefix+"/themes/"+item.slug} key={item.slug} className="regional-feature-banner">
    <ThemeIllustration slug={item.slug} category={item.category} className="regional-feature-art"/>
    <div className="regional-feature-copy"><span>{item.category} / {item.subtitle}</span><h3>{text.title}</h3><p>{text.excerpt}</p><b>{copy("特集記事を読む","READ THE FEATURE","특집 읽기")} ↗</b></div>
   </Link>;
  })}</div>:<p className="regional-article-empty">{copy("この地域に関連する特集記事は準備中です。","Regional features are being prepared.","지역 특집을 준비하고 있습니다.")}</p>}
  <div className="regional-article-directory">
   <div className="regional-article-heading"><div><span className="section-label">THE REGIONAL DIRECTORY / {prefecture.englishName}</span><h2>{copy("この県の記事一覧","Explore articles from this prefecture.","이 지역의 기사 목록")}</h2><p>{copy("レストラン、カフェ、温泉、観光スポットを地域ごとにまとめました。","Restaurants, cafes, hot springs and places collected for this prefecture.","레스토랑과 카페, 온천, 관광 명소를 지역별로 모았습니다.")}</p></div><span className="regional-article-count">{regionalArticles.length.toString().padStart(2,"0")} ARTICLES</span></div>
   {regionalArticles.length>0?<div className="regional-article-list">{regionalArticles.map(article=><Link href={prefix+article.href} key={article.id} className="regional-article-row">
    <span className="regional-article-row-type">{article.type} <i>·</i> {categoryLabel(article.category,locale)}</span>
    <strong>{article.title}</strong>
    <span className="regional-article-row-description">{article.excerpt}</span>
    <span className="regional-article-row-location">{article.area||article.prefecture}<b>↗</b></span>
   </Link>)}</div>:<p className="regional-article-empty">{copy("この県の記事は現在準備中です。","Articles for this prefecture are being prepared.","이 지역의 기사를 준비하고 있습니다.")}</p>}
  </div>
 </section>;
}
