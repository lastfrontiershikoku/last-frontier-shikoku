import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {isLocale} from "../../../data/messages";
import type {Locale} from "../../../data/messages";
import {getMessages} from "../../../data/messages";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
 const {locale}=await params;
 if(!isLocale(locale))return {};
 const t=getMessages(locale as Locale);
 return {title:locale==="en"?"Plan Your Shikoku Trip | THE LAST FRONTIER SHIKOKU":"시코쿠 여행 계획 | THE LAST FRONTIER SHIKOKU",description:t.plan.lead};
}
export default async function InternationalPlanPage({params}:{params:Promise<{locale:string}>}){
 const {locale}=await params;
 if(!isLocale(locale))notFound();
 const t=getMessages(locale as Locale);
 return <main className="listing-page intl-listing-page"><div className="section-wrap"><span className="section-label">PLAN YOUR TRIP</span><h1 className="page-title">{t.plan.title}</h1><p className="page-lead">{t.plan.lead}</p><div className="intl-plan-links"><a href={"/"+locale+"/food"}>FOOD ↗</a><a href={"/"+locale+"/onsen"}>ONSEN ↗</a><a href={"/"+locale+"/themes"}>THEME FEATURES ↗</a></div></div></main>;
}
