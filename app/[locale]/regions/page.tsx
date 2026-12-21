import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {RegionDirectory} from "../../../components/RegionPages";
import {isLocale} from "../../../data/messages";
import type {Locale} from "../../../data/messages";
export const metadata:Metadata={title:"Shikoku Regions & Municipal Guide | THE LAST FRONTIER SHIKOKU"};
export default function InternationalRegions({params}:{params:{locale:string}}){if(!isLocale(params.locale))notFound();return <RegionDirectory locale={params.locale as Locale}/>;}
