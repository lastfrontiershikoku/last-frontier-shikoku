import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {PrefecturePage} from "../../../components/RegionPages";
import {prefectureProfiles} from "../../../data/regions";
export function generateStaticParams(){return prefectureProfiles.map(p=>({prefecture:p.slug}));}
export async function generateMetadata({params}:{params:Promise<{prefecture:string}>}):Promise<Metadata>{const {prefecture}=await params;const p=prefectureProfiles.find(x=>x.slug===prefecture);return p?{title:p.name+" Regional Guide | THE LAST FRONTIER SHIKOKU",description:p.description}:{title:"Region not found"};}
export default async function PrefectureRoute({params}:{params:Promise<{prefecture:string}>}){const {prefecture}=await params;if(!prefectureProfiles.some(p=>p.slug===prefecture))notFound();return <PrefecturePage slug={prefecture}/>;}
