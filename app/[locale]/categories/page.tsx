import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {CategoryIndex} from "../../../components/CategoryPages";
import {getCategoryArticles} from "../../../data/categories";
import {isLocale} from "../../../data/messages";
import type {Locale} from "../../../data/messages";
export const metadata:Metadata={title:"Shikoku Travel Categories | THE LAST FRONTIER SHIKOKU"};
export default async function InternationalCategories({params}:{params:Promise<{locale:string}>}){
 const {locale}=await params;if(!isLocale(locale))notFound();return <CategoryIndex locale={locale as Locale} articles={getCategoryArticles()}/>;}
