import type { Metadata } from "next";
import { SetouchiTriennaleGuide } from "../../components/ShikokuGuidePages";
export const metadata:Metadata={title:"瀬戸内国際芸術祭2028・会場一覧 | THE LAST FRONTIER SHIKOKU",description:"瀬戸内国際芸術祭2028の開催日程、春夏秋の会期、発表済み17会場エリアを紹介するガイド。",keywords:["四国旅行","四国観光","四国島旅","瀬戸内海","瀬戸内国際芸術祭2028・会場一覧"]};
export default function GuidePage(){return <SetouchiTriennaleGuide locale="ja"/>;}
