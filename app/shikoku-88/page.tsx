import type { Metadata } from "next";
import { Shikoku88Guide } from "../../components/ShikokuGuidePages";
export const metadata:Metadata={title:"四国八十八ヶ所・札所一覧 | THE LAST FRONTIER SHIKOKU",description:"四国遍路の全88札所を番号順に掲載。徳島・高知・愛媛・香川の道場、札所所在地、市町村を検索できる四国遍路ガイド。",keywords:["四国旅行","四国観光","四国島旅","瀬戸内海","四国八十八ヶ所・札所一覧"]};
export default function GuidePage(){return <Shikoku88Guide locale="ja"/>;}
