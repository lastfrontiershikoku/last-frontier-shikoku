import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {MunicipalityPage} from "../../../../../components/RegionPages";
import {municipalities} from "../../../../../data/regions";
import {isLocale} from "../../../../../data/messages";
import type {Locale} from "../../../../../data/messages";
export function generateStaticParams(){return municipalities.map(m=>({prefecture:m.prefectureSlug,municipality:m.code}));}
export async function generateMetadata({params}:{params:Promise<{locale:string;prefecture:string;municipality:string}>}):Promise<Metadata>{const {locale,prefecture,municipality}=await params;if(!isLocale(locale))return {};const m=municipalities.find(x=>x.code===municipality&&x.prefectureSlug===prefecture);return m?{title:m.name+" | Shikoku Local Guide"}:{title:"Municipality not found"};}
export default async function InternationalMunicipality({params}:{params:Promise<{locale:string;prefecture:string;municipality:string}>}){const {locale,prefecture,municipality}=await params;if(!isLocale(locale)||!municipalities.some(m=>m.code===municipality&&m.prefectureSlug===prefecture))notFound();return <MunicipalityPage locale={locale as Locale} prefectureSlug={prefecture} code={municipality}/>;}
