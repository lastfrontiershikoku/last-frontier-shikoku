import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {MunicipalityPage} from "../../../../components/RegionPages";
import {municipalities} from "../../../../data/regions";
export function generateStaticParams(){return municipalities.map(m=>({prefecture:m.prefectureSlug,municipality:m.code}));}
export function generateMetadata({params}:{params:{prefecture:string;municipality:string}}):Metadata{const m=municipalities.find(x=>x.code===params.municipality&&x.prefectureSlug===params.prefecture);return m?{title:m.name+" | THE LAST FRONTIER SHIKOKU",description:m.name+"の地域ガイド。四国の市町村別に観光、食、温泉などの情報を探せます。"}:{title:"Municipality not found"};}
export default function MunicipalityRoute({params}:{params:{prefecture:string;municipality:string}}){if(!municipalities.some(m=>m.code===params.municipality&&m.prefectureSlug===params.prefecture))notFound();return <MunicipalityPage prefectureSlug={params.prefecture} code={params.municipality}/>;}
