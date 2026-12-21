import type { Restaurant } from "../data/restaurants";
import type { Locale } from "../data/messages";
import { localizedMenuCategory } from "../data/international";
const copy={
 ja:{title:"MENU LANDSCAPE",subtitle:"メニュー構成をひと目で",items:"掲載メニュー",signature:"看板・注目料理",categories:"カテゴリー構成",note:"表示は登録メニューのカテゴリー数を集計したものです。人気順位や味の評価を示すものではありません。"},
 en:{title:"MENU LANDSCAPE",subtitle:"A visual guide to the menu",items:"Listed items",signature:"Signature and notable dishes",categories:"Menu categories",note:"Bars show the number of listed menu items in each category. They are not popularity rankings or taste scores."},
 ko:{title:"메뉴 구성",subtitle:"메뉴를 한눈에",items:"등록 메뉴",signature:"대표·주요 요리",categories:"메뉴 카테고리",note:"막대는 각 카테고리에 등록된 메뉴 수를 나타냅니다. 인기 순위나 맛 평가가 아닙니다."}
} as const;
export default function FoodVisualProfile({restaurant,locale="ja"}:{restaurant:Restaurant;locale?:Locale|"ja"}){
 const c=copy[locale];
 const groups=restaurant.menu.reduce<Record<string,number>>((acc,item)=>{acc[item.category]=(acc[item.category]||0)+1;return acc;},{});
 const sorted=Object.entries(groups).sort((a,b)=>b[1]-a[1]).slice(0,5);
 const total=Math.max(1,restaurant.menu.length);
 return <section className="food-visual-profile">
  <div className="food-visual-heading"><div><span className="section-label">{c.title}</span><h3>{c.subtitle}</h3></div><strong><b>{restaurant.menu.length.toString().padStart(2,"0")}</b><small>{c.items}</small></strong></div>
  <div className="food-visual-grid">
   <div className="food-menu-bars"><span className="food-visual-label">{c.categories}</span>
    {sorted.length?sorted.map(([name,count])=><div className="food-menu-bar" key={name}><div><span>{locale==="ja"?name:localizedMenuCategory(name,locale)}</span><b>{count}</b></div><span className="food-menu-track"><i style={{width:(count/total*100)+"%"}}/></span></div>):<p className="food-visual-empty">—</p>}
   </div>
   <div className="food-signature-visual"><span className="food-visual-label">{c.signature}</span><div className="food-signature-chips">{restaurant.signatureDishes.map((dish,index)=><span key={dish}><b>0{index+1}</b>{dish}</span>)}</div></div>
  </div>
  <p className="food-visual-note">{c.note}</p>
 </section>;
}
