import type {Metadata} from "next";
import {ReviewPageClient} from "../../components/ReviewWidgets";

export const metadata:Metadata={
 title:"Community Field Notes & Reviews | THE LAST FRONTIER SHIKOKU",
 description:"四国のスポットを訪れた旅行者の口コミ、テーマ別評価、現地写真を共有するコミュニティレビュー。",
 robots:{index:false,follow:true}
};
export default function ReviewsPage({searchParams}:{searchParams:{type?:string;slug?:string;name?:string;area?:string}}){
 const type=searchParams.type||"place";
 const slug=searchParams.slug||"";
 const name=searchParams.name||searchParams.slug||"四国のスポット";
 const area=searchParams.area||"";
 return <ReviewPageClient spotType={type} spotSlug={slug} spotName={name} area={area}/>;
}
