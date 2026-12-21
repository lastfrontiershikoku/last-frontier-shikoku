import Link from "next/link";
import {themes} from "../data/themes";

const foodAssets={
 udon:"/images/illustrations/food-udon.svg",
 seafood:"/images/illustrations/food-seafood.svg",
 cafe:"/images/illustrations/food-cafe.svg",
 regional:"/images/illustrations/food-regional.svg"
} as const;
const onsenAssets={
 mountain:"/images/illustrations/onsen-mountain.svg",
 town:"/images/illustrations/onsen-town.svg",
 coast:"/images/illustrations/onsen-coast.svg"
} as const;

function foodKind(subject:string){
 const text=subject.toLowerCase();
 if(/うどん|麺|udon|noodle/.test(text))return "udon";
 if(/カツオ|かつお|鰹|海鮮|魚|刺身|seafood|bonito|tai meshi|鯛|海老|エビ/.test(text))return /鯛|tai meshi/.test(text)?"regional":"seafood";
 if(/カフェ|珈琲|コーヒー|喫茶|スイーツ|パフェ|cafe|coffee|tea|cake/.test(text))return "cafe";
 return "regional";
}
function onsenKind(subject:string){
 const text=subject.toLowerCase();
 if(/海|太平洋|海辺|海岸|リゾート|seaside|coast|pacific/.test(text))return "coast";
 if(/歴史|温泉街|門前|道後|街|historic|town|dogo/.test(text))return "town";
 return "mountain";
}
export function FoodIllustration({subject="",className=""}:{subject?:string;className?:string}){
 const kind=foodKind(subject);
 return <div className={"editorial-art editorial-food-art "+className} data-art={kind}>
  <img src={foodAssets[kind]} alt="" loading="lazy"/>
  <span className="editorial-art-caption">ORIGINAL FOOD ILLUSTRATION</span>
  <span className="editorial-art-mark" aria-hidden="true">LF / FOOD</span>
 </div>;
}
export function OnsenIllustration({subject="",className=""}:{subject?:string;className?:string}){
 const kind=onsenKind(subject);
 return <div className={"editorial-art editorial-onsen-art "+className} data-art={kind}>
  <img src={onsenAssets[kind]} alt="" loading="lazy"/>
  <span className="editorial-art-caption">ORIGINAL ONSEN ILLUSTRATION</span>
  <span className="editorial-art-mark" aria-hidden="true">LF / ONSEN</span>
 </div>;
}
export function TravelIllustration({subject="",className=""}:{subject?:string;className?:string}){
 const isFood=/グルメ|カフェ|food|cafe/i.test(subject);
 const isOnsen=/温泉|onsen/i.test(subject);
 const src=isFood?foodAssets.regional:isOnsen?onsenAssets.mountain:"/images/illustrations/field-river.svg";
 return <div className={"editorial-art editorial-travel-art "+className}>
  <img src={src} alt="" loading="lazy"/>
  <span className="editorial-art-caption">ORIGINAL FIELD ILLUSTRATION</span>
 </div>;
}
export function ThemeIllustration({slug="",category="",className=""}:{slug?:string;category?:string;className?:string}){
 const subject=slug+" "+category;
 const src=/udon|讃岐/.test(subject)?foodAssets.udon
  :/bonito|katsuo|カツオ|土佐/.test(subject)?foodAssets.seafood
  :/cafe|カフェ/.test(subject)?foodAssets.cafe
  :/tai|鯛/.test(subject)?foodAssets.regional
  :/mountain|山|gorge|渓谷/.test(subject)?onsenAssets.mountain
  :/onsen|温泉|coast|海辺/.test(subject)?onsenAssets.coast
  :"/images/illustrations/field-river.svg";
 return <div className={"editorial-art editorial-theme-art "+className}>
  <img src={src} alt="" loading="lazy"/>
  <span className="editorial-art-caption">FIELD NOTE / ORIGINAL ILLUSTRATION</span>
 </div>;
}

export function HomeThemeShowcase(){
 const featured=themes.slice(0,4);
 return <section className="home-theme-showcase section-wrap" id="journal">
  <div className="section-heading">
   <div><div className="section-label">06 — THE FIELD NOTES</div><h2>Stories from <em>Shikoku.</em></h2><p className="home-theme-intro">食と温泉を、ひとつのテーマから深く知る。</p></div>
   <Link href="/themes" className="text-link">VIEW ALL FEATURES <b>↗</b></Link>
  </div>
  <div className="home-theme-grid">{featured.map((item,index)=><Link className={"home-theme-card home-theme-card-"+index} href={"/themes/"+item.slug} key={item.slug}>
   <ThemeIllustration slug={item.slug} category={item.category}/>
   <div className="home-theme-card-copy"><span>{item.category} / {item.prefecture}</span><h3>{item.title}</h3><p>{item.excerpt}</p><b>READ THE FEATURE ↗</b></div>
  </Link>)}</div>
 </section>;
}
