import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {RegionDirectory} from "../../../components/RegionPages";
import {isLocale} from "../../../data/messages";
import type {Locale} from "../../../data/messages";
export const metadata:Metadata={title:"Shikoku Regions & Municipal Guide | THE LAST FRONTIER SHIKOKU"};
export default async function InternationalRegions({params}:{params:Promise<{locale:string}>}){
 const {locale}=await params;if(!isLocale(params.locale))notFound();return <RegionDirectory locale={params.locale as Locale}/>;}
