import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {restaurants} from "../../../data/restaurants";
import RestaurantTools from "../../../components/RestaurantTools";
type PageProps={params:{slug:string}};
export function generateStaticParams(){return restaurants.filter(r=>r.slug!=="yamadaya").map(r=>({slug:r.slug}));}
export function generateMetadata({params}:PageProps):Metadata{
 const r=restaurants.find(item=>item.slug===params.slug);
 if(!r)return {title:"Restaurant not found | THE LAST FRONTIER SHIKOKU"};
 return {title:r.name+" | THE LAST FRONTIER SHIKOKU",description:r.description,openGraph:{title:r.name+" | THE LAST FRONTIER SHIKOKU",description:r.description}};
}
export default function RestaurantDetailPage({params}:PageProps){
 const r=restaurants.find(item=>item.slug===params.slug);if(!r)notFound();
 return <main className="restaurant-article">
  <section className={r.image?"restaurant-hero":"restaurant-hero restaurant-hero-pending"} style={r.image?{backgroundImage:"linear-gradient(90deg,rgba(10,25,31,.78),rgba(10,25,31,.2)),url('"+r.image+"')"}:undefined}>
   <div className="restaurant-hero-content"><div className="section-label">{r.prefecture} — SHIKOKU FOOD DIRECTORY</div><span className="restaurant-hero-kicker">{r.foodGroup.toUpperCase()} / {r.area.toUpperCase()}</span><h1>{r.name}</h1><p>{r.description}</p><a href="#restaurant-details" className="hero-link">EXPLORE THIS RESTAURANT <span>↓</span></a></div>
   {!r.image&&<span className="photo-pending-label restaurant-hero-photo-pending">OFFICIAL PHOTO PENDING</span>}
   {r.image&&r.imageCredit&&<span className="restaurant-hero-photo-credit">{r.imageCredit}</span>}
  </section>
  <div className="section-wrap restaurant-article-body" id="restaurant-details">
   <div className="restaurant-breadcrumb"><Link href="/">HOME</Link><span>/</span><Link href="/food">FOOD</Link><span>/</span><span>{r.prefecture.toUpperCase()}</span></div>
   {r.image&&r.imageNote&&<p className="restaurant-image-note">{r.imageNote} <span>{r.imageCredit}</span> {r.imageSourceUrl&&<a href={r.imageSourceUrl} target="_blank" rel="noreferrer">PHOTO SOURCE ↗</a>}</p>}
   <div className="restaurant-status"><span className="status-dot"/><span>OFFICIAL INFORMATION REVIEWED</span><span className="status-divider">·</span><span>EDITORIAL VISIT REVIEW PENDING</span></div>
   <section className="restaurant-lead-grid restaurant-generic-lead">
    <div><div className="section-label">01 — THE RESTAURANT</div><h2>Discover <em>{r.prefecture}.</em></h2><p>{r.description}</p><div className="restaurant-taxonomy"><span>{r.category}</span><span>{r.foodGroup}</span><span>{r.area}</span></div></div>
    <aside className="restaurant-score-card"><span className="section-label">LAST FRONTIER REVIEW</span><strong>FIELD REVIEW<br/>PENDING</strong><p>現地での実食・接客・待ち時間の取材が完了するまで、編集部評価は掲載しません。</p></aside>
   </section>
   <section className="restaurant-section">
    <div className="section-label">02 — LOCAL SPECIALTIES</div><div className="section-heading"><h2>What to <em>try.</em></h2><p>LOCAL DISHES / SIGNATURE ITEMS</p></div>
    <div className="restaurant-signature-list">{r.signatureDishes.map(dish=><span key={dish}>{dish}</span>)}</div>
    {r.menu.length>0&&<div className="restaurant-menu-list">{r.menu.map(item=><div className="restaurant-menu-row" key={item.id}><div><span>{item.category}</span><h3>{item.name}</h3><p>{item.description}</p></div><strong>¥{item.priceYen.toLocaleString("ja-JP")}</strong></div>)}</div>}
    <p className="restaurant-small-note">{r.priceGuide}</p>
        <RestaurantTools slug={r.slug} menu={r.menu} />
   </section>
   <section className="restaurant-section">
    <div className="section-label">03 — PLAN YOUR VISIT</div><div className="section-heading"><h2>Before <em>you go.</em></h2><p>QUICK INFORMATION / CHECK BEFORE VISITING</p></div>
    <div className="restaurant-info-grid">
     <div><span>ADDRESS</span><strong>{r.address}</strong></div>{r.phone&&<div><span>PHONE</span><strong>{r.phone}</strong></div>}
     <div><span>OPENING HOURS</span>{r.hours.map(h=><strong key={h}>{h}</strong>)}</div><div><span>CLOSED</span><strong>{r.closed}</strong></div>
     <div><span>PARKING</span><strong>{r.parking}</strong></div><div><span>SEATING</span><strong>{r.seats}</strong></div>
     <div><span>RESERVATION</span><strong>{r.reservation}</strong></div><div><span>ACCESS</span><strong>{r.access}</strong></div>
     <div className="wide"><span>GOOD FOR</span><strong>{r.tags.join(" · ")}</strong></div>
    </div>
    <div className="restaurant-map-wrap"><iframe title={r.name+"の地図"} src={"https://www.google.com/maps?q="+encodeURIComponent(r.address)+"&output=embed"} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/><a href={r.mapUrl} target="_blank" rel="noreferrer" className="outline-link">OPEN IN GOOGLE MAPS <span>↗</span></a></div>
   </section>
   <section className="restaurant-section restaurant-social-section">
    <div><div className="section-label">04 — OFFICIAL INFORMATION</div><h2>Plan with <em>confidence.</em></h2><p>営業時間・休業日・予約条件は変更される場合があります。来店前に店舗の公式案内で最新情報をご確認ください。</p><div className="restaurant-social-links">
     {r.officialUrl&&<a href={r.officialUrl} target="_blank" rel="noreferrer">OFFICIAL WEBSITE ↗</a>}
     {r.officialInfoUrl&&r.officialInfoUrl!==r.officialUrl&&<a href={r.officialInfoUrl} target="_blank" rel="noreferrer">STORE INFORMATION ↗</a>}
     {r.menuUrl&&r.menuUrl!==r.officialInfoUrl&&<a href={r.menuUrl} target="_blank" rel="noreferrer">OFFICIAL MENU / SOCIAL ↗</a>}
     {r.instagramUrl&&<a href={r.instagramUrl} target="_blank" rel="noreferrer">INSTAGRAM ↗</a>}
    </div></div>
    <aside className="source-panel"><span className="section-label">EDITORIAL TRANSPARENCY</span><p>店舗基本情報は公式店舗案内、自治体・観光協会の案内を参照しています。現地での実食レビューは未実施のため、味・接客・待ち時間・総合点は評価していません。</p><p>情報確認日：{r.lastVerified}</p><p>掲載写真がない場合は、店舗写真の掲載許諾・利用条件を確認できていないため、画像を控えています。</p></aside>
   </section>
   <div className="restaurant-back-link"><Link href="/food" className="outline-link">BACK TO FOOD DIRECTORY <span>↗</span></Link></div>
  </div>
 </main>;
}