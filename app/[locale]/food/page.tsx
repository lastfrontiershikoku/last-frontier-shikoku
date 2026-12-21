import type {Metadata} from "next";
import {notFound} from "next/navigation";
import InternationalDirectory from "../../../components/InternationalDirectory";
import {restaurants} from "../../../data/restaurants";
import {isLocale,getMessages} from "../../../data/messages";
import type {Locale} from "../../../data/messages";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
 const {locale}=await params;
 if(!isLocale(locale))return {};
 const t=getMessages(locale as Locale);
 return {title:locale==="en"?"Restaurants & Cafes in Shikoku | THE LAST FRONTIER SHIKOKU":"시코쿠 맛집·카페 가이드 | THE LAST FRONTIER SHIKOKU",description:t.food.lead,alternates:{languages:{ja:"/food",en:"/en/food",ko:"/ko/food"}}};
}
export default async function InternationalFoodPage({params}:{params:Promise<{locale:string}>}){
 const {locale}=await params;
 if(!isLocale(locale))notFound();
 const locale=locale as Locale;const t=getMessages(locale);
 const cafes=restaurants.filter(r=>r.venueType==="cafe").length;
 const total=restaurants.length;
 return <main className="listing-page intl-listing-page"><div className="section-wrap"><span className="section-label">{t.food.kicker}</span><h1 className="page-title">{t.food.title}</h1><p className="page-lead">{t.food.lead}</p><div className="intl-count-band"><div><strong>{total.toString().padStart(2,"0")}</strong><span>{locale==="en"?"PLACES":"곳"}</span></div><div><strong>{(total-cafes).toString().padStart(2,"0")}</strong><span>{t.food.restaurants.toUpperCase()}</span></div><div><strong>{cafes.toString().padStart(2,"0")}</strong><span>{t.food.cafes.toUpperCase()}</span></div><p>{locale==="en"?"Four prefectures · local restaurants and cafes":"시코쿠 4개 현 · 향토 레스토랑과 카페"}</p></div><InternationalDirectory kind="food" locale={locale}/><p className="intl-footer-note">{t.common.sourceNote}</p></div></main>;
}
