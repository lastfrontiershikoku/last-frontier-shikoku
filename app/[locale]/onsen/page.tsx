import type {Metadata} from "next";
import {notFound} from "next/navigation";
import InternationalDirectory from "../../../components/InternationalDirectory";
import {onsens} from "../../../data/onsen";
import {isLocale,getMessages} from "../../../data/messages";
import type {Locale} from "../../../data/messages";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
 const {locale}=await params;
 if(!isLocale(locale))return {};
 const t=getMessages(locale as Locale);
 return {title:locale==="en"?"Shikoku Hot Springs & Onsen Guide | THE LAST FRONTIER SHIKOKU":"시코쿠 온천 가이드 | THE LAST FRONTIER SHIKOKU",description:t.onsen.lead,alternates:{languages:{ja:"/onsen",en:"/en/onsen",ko:"/ko/onsen"}}};
}
export default async function InternationalOnsenPage({params}:{params:Promise<{locale:string}>}){
 const {locale}=await params;
 if(!isLocale(locale))notFound();
 const locale=locale as Locale;const t=getMessages(locale);
 return <main className="listing-page intl-listing-page"><div className="section-wrap"><span className="section-label">{t.onsen.kicker}</span><h1 className="page-title">{t.onsen.title}</h1><p className="page-lead">{t.onsen.lead}</p><div className="intl-count-band"><div><strong>{onsens.length.toString().padStart(2,"0")}</strong><span>{t.onsen.results.toUpperCase()}</span></div><p>{locale==="en"?"Hot-spring towns, day baths and accommodation baths across four prefectures.":"시코쿠 4개 현의 온천 마을, 당일 입욕 시설, 숙박 온천."}</p></div><InternationalDirectory kind="onsen" locale={locale}/><p className="intl-footer-note">{t.common.sourceNote}</p></div></main>;
}
