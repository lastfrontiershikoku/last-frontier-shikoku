import Link from "next/link";
import type {Metadata} from "next";
import {themes} from "../../data/themes";
import {ThemeIllustration} from "../../components/EditorialIllustrations";
export const metadata:Metadata={title:"Shikoku Field Notes & Themed Guides | THE LAST FRONTIER SHIKOKU",description:"讃岐うどん、土佐のカツオ、四国のカフェ、愛媛の鯛めし、山と海の温泉。テーマごとに四国を深掘りする特集記事。"};
export default function ThemesPage(){return <main className="listing-page theme-index-page"><div className="section-wrap"><span className="section-label">JOURNAL / THE FIELD NOTES</span><h1 className="page-title">Stories by <em>theme.</em></h1><p className="page-lead">ひとつの食材、料理、温泉の個性から四国を深く知る。各地を横断して楽しむためのテーマ別ガイド。</p><div className="theme-index-grid">{themes.map(item=><Link className="theme-index-card" key={item.slug} href={"/themes/"+item.slug}><ThemeIllustration slug={item.slug} category={item.category}/><span>{item.category} / {item.prefecture}</span><h2>{item.title}</h2><p>{item.excerpt}</p><b>READ THE FEATURE ↗</b></Link>)}</div></div></main>}
