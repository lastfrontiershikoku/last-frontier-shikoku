import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {InternationalThemeIndex} from "../../../components/InternationalThemes";
import {isLocale,getMessages} from "../../../data/messages";
import type {Locale} from "../../../data/messages";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
 const {locale}=await params;
 if(!isLocale(locale))return {};
 const t=getMessages(locale as Locale);
 return {title:locale==="en"?"Shikoku Food & Onsen Features | THE LAST FRONTIER SHIKOKU":"시코쿠 음식·온천 테마 특집 | THE LAST FRONTIER SHIKOKU",description:t.themes.lead,alternates:{languages:{ja:"/themes",en:"/en/themes",ko:"/ko/themes"}}};
}
export default async function InternationalThemesPage({params}:{params:Promise<{locale:string}>}){
 const {locale}=await params;
 if(!isLocale(locale))notFound();
 return <InternationalThemeIndex locale={locale as Locale}/>;
}
