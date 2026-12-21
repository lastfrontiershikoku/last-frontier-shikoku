import type {Metadata} from "next";
import {CategoryIndex} from "../../components/CategoryPages";
import {getCategoryArticles} from "../../data/categories";
export const metadata:Metadata={title:"Browse Shikoku by Category | THE LAST FRONTIER SHIKOKU",description:"Find Shikoku travel guides by nature, food, onsen, culture, islands and activities. Filter articles by prefecture and keyword."};
export default function CategoriesPage(){return <CategoryIndex articles={getCategoryArticles()}/>;}
