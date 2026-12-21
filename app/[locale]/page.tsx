import type {Metadata} from "next";
import {notFound} from "next/navigation";
import InternationalHome from "../../components/InternationalHome";
import {isLocale,getMessages} from "../../data/messages";
import type {Locale} from "../../data/messages";
export function generateMetadata({params}:{params:{locale:string}}):Metadata{
 if(!isLocale(params.locale))return {};
 const t=getMessages(params.locale as Locale);
 const title=params.locale==="en"?"THE LAST FRONTIER SHIKOKU | Discover Japan's Hidden Island":"시코쿠 여행 가이드 | THE LAST FRONTIER SHIKOKU";
 return {title,description:t.home.lead,alternates:{languages:{ja:"/",en:"/en",ko:"/ko"}}};
}
export default function InternationalHomePage({params}:{params:{locale:string}}){
 if(!isLocale(params.locale))notFound();
 return <InternationalHome locale={params.locale as Locale}/>;
}
