import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {CategoryDetail} from "../../../components/CategoryPages";
import {categoryDefinitions,getCategory,getCategoryArticles} from "../../../data/categories";
export function generateStaticParams(){return categoryDefinitions.map(c=>({slug:c.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const c=getCategory(slug);return c?{title:c.ja+" | Shikoku Category Guide | THE LAST FRONTIER SHIKOKU",description:c.description}:{title:"Category not found"};}
export default async function CategoryPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;if(!categoryDefinitions.some(c=>c.slug===slug))notFound();return <CategoryDetail articles={getCategoryArticles()} slug={slug}/>;}
