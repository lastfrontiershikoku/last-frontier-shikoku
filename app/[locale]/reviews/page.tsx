import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {ReviewPageClient} from "../../../components/ReviewWidgets";
import {isLocale} from "../../../data/messages";
export const metadata:Metadata={title:"Community Field Notes & Reviews | THE LAST FRONTIER SHIKOKU",description:"First-hand travel reviews, theme-specific ratings and field photos from Shikoku.",robots:{index:false,follow:true}};
export default function InternationalReviewsPage({params,searchParams}:{params:{locale:string};searchParams:{type?:string;slug?:string;name?:string;area?:string}}){
 if(!isLocale(params.locale))notFound();
 return <ReviewPageClient spotType={searchParams.type||"place"} spotSlug={searchParams.slug||""} spotName={searchParams.name||searchParams.slug||"Shikoku spot"} area={searchParams.area||""}/>;
}
