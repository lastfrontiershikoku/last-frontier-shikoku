import type {Metadata} from "next";
import {notFound} from "next/navigation";
import InternationalHome from "../../components/InternationalHome";
import {isLocale,getMessages} from "../../data/messages";
import type {Locale} from "../../data/messages";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
 const {locale}=await params;
 if(!isLocale(locale))return {};
 const t=getMessages(locale as Locale);
 const title=locale==="en"?"THE LAST FRONTIER SHIKOKU | Discover Japan's Hidden Island":"시코쿠 여행 가이드 | THE LAST FRONTIER SHIKOKU";
 return {title,description:t.home.lead,alternates:{languages:{ja:"/",en:"/en",ko:"/ko"}}};
}
export default async function InternationalHomePage({params}:{params:Promise<{locale:string}>}){
 const {locale}=await params;
 if(!isLocale(locale))notFound();
 return <InternationalHome locale={locale as Locale}/>;
}
