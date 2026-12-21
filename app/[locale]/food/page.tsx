import type {Metadata} from "next";
import {notFound} from "next/navigation";
import InternationalDirectory from "../../../components/InternationalDirectory";
import {restaurants} from "../../../data/restaurants";
import {isLocale,getMessages} from "../../../data/messages";
import type {Locale} from "../../../data/messages";
export function generateMetadata({params}:{params:{locale:string}}):Metadata{
 if(!isLocale(params.locale))return {};
 const t=getMessages(params.locale as Locale);
 return {title:params.locale==="en"?"Restaurants & Cafes in Shikoku | THE LAST FRONTIER SHIKOKU":"시코쿠 맛집·카페 가이드 | THE LAST FRONTIER SHIKOKU",description:t.food.lead,alternates:{languages:{ja:"/food",en:"/en/food",ko:"/ko/food"}}};
}
export default function InternationalFoodPage({params}:{params:{locale:string}}){
 if(!isLocale(params.locale))notFound();
 const locale=params.locale as Locale;const t=getMessages(locale);
 const cafes=restaurants.filter(r=>r.venueType==="cafe").length;
 const total=restaurants.length;
 return <main className="listing-page intl-listing-page"><div className="section-wrap"><span className="section-label">{t.food.kicker}</span><h1 className="page-title">{t.food.title}</h1><p className="page-lead">{t.food.lead}</p><div className="intl-count-band"><div><strong>{total.toString().padStart(2,"0")}</strong><span>{locale==="en"?"PLACES":"곳"}</span></div><div><strong>{(total-cafes).toString().padStart(2,"0")}</strong><span>{t.food.restaurants.toUpperCase()}</span></div><div><strong>{cafes.toString().padStart(2,"0")}</strong><span>{t.food.cafes.toUpperCase()}</span></div><p>{locale==="en"?"Four prefectures · local restaurants and cafes":"시코쿠 4개 현 · 향토 레스토랑과 카페"}</p></div><InternationalDirectory kind="food" locale={locale}/><p className="intl-footer-note">{t.common.sourceNote}</p></div></main>;
}
