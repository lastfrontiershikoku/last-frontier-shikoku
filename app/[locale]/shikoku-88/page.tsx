import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shikoku88Guide } from "../../../components/ShikokuGuidePages";
import { isLocale } from "../../../data/messages";
export const metadata:Metadata={title:"四国八十八ヶ所・札所一覧 | THE LAST FRONTIER SHIKOKU",description:"四国遍路の全88札所を番号順に掲載。徳島・高知・愛媛・香川の道場、札所所在地、市町村を検索できる四国遍路ガイド。"};
export default async function InternationalGuidePage({params}:{params:Promise<{locale:string}>}){
 const {locale}=await params;if(!isLocale(locale))notFound();return <Shikoku88Guide locale={locale}/>;}
