import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {CategoryIndex} from "../../../components/CategoryPages";
import {getCategoryArticles} from "../../../data/categories";
import {isLocale} from "../../../data/messages";
import type {Locale} from "../../../data/messages";
export const metadata:Metadata={title:"Shikoku Travel Categories | THE LAST FRONTIER SHIKOKU"};
export default function InternationalCategories({params}:{params:{locale:string}}){if(!isLocale(params.locale))notFound();return <CategoryIndex locale={params.locale as Locale} articles={getCategoryArticles()}/>;}
