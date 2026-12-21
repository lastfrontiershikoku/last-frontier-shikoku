import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {InternationalThemeIndex} from "../../../components/InternationalThemes";
import {isLocale,getMessages} from "../../../data/messages";
import type {Locale} from "../../../data/messages";
export function generateMetadata({params}:{params:{locale:string}}):Metadata{
 if(!isLocale(params.locale))return {};
 const t=getMessages(params.locale as Locale);
 return {title:params.locale==="en"?"Shikoku Food & Onsen Features | THE LAST FRONTIER SHIKOKU":"시코쿠 음식·온천 테마 특집 | THE LAST FRONTIER SHIKOKU",description:t.themes.lead,alternates:{languages:{ja:"/themes",en:"/en/themes",ko:"/ko/themes"}}};
}
export default function InternationalThemesPage({params}:{params:{locale:string}}){
 if(!isLocale(params.locale))notFound();
 return <InternationalThemeIndex locale={params.locale as Locale}/>;
}
