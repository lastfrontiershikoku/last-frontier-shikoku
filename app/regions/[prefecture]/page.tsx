import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {PrefecturePage} from "../../../components/RegionPages";
import {prefectureProfiles} from "../../../data/regions";
export function generateStaticParams(){return prefectureProfiles.map(p=>({prefecture:p.slug}));}
export function generateMetadata({params}:{params:{prefecture:string}}):Metadata{const p=prefectureProfiles.find(x=>x.slug===params.prefecture);return p?{title:p.name+" Regional Guide | THE LAST FRONTIER SHIKOKU",description:p.description}:{title:"Region not found"};}
export default function PrefectureRoute({params}:{params:{prefecture:string}}){if(!prefectureProfiles.some(p=>p.slug===params.prefecture))notFound();return <PrefecturePage slug={params.prefecture}/>;}
