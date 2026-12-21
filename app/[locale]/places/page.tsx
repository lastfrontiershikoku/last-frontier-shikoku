import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {InternationalPlacesIndex} from "../../../components/InternationalPlaces";
import {isLocale} from "../../../data/messages";
import type {Locale} from "../../../data/messages";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
 const {locale}=await params;if(!isLocale(locale))return {};
 return {title:locale==="en"?"Shikoku Travel Field Guide | THE LAST FRONTIER SHIKOKU":"시코쿠 여행 필드 가이드 | THE LAST FRONTIER SHIKOKU",description:locale==="en"?"Discover nature, culture and destinations across Tokushima, Kagawa, Ehime and Kochi.":"도쿠시마, 가가와, 에히메, 고치의 자연과 문화, 여행지를 소개합니다."};
}
export default async function InternationalPlacesPage({params}:{params:Promise<{locale:string}>}){
 const {locale}=await params;if(!isLocale(locale))notFound();
 return <InternationalPlacesIndex locale={locale as Locale}/>;
}
