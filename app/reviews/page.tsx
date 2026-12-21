import type {Metadata} from "next";
import {ReviewPageClient} from "../../components/ReviewWidgets";
export const metadata:Metadata={title:"Community Field Notes & Reviews | THE LAST FRONTIER SHIKOKU",description:"四国のスポットを訪れた旅行者の口コミ、テーマ別評価、現地写真を共有するコミュニティレビュー。",robots:{index:false,follow:true}};
type ReviewSearch={type?:string;slug?:string;name?:string;area?:string};
export default async function ReviewsPage({searchParams}:{searchParams:Promise<ReviewSearch>}){
 const query=await searchParams;
 return <ReviewPageClient spotType={query.type||"place"} spotSlug={query.slug||""} spotName={query.name||query.slug||"四国のスポット"} area={query.area||""}/>;
}
