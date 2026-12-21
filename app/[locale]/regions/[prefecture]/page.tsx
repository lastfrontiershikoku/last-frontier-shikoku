import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {PrefecturePage} from "../../../../components/RegionPages";
import {prefectureProfiles} from "../../../../data/regions";
import {isLocale} from "../../../../data/messages";
import type {Locale} from "../../../../data/messages";
export function generateStaticParams(){return prefectureProfiles.map(p=>({prefecture:p.slug}));}
export function generateMetadata({params}:{params:{locale:string;prefecture:string}}):Metadata{const p=prefectureProfiles.find(x=>x.slug===params.prefecture);return p?{title:p.englishName+" | Shikoku Regional Guide | THE LAST FRONTIER SHIKOKU"}:{title:"Region not found"};}
export default function InternationalPrefecture({params}:{params:{locale:string;prefecture:string}}){if(!isLocale(params.locale)||!prefectureProfiles.some(p=>p.slug===params.prefecture))notFound();return <PrefecturePage locale={params.locale as Locale} slug={params.prefecture}/>;}
