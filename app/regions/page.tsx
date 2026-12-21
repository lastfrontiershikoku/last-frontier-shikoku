import type {Metadata} from "next";
import {RegionDirectory} from "../../components/RegionPages";
export const metadata:Metadata={title:"Shikoku Regions & Municipal Guide | THE LAST FRONTIER SHIKOKU",description:"Explore Tokushima, Kagawa, Ehime and Kochi on an interactive map. Browse all 95 municipalities and discover local food, hot springs, nature and culture."};
export default function RegionsPage(){return <RegionDirectory/>;}
