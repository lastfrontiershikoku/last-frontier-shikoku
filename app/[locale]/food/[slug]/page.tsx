import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {restaurants} from "../../../../data/restaurants";
import {InternationalFoodDetail} from "../../../../components/InternationalDetails";
import {getVenueCopy} from "../../../../data/international";
import {isLocale} from "../../../../data/messages";
import type {Locale} from "../../../../data/messages";
import {ReviewSection} from "../../../../components/ReviewWidgets";
export function generateStaticParams(){return ["en","ko"].flatMap(locale=>restaurants.map(item=>({locale,slug:item.slug})));}
export function generateMetadata({params}:{params:{locale:string;slug:string}}):Metadata{
 if(!isLocale(params.locale))return {};
 const venue=restaurants.find(item=>item.slug===params.slug);if(!venue)return {title:"Venue not found"};
 const c=getVenueCopy(venue,params.locale as Locale);
 return {title:c.title+" | THE LAST FRONTIER SHIKOKU",description:c.summary,alternates:{languages:{ja:"/food/"+venue.slug,en:"/en/food/"+venue.slug,ko:"/ko/food/"+venue.slug}}};
}
export default function InternationalFoodDetailPage({params}:{params:{locale:string;slug:string}}){
 if(!isLocale(params.locale))notFound();
 const restaurant=restaurants.find(item=>item.slug===params.slug);
 if(!restaurant)notFound();
 return <><InternationalFoodDetail restaurant={restaurant} locale={params.locale as Locale}/><ReviewSection spotType={restaurant.venueType==="cafe"?"cafe":"restaurant"} spotSlug={restaurant.slug} spotName={getVenueCopy(restaurant,params.locale as Locale).title} area={restaurant.prefecture+"県・"+restaurant.area}/></>;
}
