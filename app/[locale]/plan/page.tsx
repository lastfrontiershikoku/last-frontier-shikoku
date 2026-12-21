import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {isLocale} from "../../../data/messages";
import type {Locale} from "../../../data/messages";
import {getMessages} from "../../../data/messages";
export function generateMetadata({params}:{params:{locale:string}}):Metadata{
 if(!isLocale(params.locale))return {};
 const t=getMessages(params.locale as Locale);
 return {title:params.locale==="en"?"Plan Your Shikoku Trip | THE LAST FRONTIER SHIKOKU":"시코쿠 여행 계획 | THE LAST FRONTIER SHIKOKU",description:t.plan.lead};
}
export default function InternationalPlanPage({params}:{params:{locale:string}}){
 if(!isLocale(params.locale))notFound();
 const t=getMessages(params.locale as Locale);
 return <main className="listing-page intl-listing-page"><div className="section-wrap"><span className="section-label">PLAN YOUR TRIP</span><h1 className="page-title">{t.plan.title}</h1><p className="page-lead">{t.plan.lead}</p><div className="intl-plan-links"><a href={"/"+params.locale+"/food"}>FOOD ↗</a><a href={"/"+params.locale+"/onsen"}>ONSEN ↗</a><a href={"/"+params.locale+"/themes"}>THEME FEATURES ↗</a></div></div></main>;
}
