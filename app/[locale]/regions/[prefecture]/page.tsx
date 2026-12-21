import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {PrefecturePage} from "../../../../components/RegionPages";
import {prefectureProfiles} from "../../../../data/regions";
import {isLocale} from "../../../../data/messages";
import type {Locale} from "../../../../data/messages";
export function generateStaticParams(){return prefectureProfiles.map(p=>({prefecture:p.slug}));}
export async function generateMetadata({params}:{params:Promise<{locale:string;prefecture:string}>}):Promise<Metadata>{const {locale,prefecture}=await params;if(!isLocale(locale))return {};const p=prefectureProfiles.find(x=>x.slug===prefecture);return p?{title:p.englishName+" | Shikoku Regional Guide | THE LAST FRONTIER SHIKOKU"}:{title:"Region not found"};}
export default async function InternationalPrefecture({params}:{params:Promise<{locale:string;prefecture:string}>}){const {locale,prefecture}=await params;if(!isLocale(locale)||!prefectureProfiles.some(p=>p.slug===prefecture))notFound();return <PrefecturePage locale={locale as Locale} slug={prefecture}/>;}
