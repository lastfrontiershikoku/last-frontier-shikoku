"use client";
import { usePathname } from "next/navigation";
import { photoAssets, type PhotoAssetKey } from "../data/photoAssets";

type Copy={kicker:string;sourceLabel:string;imageNote:string};
const prefecturePhoto:Record<string,PhotoAssetKey>={tokushima:"tokushima",kagawa:"kagawa",ehime:"ehime",kochi:"kochi"};
function resolvePhoto(path:string):{key:PhotoAssetKey;copy:Copy}{
 const parts=path.split("/").filter(Boolean);
 const locale=parts[0]==="en"||parts[0]==="ko"?parts.shift():"ja";
 const route=parts[0]||"",slug=parts[1]||"";
 const t=(j:string,e:string,k:string)=>locale==="en"?e:locale==="ko"?k:j;
 const copyFor=(key:PhotoAssetKey,kicker:string)=>({key,copy:{kicker,sourceLabel:t("写真提供・出典","PHOTO SOURCE","사진 출처"),imageNote:photoAssets[key].note||photoAssets[key].credit}});
 if(route==="shikoku-88")return copyFor("shikokuKarst",t("四国八十八ヶ所を巡る","THE SHIKOKU PILGRIMAGE","시코쿠 순례길"));
 if(route==="setouchi-triennale")return copyFor("setouchi",t("瀬戸内国際芸術祭","SETOUCHI TRIENNALE","세토우치 국제예술제"));
 if(route==="islands")return copyFor("setouchi",t("四国の島々を訪ねる","ISLANDS OF SHIKOKU","시코쿠의 섬들"));
 if(route==="regions"){
  if(!slug)return copyFor("setouchi",t("四国四県をめぐる","FOUR PREFECTURES, ONE ISLAND","시코쿠 네 개 현"));
  return copyFor(prefecturePhoto[slug]||"setouchi",t("地域の風景","REGIONAL LANDSCAPES","지역 풍경"));
 }
 if(route==="food"){
  if(!slug)return copyFor("udon",t("四国の食をめぐる","THE FLAVOURS OF SHIKOKU","시코쿠의 맛"));
  return copyFor("setouchi",t("瀬戸内から食卓へ","FROM THE SETO SEA TO THE TABLE","세토 내해에서 식탁까지"));
 }
 if(route==="onsen")return copyFor("onsen",t("湯のある風景","THE ONSEN EXPERIENCE","온천의 풍경"));
 if(route==="themes"){
  const key:PhotoAssetKey=slug.includes("udon")?"udon":slug.includes("bonito")||slug.includes("taimeshi")?"seafood":slug.includes("cafe")?"cafe":slug.includes("onsen")?"onsen":"setouchi";
  return copyFor(key,t("テーマで知る四国","SHIKOKU, BY THEME","테마로 만나는 시코쿠"));
 }
 if(route==="categories"){
  const key:PhotoAssetKey=slug==="food"?"udon":slug==="onsen"?"onsen":slug==="nature"?"shikokuKarst":slug==="island"?"setouchi":slug==="culture"?"kagawa":slug==="activity"?"ehime":"setouchi";
  return copyFor(key,t("四国の魅力を写真でめぐる","DISCOVER SHIKOKU","사진으로 만나는 시코쿠"));
 }
 if(route==="places"){
  const key:PhotoAssetKey=slug==="sanuki-udon"?"udon":slug==="dogo-onsen"?"dogo":slug==="katsuo-kochi"?"seafood":slug==="shodoshima-cafe"?"cafe":slug==="iya-valley"||slug==="shimanto-river"?"shikokuKarst":slug==="shimanami-kaido"?"ehime":slug==="naruto-whirlpools"?"tokushima":"setouchi";
  return copyFor(key,t("旅先の風景","PLACES WORTH THE JOURNEY","여행지의 풍경"));
 }
 if(route==="photo-credits")return copyFor("shikokuKarst",t("写真の出典と利用について","PHOTOGRAPHY & CREDITS","사진 출처와 이용 안내"));
 if(route==="about"||route==="contact"||route==="privacy-policy"||route==="plan")return copyFor("setouchi",t("瀬戸内の青に誘われて","INSPIRED BY THE SETO INLAND SEA","세토 내해의 푸른 바다에서"));
 return copyFor("setMeal",t("瀬戸内から四国の旅へ","A JOURNEY THROUGH SHIKOKU","세토 내해에서 시작하는 시코쿠 여행"));
}
function localizedPhotoNote(key:PhotoAssetKey,locale:string,fallback:string){
 if(locale==="ja")return fallback;
 const notes:Partial<Record<PhotoAssetKey,{en:string;ko:string}>>={
  udon:{en:"Illustrative food photo only; not a specific restaurant or menu.",ko:"음식 예시 사진입니다. 특정 음식점이나 메뉴 사진이 아닙니다."},
  onsen:{en:"This photograph shows Hirayu Onsen in Gifu, not a Shikoku facility.",ko:"기후현 히라유 온천 사진이며 시코쿠의 특정 온천 시설 사진이 아닙니다."},
  cafe:{en:"Illustrative cafe photo; not a specific Shikoku venue.",ko:"카페 분위기를 위한 예시 사진이며 시코쿠의 특정 매장 사진이 아닙니다."},
  seafood:{en:"Illustrative seafood photo; not a specific local restaurant or regional dish.",ko:"해산물 예시 사진이며 특정 음식점이나 향토 요리 사진이 아닙니다."},
  curry:{en:"Illustrative curry photo; not a specific restaurant or menu.",ko:"카레 예시 사진이며 특정 음식점이나 메뉴 사진이 아닙니다."},
  setMeal:{en:"Illustrative Japanese set-meal photo; not a specific venue or menu.",ko:"일본 가정식 예시 사진이며 특정 매장이나 메뉴 사진이 아닙니다."},
  shikokuKarst:{en:"CC0 1.0 Universal — public domain dedication.",ko:"CC0 1.0 유니버설 — 퍼블릭 도메인 제공."}
 };
 return notes[key]?.[locale==="ko"?"ko":"en"]||fallback;
}
export default function SitePhotoMasthead(){
 const pathname=usePathname()||"/";
 const cleanPath=pathname.replace(/\/$/,"")||"/";
 const routeParts=cleanPath.split("/").filter(Boolean);
 const activeRoute=routeParts[0]==="en"||routeParts[0]==="ko"?routeParts[1]:routeParts[0];
 if(cleanPath==="/"||cleanPath==="/en"||cleanPath==="/ko"||cleanPath==="/onsen"||["shikoku-88","setouchi-triennale","islands"].includes(activeRoute||""))return null;
 const {key,copy}=resolvePhoto(cleanPath),asset=photoAssets[key];
 const first=cleanPath.split("/")[1];
 const locale=first==="en"||first==="ko"?first:"ja";
 const note=localizedPhotoNote(key,locale,copy.imageNote);
 return <section className="site-photo-masthead" style={{backgroundImage:"linear-gradient(90deg,rgba(8,39,59,.78),rgba(8,39,59,.18) 72%),url('"+asset.src+"')"}} role="region" aria-label={asset.alt}>
  <div className="site-photo-masthead-inner"><span>{copy.kicker}</span><strong>{asset.title}</strong><small>{note}</small></div>
  <a href={asset.source} target="_blank" rel="noreferrer" className="site-photo-masthead-credit">{copy.sourceLabel} ↗</a>
 </section>;
}
