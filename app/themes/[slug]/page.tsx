import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {themes} from "../../../data/themes";
import {restaurants} from "../../../data/restaurants";
import {onsens} from "../../../data/onsen";
import {ThemeIllustration} from "../../../components/EditorialIllustrations";
export function generateStaticParams(){return themes.map(item=>({slug:item.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const {slug}=await params;
 const item=themes.find(theme=>theme.slug===slug);return item?{title:item.title+" | THE LAST FRONTIER SHIKOKU",description:item.excerpt}:{title:"Feature not found"};
}
export default async function ThemeArticlePage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 const item=themes.find(theme=>theme.slug===slug);if(!item)notFound();
 const relatedRestaurants=restaurants.filter(r=>item.relatedVenues.includes(r.slug));
 const relatedOnsens=onsens.filter(o=>item.relatedOnsens.includes(o.slug));
 return <main className="theme-article-page"><header className="theme-article-hero"><ThemeIllustration slug={item.slug} category={item.category} className="theme-article-hero-art"/><div className="section-wrap"><span className="section-label">{item.category} / {item.prefecture} — {item.subtitle}</span><h1>{item.title}</h1><p>{item.excerpt}</p></div></header><div className="section-wrap theme-article-body"><div className="restaurant-breadcrumb"><Link href="/">HOME</Link><span>/</span><Link href="/themes">JOURNAL</Link><span>/</span><span>{item.category}</span></div>{item.sections.map((section,index)=><section className="theme-article-chapter" key={section.heading}><span>0{index+1} / FIELD NOTE</span><h2>{section.heading}</h2><p>{section.body}</p></section>)}<section className="theme-related"><span className="section-label">RELATED PLACES</span>{relatedRestaurants.length>0&&<><h2>FOOD & CAFÉS</h2>{relatedRestaurants.map(r=><Link href={"/food/"+r.slug} key={r.slug}><span>{r.prefecture} / {r.foodGroup}</span><strong>{r.name}</strong><b>↗</b></Link>)}</>}{relatedOnsens.length>0&&<><h2>ONSEN</h2>{relatedOnsens.map(o=><Link href={"/onsen/"+o.slug} key={o.slug}><span>{o.prefecture} / {o.onsenType}</span><strong>{o.name}</strong><b>↗</b></Link>)}</>}</section><Link className="outline-link theme-back" href="/themes">ALL FIELD NOTES ↗</Link></div></main>;
}
