import Link from "next/link";
import type {Locale} from "../data/messages";
import {getMessages} from "../data/messages";
import {themes} from "../data/themes";
import {restaurants} from "../data/restaurants";
import {onsens} from "../data/onsen";
import {getVenueCopy,getOnsenCopy} from "../data/international";
import {ThemeIllustration} from "./EditorialIllustrations";
export function InternationalThemeIndex({locale}:{locale:Locale}){
 const t=getMessages(locale);
 return <main className="listing-page intl-theme-page"><div className="section-wrap"><span className="section-label">{t.themes.kicker}</span><h1 className="page-title">{t.themes.title}</h1><p className="page-lead">{t.themes.lead}</p><div className="intl-theme-grid intl-theme-grid-large">{themes.map(item=>{const copy=item.translations[locale];return <Link href={"/"+locale+"/themes/"+item.slug} key={item.slug}><ThemeIllustration slug={item.slug} category={item.category}/><span>{item.category} / {item.prefecture}</span><h2>{copy.title}</h2><p>{copy.excerpt}</p><b>{t.themes.read} ↗</b></Link>})}</div></div></main>;
}
export function InternationalThemeDetail({slug,locale}:{slug:string;locale:Locale}){
 const t=getMessages(locale);
 const item=themes.find(theme=>theme.slug===slug);
 if(!item)return null;
 const copy=item.translations[locale];
 const relatedRestaurants=restaurants.filter(r=>item.relatedVenues.includes(r.slug));
 const relatedOnsens=onsens.filter(o=>item.relatedOnsens.includes(o.slug));
 return <main className="intl-theme-article"><header className="intl-theme-hero"><ThemeIllustration slug={item.slug} category={item.category} className="intl-theme-hero-art"/><div className="section-wrap"><span>{item.category} / {item.prefecture}</span><h1>{copy.title}</h1><p>{copy.excerpt}</p></div></header><div className="section-wrap intl-theme-body"><div className="intl-breadcrumb"><Link href={"/"+locale}>HOME</Link><span>/</span><Link href={"/"+locale+"/themes"}>{t.themes.title}</Link></div><p className="intl-theme-dek">{copy.subtitle}</p>{copy.sections.map((section,index)=><section className="intl-theme-chapter" key={section.heading}><span>0{index+1} / FIELD NOTE</span><h2>{section.heading}</h2><p>{section.body}</p></section>)}<section className="intl-theme-related"><span className="section-label">{t.themes.related}</span>{relatedRestaurants.length>0&&<div><h2>FOOD & CAFÉS</h2>{relatedRestaurants.map(r=>{const c=getVenueCopy(r,locale);return <Link href={"/"+locale+"/food/"+r.slug} key={r.slug}><span>{c.category}</span><strong>{c.title}</strong><b>↗</b></Link>})}</div>}{relatedOnsens.length>0&&<div><h2>ONSEN</h2>{relatedOnsens.map(o=>{const c=getOnsenCopy(o,locale);return <Link href={"/"+locale+"/onsen/"+o.slug} key={o.slug}><span>{o.onsenType}</span><strong>{c.title}</strong><b>↗</b></Link>})}</div>}</section><Link className="outline-link intl-back" href={"/"+locale+"/themes"}>{t.themes.back} ↗</Link></div></main>;
}
