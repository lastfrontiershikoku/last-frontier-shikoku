import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {InternationalThemeDetail} from "../../../../components/InternationalThemes";
import {themes} from "../../../../data/themes";
import {isLocale} from "../../../../data/messages";
import type {Locale} from "../../../../data/messages";
export function generateStaticParams(){return ["en","ko"].flatMap(locale=>themes.map(item=>({locale,slug:item.slug})));}
export async function generateMetadata({params}:{params:Promise<{locale:string;slug:string}>}):Promise<Metadata>{
 const {locale,slug}=await params;if(!isLocale(locale))return {};
 const theme=themes.find(item=>item.slug===slug);if(!theme)return {title:"Feature not found"};
 const copy=theme.translations[locale as Locale];
 return {title:copy.title+" | THE LAST FRONTIER SHIKOKU",description:copy.excerpt,alternates:{languages:{ja:"/themes/"+theme.slug,en:"/en/themes/"+theme.slug,ko:"/ko/themes/"+theme.slug}}};
}
export default async function InternationalThemeDetailPage({params}:{params:Promise<{locale:string;slug:string}>}){
 const {locale,slug}=await params;if(!isLocale(locale))notFound();
 if(!themes.some(item=>item.slug===slug))notFound();
 return <InternationalThemeDetail slug={slug} locale={locale as Locale}/>;
}
