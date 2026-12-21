import { places } from "./places";
import { restaurants } from "./restaurants";
import { onsens } from "./onsen";
import { themes } from "./themes";

export type CategorySlug = "nature" | "food" | "onsen" | "culture" | "island" | "activity";
export type GuideArticle = {
  id:string; title:string; href:string; category:CategorySlug; prefecture:string;
  area?:string; type:string; excerpt:string; source:"place"|"restaurant"|"onsen"|"theme";
};
export const categoryDefinitions = [
 {slug:"nature" as const,ja:"絶景・自然",en:"NATURE & SCENERY",ko:"자연·절경",description:"海岸、山、渓谷、川。四国の風景を目的に訪ねたい場所。",enDescription:"Coastlines, mountains, gorges and rivers across Shikoku.",koDescription:"해안과 산, 협곡과 강 등 시코쿠의 자연 풍경을 만나는 장소."},
 {slug:"food" as const,ja:"食・グルメ",en:"FOOD & DRINK",ko:"음식·미식",description:"郷土料理、レストラン、カフェ、食文化をめぐるガイド。",enDescription:"Regional dishes, restaurants, cafes and food culture.",koDescription:"향토 요리와 레스토랑, 카페, 음식 문화를 소개합니다."},
 {slug:"onsen" as const,ja:"温泉",en:"ONSEN",ko:"온천",description:"歴史ある温泉街から山あいの秘湯、海辺の湯まで。",enDescription:"Historic bathhouse towns, remote mountain springs and coastal baths.",koDescription:"역사 깊은 온천 마을과 산속 비탕, 바닷가 온천."},
 {slug:"culture" as const,ja:"文化・歴史",en:"CULTURE & HISTORY",ko:"문화·역사",description:"城下町、伝統、建築、土地に根付く文化を訪ねる。",enDescription:"Historic towns, traditions, architecture and local heritage.",koDescription:"성곽 마을과 전통, 건축, 지역의 문화유산."},
 {slug:"island" as const,ja:"島旅",en:"ISLANDS",ko:"섬 여행",description:"瀬戸内の島々と、海を渡って出会う景色や文化。",enDescription:"Setouchi islands, sea routes, art and island life.",koDescription:"세토 내해의 섬과 바닷길, 예술과 섬마을의 일상."},
 {slug:"activity" as const,ja:"アクティビティ",en:"ACTIVITIES",ko:"액티비티",description:"サイクリング、川遊び、クルーズなど体験を楽しむ。",enDescription:"Cycling, river activities, cruises and outdoor experiences.",koDescription:"자전거 여행과 강 체험, 크루즈 등 야외 활동."}
];
export function getCategoryArticles(category?:CategorySlug):GuideArticle[]{
 const result:GuideArticle[]=[];
 for(const p of places){
  let c:CategorySlug = p.category==="絶景・自然"?"nature":p.category==="グルメ"||p.category==="カフェ"?"food":p.category==="温泉"?"onsen":p.category==="アクティビティ"?"activity":p.tags.some(t=>/島|アート|歴史|文化/.test(t))?"culture":"culture";
  if(p.tags.some(t=>/小豆島|直島|島旅|島めぐり|しまなみ/.test(t))) c="island";
  result.push({id:"place-"+p.slug,title:p.name,href:"/places/"+p.slug,category:c,prefecture:p.area,area:p.area,type:"SPOT",excerpt:p.description,source:"place"});
 }
 for(const r of restaurants){
  result.push({id:"food-"+r.slug,title:r.name,href:"/food/"+r.slug,category:"food",prefecture:r.prefecture,area:r.area,type:r.venueType==="cafe"?"CAFE":"RESTAURANT",excerpt:r.description,source:"restaurant"});
 }
 for(const o of onsens){
  result.push({id:"onsen-"+o.slug,title:o.name,href:"/onsen/"+o.slug,category:"onsen",prefecture:o.prefecture,area:o.area,type:"ONSEN",excerpt:o.description,source:"onsen"});
 }
 for(const t of themes){
  result.push({id:"theme-"+t.slug,title:t.title,href:"/themes/"+t.slug,category:t.category==="FOOD"?"food":"onsen",prefecture:t.prefecture,type:"FIELD NOTE",excerpt:t.excerpt,source:"theme"});
 }
 const filtered=category?result.filter(a=>a.category===category):result;
 return filtered.sort((a,b)=>a.title.localeCompare(b.title,"ja"));
}
export function getCategory(slug:string){return categoryDefinitions.find(item=>item.slug===slug);}
