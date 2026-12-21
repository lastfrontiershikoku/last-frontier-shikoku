import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {restaurants} from "../../../../data/restaurants";
import {InternationalFoodDetail} from "../../../../components/InternationalDetails";
import {getVenueCopy} from "../../../../data/international";
import {isLocale} from "../../../../data/messages";
import type {Locale} from "../../../../data/messages";
import {ReviewSection} from "../../../../components/ReviewWidgets";
export function generateStaticParams(){return ["en","ko"].flatMap(locale=>restaurants.map(item=>({locale,slug:item.slug})));}
export async function generateMetadata({params}:{params:Promise<{locale:string;slug:string}>}):Promise<Metadata>{
 const {locale,slug}=await params;if(!isLocale(locale))return {};
 const venue=restaurants.find(item=>item.slug===slug);if(!venue)return {title:"Venue not found"};
 const c=getVenueCopy(venue,locale as Locale);
 return {title:c.title+" | THE LAST FRONTIER SHIKOKU",description:c.summary,alternates:{languages:{ja:"/food/"+venue.slug,en:"/en/food/"+venue.slug,ko:"/ko/food/"+venue.slug}}};
}
export default async function InternationalFoodDetailPage({params}:{params:Promise<{locale:string;slug:string}>}){
 const {locale,slug}=await params;if(!isLocale(locale))notFound();
 const restaurant=restaurants.find(item=>item.slug===slug);if(!restaurant)notFound();
 return <><InternationalFoodDetail restaurant={restaurant} locale={locale as Locale}/><ReviewSection spotType={restaurant.venueType==="cafe"?"cafe":"restaurant"} spotSlug={restaurant.slug} spotName={getVenueCopy(restaurant,locale as Locale).title} area={restaurant.prefecture+"県・"+restaurant.area}/></>;
}
