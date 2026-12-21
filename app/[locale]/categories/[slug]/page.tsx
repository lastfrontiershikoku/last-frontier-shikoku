import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {CategoryDetail} from "../../../../components/CategoryPages";
import {categoryDefinitions,getCategory,getCategoryArticles} from "../../../../data/categories";
import {isLocale} from "../../../../data/messages";
import type {Locale} from "../../../../data/messages";
export function generateStaticParams(){return categoryDefinitions.map(c=>({slug:c.slug}));}
export function generateMetadata({params}:{params:{locale:string;slug:string}}):Metadata{const c=getCategory(params.slug);return c?{title:c.en+" | Shikoku Category Guide"}:{title:"Category not found"};}
export default function InternationalCategory({params}:{params:{locale:string;slug:string}}){if(!isLocale(params.locale)||!categoryDefinitions.some(c=>c.slug===params.slug))notFound();return <CategoryDetail locale={params.locale as Locale} articles={getCategoryArticles()} slug={params.slug}/>;}
