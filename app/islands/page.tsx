import type { Metadata } from "next";
import { ShikokuIslandGuide } from "../../components/ShikokuGuidePages";
export const metadata:Metadata={title:"四国の島々・島図鑑 | THE LAST FRONTIER SHIKOKU",description:"徳島・香川・愛媛・高知の有人島、無人島、離島紹介、主要島を自治体別に検索できる島旅ディレクトリ。",keywords:["四国旅行","四国観光","四国島旅","瀬戸内海","四国の島々・島図鑑"]};
export default function GuidePage(){return <ShikokuIslandGuide locale="ja"/>;}
