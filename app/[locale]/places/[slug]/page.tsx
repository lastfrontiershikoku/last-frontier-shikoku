import {notFound} from "next/navigation";
import {places} from "../../../../data/places";
import {InternationalPlaceDetail} from "../../../../components/InternationalPlaces";
import {isLocale} from "../../../../data/messages";
import type {Locale} from "../../../../data/messages";
import {ReviewSection} from "../../../../components/ReviewWidgets";
import {inferReviewType} from "../../../../data/reviewCriteria";
export function generateStaticParams(){return ["en","ko"].flatMap(locale=>places.map(place=>({locale,slug:place.slug})));}
export default async function InternationalPlaceDetailPage({params}:{params:Promise<{locale:string;slug:string}>}){
 const {locale,slug}=await params;if(!isLocale(locale))notFound();
 const place=places.find(item=>item.slug===slug);if(!place)notFound();
 return <><InternationalPlaceDetail place={place} locale={locale as Locale}/><ReviewSection spotType={inferReviewType(place.category)} spotSlug={place.slug} spotName={place.name} area={place.area+"県"}/></>;
}
