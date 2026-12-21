import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SetouchiTriennaleGuide } from "../../../components/ShikokuGuidePages";
import { isLocale } from "../../../data/messages";
export const metadata:Metadata={title:"瀬戸内国際芸術祭2028・会場一覧 | THE LAST FRONTIER SHIKOKU",description:"瀬戸内国際芸術祭2028の開催日程、春夏秋の会期、発表済み17会場エリアを紹介するガイド。"};
export default async function InternationalGuidePage({params}:{params:Promise<{locale:string}>}){
 const {locale}=await params;if(!isLocale(locale))notFound();return <SetouchiTriennaleGuide locale={locale}/>;}
