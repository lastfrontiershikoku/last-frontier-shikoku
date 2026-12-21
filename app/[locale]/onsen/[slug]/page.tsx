import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {onsens} from "../../../../data/onsen";
import {InternationalOnsenDetail} from "../../../../components/InternationalDetails";
import {getOnsenCopy} from "../../../../data/international";
import {isLocale} from "../../../../data/messages";
import type {Locale} from "../../../../data/messages";
import {ReviewSection} from "../../../../components/ReviewWidgets";
export function generateStaticParams(){return ["en","ko"].flatMap(locale=>onsens.map(item=>({locale,slug:item.slug})));}
export function generateMetadata({params}:{params:{locale:string;slug:string}}):Metadata{
 if(!isLocale(params.locale))return {};
 const onsen=onsens.find(item=>item.slug===params.slug);if(!onsen)return {title:"Onsen not found"};
 const c=getOnsenCopy(onsen,params.locale as Locale);
 return {title:c.title+" | THE ONSEN ENCYCLOPEDIA — THE LAST FRONTIER SHIKOKU",description:c.summary,alternates:{languages:{ja:"/onsen/"+onsen.slug,en:"/en/onsen/"+onsen.slug,ko:"/ko/onsen/"+onsen.slug}}};
}
export default function InternationalOnsenDetailPage({params}:{params:{locale:string;slug:string}}){
 if(!isLocale(params.locale))notFound();
 const onsen=onsens.find(item=>item.slug===params.slug);
 if(!onsen)notFound();
 return <><InternationalOnsenDetail onsen={onsen} locale={params.locale as Locale}/><ReviewSection spotType="onsen" spotSlug={onsen.slug} spotName={getOnsenCopy(onsen,params.locale as Locale).title} area={onsen.prefecture+"県・"+onsen.area}/></>;
}
