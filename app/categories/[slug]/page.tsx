import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {CategoryDetail} from "../../../components/CategoryPages";
import {categoryDefinitions,getCategory,getCategoryArticles} from "../../../data/categories";
export function generateStaticParams(){return categoryDefinitions.map(c=>({slug:c.slug}));}
export function generateMetadata({params}:{params:{slug:string}}):Metadata{const c=getCategory(params.slug);return c?{title:c.ja+" | Shikoku Category Guide | THE LAST FRONTIER SHIKOKU",description:c.description}:{title:"Category not found"};}
export default function CategoryPage({params}:{params:{slug:string}}){if(!categoryDefinitions.some(c=>c.slug===params.slug))notFound();return <CategoryDetail articles={getCategoryArticles()} slug={params.slug}/>;}
