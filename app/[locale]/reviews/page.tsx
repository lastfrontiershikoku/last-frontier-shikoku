import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {ReviewPageClient} from "../../../components/ReviewWidgets";
import {isLocale} from "../../../data/messages";
export const metadata:Metadata={title:"Community Field Notes & Reviews | THE LAST FRONTIER SHIKOKU",description:"First-hand travel reviews, theme-specific ratings and field photos from Shikoku.",robots:{index:false,follow:true}};
type ReviewSearch={type?:string;slug?:string;name?:string;area?:string};
export default async function InternationalReviewsPage({params,searchParams}:{params:Promise<{locale:string}>;searchParams:Promise<ReviewSearch>}){
 const [{locale},query]=await Promise.all([params,searchParams]);if(!isLocale(locale))notFound();
 return <ReviewPageClient spotType={query.type||"place"} spotSlug={query.slug||""} spotName={query.name||query.slug||"Shikoku spot"} area={query.area||""}/>;
}
