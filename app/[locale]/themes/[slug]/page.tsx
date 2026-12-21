import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {InternationalThemeDetail} from "../../../../components/InternationalThemes";
import {themes} from "../../../../data/themes";
import {isLocale} from "../../../../data/messages";
import type {Locale} from "../../../../data/messages";
export function generateStaticParams(){return ["en","ko"].flatMap(locale=>themes.map(item=>({locale,slug:item.slug})));}
export function generateMetadata({params}:{params:{locale:string;slug:string}}):Metadata{
 if(!isLocale(params.locale))return {};
 const theme=themes.find(item=>item.slug===params.slug);if(!theme)return {title:"Feature not found"};
 const copy=theme.translations[params.locale as Locale];
 return {title:copy.title+" | THE LAST FRONTIER SHIKOKU",description:copy.excerpt,alternates:{languages:{ja:"/themes/"+theme.slug,en:"/en/themes/"+theme.slug,ko:"/ko/themes/"+theme.slug}}};
}
export default function InternationalThemeDetailPage({params}:{params:{locale:string;slug:string}}){
 if(!isLocale(params.locale))notFound();
 if(!themes.some(item=>item.slug===params.slug))notFound();
 return <InternationalThemeDetail slug={params.slug} locale={params.locale as Locale}/>;
}
