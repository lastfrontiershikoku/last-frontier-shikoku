import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {InternationalPlacesIndex} from "../../../components/InternationalPlaces";
import {isLocale} from "../../../data/messages";
import type {Locale} from "../../../data/messages";
export function generateMetadata({params}:{params:{locale:string}}):Metadata{
 if(!isLocale(params.locale))return {};
 return {title:params.locale==="en"?"Shikoku Travel Field Guide | THE LAST FRONTIER SHIKOKU":"시코쿠 여행 필드 가이드 | THE LAST FRONTIER SHIKOKU",description:params.locale==="en"?"Discover nature, culture and destinations across Tokushima, Kagawa, Ehime and Kochi.":"도쿠시마, 가가와, 에히메, 고치의 자연과 문화, 여행지를 소개합니다."};
}
export default function InternationalPlacesPage({params}:{params:{locale:string}}){
 if(!isLocale(params.locale))notFound();
 return <InternationalPlacesIndex locale={params.locale as Locale}/>;
}
