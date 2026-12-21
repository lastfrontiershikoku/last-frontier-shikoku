import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {MunicipalityPage} from "../../../../../components/RegionPages";
import {municipalities} from "../../../../../data/regions";
import {isLocale} from "../../../../../data/messages";
import type {Locale} from "../../../../../data/messages";
export function generateStaticParams(){return municipalities.map(m=>({prefecture:m.prefectureSlug,municipality:m.code}));}
export function generateMetadata({params}:{params:{locale:string;prefecture:string;municipality:string}}):Metadata{const m=municipalities.find(x=>x.code===params.municipality&&x.prefectureSlug===params.prefecture);return m?{title:m.name+" | Shikoku Local Guide"}:{title:"Municipality not found"};}
export default function InternationalMunicipality({params}:{params:{locale:string;prefecture:string;municipality:string}}){if(!isLocale(params.locale)||!municipalities.some(m=>m.code===params.municipality&&m.prefectureSlug===params.prefecture))notFound();return <MunicipalityPage locale={params.locale as Locale} prefectureSlug={params.prefecture} code={params.municipality}/>;}
