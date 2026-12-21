import Link from "next/link";
import {places as allPlaces} from "../data/places";
import type {Locale} from "../data/messages";
import {getMessages} from "../data/messages";
import type {Place} from "../data/places";
import {TravelIllustration} from "./EditorialIllustrations";
const descriptions:Record<string,{en:string;ko:string;titleEn:string;titleKo:string}>={
 "naruto-whirlpools":{en:"A dramatic tidal phenomenon in the Naruto Strait, best experienced from a viewing boat or designated viewpoints.",ko:"나루토 해협의 조류가 만들어내는 역동적인 소용돌이입니다. 관광선이나 지정 전망 지점에서 관찰할 수 있습니다.",titleEn:"Naruto Whirlpools",titleKo:"나루토 소용돌이"},
 "sanuki-udon":{en:"Visit different udon shops in Kagawa to compare noodle texture, broth and toppings.",ko:"가가와의 여러 우동집을 방문해 면의 탄력과 국물, 토핑의 차이를 비교해 보세요.",titleEn:"Sanuki Udon Trail",titleKo:"사누키 우동 순례"},
 "dogo-onsen":{en:"Explore the historic bathhouse district, public baths and shopping streets in Matsuyama.",ko:"마쓰야마의 역사적인 온천 마을과 공중목욕탕, 상점가를 둘러보세요.",titleEn:"Dogo Onsen",titleKo:"도고 온천"},
 "shimanto-river":{en:"Follow one of Japan's best-known clear rivers through Kochi's forests, bridges and rural communities.",ko:"고치의 숲과 다리, 산골 마을을 지나 흐르는 맑은 시만토강을 따라가 보세요.",titleEn:"Shimanto River",titleKo:"시만토강"},
 "shodoshima-cafe":{en:"A collection of island cafes where sea views and a slower pace are part of the experience.",ko:"바다 전망과 느긋한 섬의 시간을 함께 즐길 수 있는 쇼도시마 카페 여행입니다.",titleEn:"Shodoshima Cafe Trail",titleKo:"쇼도시마 카페 여행"},
 "iya-valley":{en:"A remote mountain valley in Tokushima, known for steep landscapes, vine bridges and secluded hot springs.",ko:"깊은 산과 가파른 계곡, 덩굴다리와 비탕으로 알려진 도쿠시마의 산골 지역입니다.",titleEn:"Iya Valley",titleKo:"이야 계곡"},
 "katsuo-kochi":{en:"Discover Kochi's bonito culture, from straw-seared katsuo tataki to local seafood dining.",ko:"짚불로 겉을 구운 가다랑어 타타키부터 지역 해산물까지 고치의 가다랑어 문화를 만나보세요.",titleEn:"Kochi Bonito Culture",titleKo:"고치 가다랑어 문화"}
};
function copy(place:Place,locale:Locale){
 const item=descriptions[place.slug];
 return locale==="en"?{title:item?.titleEn||place.name,description:item?.en||"Explore this place in Shikoku. Check the official information for current access, opening conditions and visitor guidance."}:{title:item?.titleKo||place.name,description:item?.ko||"시코쿠의 장소를 소개합니다. 방문 전 공식 안내에서 교통과 운영 조건, 이용 정보를 확인하세요."};
}
export function InternationalPlacesIndex({locale}:{locale:Locale}){
 const t=getMessages(locale);
 return <main className="listing-page intl-listing-page"><div className="section-wrap"><span className="section-label">THE FIELD GUIDE — SHIKOKU</span><h1 className="page-title">{locale==="en"?"Discover Shikoku.":"시코쿠 발견하기."}</h1><p className="page-lead">{locale==="en"?"A field guide to nature, culture, local food and hot springs across the island.":"시코쿠의 자연과 문화, 향토 음식, 온천을 모은 필드 가이드입니다."}</p><div className="intl-card-grid">{allPlaces.map(place=>{const c=copy(place,locale);return <Link className="intl-place-card" href={"/"+locale+"/places/"+place.slug} key={place.slug}><div className="intl-card-image"><TravelIllustration subject={place.category+" "+place.name} className="intl-card-art"/><span>{place.area}</span><b>{place.enCategory.toUpperCase()}</b></div><div className="intl-card-copy"><h2>{c.title}</h2><p>{c.description}</p><strong className="intl-card-link">DISCOVER ↗</strong></div></Link>})}</div><p className="intl-footer-note">{t.common.sourceNote}</p></div></main>;
}
export function InternationalPlaceDetail({place,locale}:{place:Place;locale:Locale}){
 const c=copy(place,locale);
 return <main className="intl-detail-page"><section className="intl-detail-hero"><TravelIllustration subject={place.category+" "+place.name} className="editorial-hero-art"/><div className="section-wrap"><span>{place.area} / THE FIELD GUIDE</span><h1>{c.title}</h1><p>{c.description}</p></div></section><div className="section-wrap intl-detail-body"><div className="intl-detail-intro"><div><span className="section-label">01 — FIELD NOTE</span><h2>{place.name}</h2><p>{c.description}</p><p>{place.description}</p></div><aside><span>{place.enCategory.toUpperCase()}</span><strong>{place.category}</strong><small>{place.duration}</small></aside></div><div className="intl-detail-section"><div className="section-label">02 — VISITOR INFORMATION</div><div className="intl-info-grid"><div><span>AREA</span><strong>{place.area}</strong></div><div><span>PRICE GUIDE</span><strong>{place.price}</strong></div><div><span>RECOMMENDED TIME</span><strong>{place.duration}</strong></div></div><p className="intl-source-note">{place.imageNote||"Check current conditions with the official information source before visiting."}</p>{place.imageSourceUrl&&<p><a href={place.imageSourceUrl} target="_blank" rel="noreferrer">OFFICIAL INFORMATION / PHOTO SOURCE ↗</a></p>}</div><Link className="outline-link intl-back" href={"/"+locale+"/places"}>BACK TO FIELD GUIDE ↗</Link></div></main>;
}
