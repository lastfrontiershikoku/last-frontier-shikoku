import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {onsens} from "../../../../data/onsen";
import {InternationalOnsenDetail} from "../../../../components/InternationalDetails";
import {getOnsenCopy} from "../../../../data/international";
import {isLocale} from "../../../../data/messages";
import type {Locale} from "../../../../data/messages";
import {ReviewSection} from "../../../../components/ReviewWidgets";
export function generateStaticParams(){return ["en","ko"].flatMap(locale=>onsens.map(item=>({locale,slug:item.slug})));}
export async function generateMetadata({params}:{params:Promise<{locale:string;slug:string}>}):Promise<Metadata>{
 const {locale,slug}=await params;if(!isLocale(locale))return {};
 const onsen=onsens.find(item=>item.slug===slug);if(!onsen)return {title:"Onsen not found"};
 const c=getOnsenCopy(onsen,locale as Locale);
 return {title:c.title+" | THE ONSEN ENCYCLOPEDIA — THE LAST FRONTIER SHIKOKU",description:c.summary,alternates:{languages:{ja:"/onsen/"+onsen.slug,en:"/en/onsen/"+onsen.slug,ko:"/ko/onsen/"+onsen.slug}}};
}
export default async function InternationalOnsenDetailPage({params}:{params:Promise<{locale:string;slug:string}>}){
 const {locale,slug}=await params;if(!isLocale(locale))notFound();
 const onsen=onsens.find(item=>item.slug===slug);if(!onsen)notFound();
 return <><InternationalOnsenDetail onsen={onsen} locale={locale as Locale}/><ReviewSection spotType="onsen" spotSlug={onsen.slug} spotName={getOnsenCopy(onsen,locale as Locale).title} area={onsen.prefecture+"県・"+onsen.area}/></>;
}
