import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {MunicipalityPage} from "../../../../components/RegionPages";
import {municipalities} from "../../../../data/regions";
export function generateStaticParams(){return municipalities.map(m=>({prefecture:m.prefectureSlug,municipality:m.code}));}
export async function generateMetadata({params}:{params:Promise<{prefecture:string;municipality:string}>}):Promise<Metadata>{const {prefecture,municipality}=await params;const m=municipalities.find(x=>x.code===municipality&&x.prefectureSlug===prefecture);return m?{title:m.name+" | THE LAST FRONTIER SHIKOKU",description:m.name+"の地域ガイド。四国の市町村別に観光、食、温泉などの情報を探せます。"}:{title:"Municipality not found"};}
export default async function MunicipalityRoute({params}:{params:Promise<{prefecture:string;municipality:string}>}){const {prefecture,municipality}=await params;if(!municipalities.some(m=>m.code===municipality&&m.prefectureSlug===prefecture))notFound();return <MunicipalityPage prefectureSlug={prefecture} code={municipality}/>;}
