import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {onsens} from "../../../data/onsen";
import OnsenVisualProfile from "../../../components/OnsenVisualProfile";
import { OnsenIllustration } from "../../../components/EditorialIllustrations";
import { ReviewSection } from "../../../components/ReviewWidgets";

type PageProps={params:Promise<{slug:string}>};

export function generateStaticParams(){return onsens.map(item=>({slug:item.slug}));}
export async function generateMetadata({params}:PageProps):Promise<Metadata>{
 const {slug}=await params;
 const onsen=onsens.find(item=>item.slug===slug);
 if(!onsen)return {title:"Onsen not found | THE LAST FRONTIER SHIKOKU"};
 return {title:onsen.name+" | The Onsen Encyclopedia — THE LAST FRONTIER SHIKOKU",description:onsen.description,openGraph:{title:onsen.name+" | THE LAST FRONTIER SHIKOKU",description:onsen.description}};
}
export default async function OnsenDetailPage({params}:PageProps){
 const {slug}=await params;
 const onsen=onsens.find(item=>item.slug===slug);
 if(!onsen)notFound();
 return <main className="onsen-detail-page">
  <section className={onsen.image?"onsen-detail-hero":"onsen-detail-hero onsen-detail-hero-illustrated"} style={onsen.image?{backgroundImage:"linear-gradient(90deg,rgba(10,25,31,.75),rgba(10,25,31,.18)),url('"+onsen.image+"')"}:undefined}>
   {!onsen.image&&<OnsenIllustration subject={[onsen.onsenType,onsen.area,onsen.name].join(" ")} className="editorial-hero-art"/>}
   <div className="section-wrap onsen-detail-hero-content"><span>{onsen.prefecture} / THE ONSEN ENCYCLOPEDIA</span><h1>{onsen.name}</h1><p>{onsen.subtitle}</p><a href="#onsen-info" className="hero-link">DISCOVER THIS ONSEN <b>↓</b></a></div>
   {!onsen.image&&<span className="onsen-detail-illustration-label">ORIGINAL ONSEN ILLUSTRATION · NOT A FACILITY PHOTOGRAPH</span>}
   {onsen.image&&<span className="onsen-detail-photo-credit">{onsen.imageCredit}</span>}
  </section>
  <div className="section-wrap onsen-detail-body" id="onsen-info">
   <div className="restaurant-breadcrumb"><Link href="/">HOME</Link><span>/</span><Link href="/onsen">ONSEN</Link><span>/</span><span>{onsen.prefecture.toUpperCase()}</span></div>
   {onsen.imageNote&&onsen.image&&<p className="restaurant-image-note">{onsen.imageNote} <span>{onsen.imageCredit}</span> <a href={onsen.imageSourceUrl} target="_blank" rel="noreferrer">PHOTO SOURCE ↗</a></p>}
   <div className="onsen-status-line"><span className="section-label">{onsen.onsenType}</span><span>{onsen.entryKind||(["konpira-onsenkyo","shionoe-onsenkyo","ashizuri-onsenkyo","dogo-onsen","nibukawa-onsen"].includes(onsen.slug)?"温泉郷":"温泉施設")}</span><span>INFORMATION CHECKED {onsen.lastVerified}</span></div>
   <div className="onsen-detail-lead">
    <article><div className="section-label">01 — THE CHARACTER OF THE WATER</div><h2>{onsen.name},<br/><em>in its own element.</em></h2><p>{onsen.description}</p><div className="onsen-highlights">{onsen.highlights.map(item=><span key={item}>{item}</span>)}</div></article>
    <aside className="onsen-spring-panel"><span className="section-label">SPRING PROFILE</span><h3>泉質</h3><p>{onsen.springQuality}</p><h3>入浴スタイル</h3><p>{onsen.bathingStyle}</p></aside>
   </div>
   <OnsenVisualProfile onsen={onsen} />
   {onsen.facilities&&onsen.facilities.length>0&&<section className="onsen-section">
    <div className="section-label">02 — THE PUBLIC BATHHOUSES</div><div className="section-heading"><h2>Three ways to <em>bathe.</em></h2><p>DOUGO PUBLIC BATHS</p></div>
    <div className="onsen-facility-grid">{onsen.facilities.map(f=><article className="onsen-facility-card" key={f.name}><span className="eyebrow">PUBLIC BATH / DOGO</span><h3>{f.name}</h3><p>{f.hours}</p><strong>{f.fee}</strong>{f.notes&&<small>{f.notes}</small>}</article>)}</div>
   </section>}
   <section className="onsen-section">
    <div className="section-label">03 — PLAN YOUR VISIT</div><div className="section-heading"><h2>Before <em>you soak.</em></h2><p>VISITOR INFORMATION / CHECK BEFORE GOING</p></div>
    <div className="onsen-visitor-grid">
     <div><span>DAY USE</span><strong>{onsen.dayUse}</strong></div>
     <div><span>OPENING HOURS</span><strong>{onsen.hours}</strong></div>
     <div><span>ADMISSION</span><strong>{onsen.fee}</strong></div>
     <div><span>CLOSED</span><strong>{onsen.closed}</strong></div>
     <div><span>ADDRESS</span><strong>{onsen.address}</strong></div>
     <div><span>PHONE</span><strong>{onsen.phone||"公式案内をご確認ください"}</strong></div>
     <div><span>ACCESS</span><strong>{onsen.access}</strong></div>
     <div><span>PARKING</span><strong>{onsen.parking}</strong></div>
    </div>
    <p className="onsen-small-note">※営業時間・料金・定休日は変更される場合があります。特に年末年始・設備点検・清掃日は、公式のお知らせで当日の営業状況をご確認ください。</p>
    <div className="onsen-map"><iframe title={onsen.name+"の地図"} src={"https://www.google.com/maps?q="+encodeURIComponent(onsen.address)+"&output=embed"} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/><a href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(onsen.address)} target="_blank" rel="noreferrer" className="outline-link">OPEN IN GOOGLE MAPS <span>↗</span></a></div>
   </section>
   <section className="onsen-section onsen-official-section">
    <div><div className="section-label">04 — OFFICIAL SOURCES</div><h2>Confirm before <em>you go.</em></h2><p>温泉データは施設・自治体・観光協会の公式案内をもとにしています。泉質・浴用設備・日帰り利用条件は施設ごとに異なるため、最新の案内をご確認ください。</p><div className="restaurant-social-links"><a href={onsen.officialUrl} target="_blank" rel="noreferrer">OFFICIAL WEBSITE ↗</a>{onsen.officialInfoUrl&&onsen.officialInfoUrl!==onsen.officialUrl&&<a href={onsen.officialInfoUrl} target="_blank" rel="noreferrer">TOURISM INFORMATION ↗</a>}</div></div>
    <aside className="source-panel"><span className="section-label">EDITORIAL NOTE</span><p>掲載している泉質名は、公式情報に記載された表記を引用・要約しています。効能を保証するものではありません。体調や入浴上の注意については、各施設の掲示に従ってください。</p><p>最終情報確認日：{onsen.lastVerified}</p></aside>
   </section>
   <ReviewSection spotType="onsen" spotSlug={onsen.slug} spotName={onsen.name} area={onsen.prefecture+"県・"+onsen.area}/>
   <div className="onsen-back"><Link href="/onsen" className="outline-link">BACK TO ONSEN ENCYCLOPEDIA <span>↗</span></Link></div>
  </div>
 </main>;
}