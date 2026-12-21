import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShikokuIslandGuide } from "../../../components/ShikokuGuidePages";
import { isLocale } from "../../../data/messages";
export const metadata:Metadata={title:"四国の島々・島図鑑 | THE LAST FRONTIER SHIKOKU",description:"徳島・香川・愛媛・高知の有人島、無人島、離島紹介、主要島を自治体別に検索できる島旅ディレクトリ。"};
export default async function InternationalGuidePage({params}:{params:Promise<{locale:string}>}){
 const {locale}=await params;if(!isLocale(locale))notFound();return <ShikokuIslandGuide locale={locale}/>;}
