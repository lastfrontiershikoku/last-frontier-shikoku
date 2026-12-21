import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {CategoryDetail} from "../../../../components/CategoryPages";
import {categoryDefinitions,getCategory,getCategoryArticles} from "../../../../data/categories";
import {isLocale} from "../../../../data/messages";
import type {Locale} from "../../../../data/messages";
export function generateStaticParams(){return categoryDefinitions.map(c=>({slug:c.slug}));}
export async function generateMetadata({params}:{params:Promise<{locale:string;slug:string}>}):Promise<Metadata>{const {locale,slug}=await params;if(!isLocale(locale))return {};const c=getCategory(slug);return c?{title:c.en+" | Shikoku Category Guide"}:{title:"Category not found"};}
export default async function InternationalCategory({params}:{params:Promise<{locale:string;slug:string}>}){const {locale,slug}=await params;if(!isLocale(locale)||!categoryDefinitions.some(c=>c.slug===slug))notFound();return <CategoryDetail locale={locale as Locale} articles={getCategoryArticles()} slug={slug}/>;}
