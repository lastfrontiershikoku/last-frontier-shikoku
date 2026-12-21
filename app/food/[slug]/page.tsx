import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { restaurants } from "../../../data/restaurants";
import RestaurantTools from "../../../components/RestaurantTools";
import InstagramPosts from "../../../components/InstagramPosts";
import UdonProfileSection from "../../../components/UdonProfile";
import { FoodIllustration } from "../../../components/EditorialIllustrations";
import FoodVisualProfile from "../../../components/FoodVisualProfile";
import { photoAssets, restaurantPhotoKey } from "../../../data/photoAssets";
import { ReviewSection } from "../../../components/ReviewWidgets";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return restaurants.filter((restaurant) => restaurant.slug !== "yamadaya").map((restaurant) => ({ slug: restaurant.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const {slug}=await params;
  const restaurant = restaurants.find((item) => item.slug === slug);
  if (!restaurant) return { title: "Restaurant not found | THE LAST FRONTIER SHIKOKU" };
  const description = restaurant.description;
  return { title: restaurant.name + " | THE LAST FRONTIER SHIKOKU", description, openGraph: { title: restaurant.name, description } };
}

export default async function RestaurantDetailPage({ params }: PageProps) {
  const {slug}=await params;
  const restaurant = restaurants.find((item) => item.slug === slug);
  if (!restaurant) notFound();
  const isCafe = restaurant.venueType === "cafe";
  const fallbackKey = restaurant.image ? null : restaurantPhotoKey(restaurant);
  const fallbackPhoto = fallbackKey ? photoAssets[fallbackKey] : null;
  const heroImage = restaurant.image || fallbackPhoto?.src || "";
  const heroPhotoNote = restaurant.image ? restaurant.imageNote : fallbackPhoto?.note || "";
  return (
    <main className="restaurant-article">
      <section className={heroImage ? "restaurant-hero" : "restaurant-hero restaurant-hero-illustrated"} style={heroImage ? { backgroundImage: "linear-gradient(90deg,rgba(8,39,59,.78),rgba(8,39,59,.2)),url('" + heroImage + "')" } : undefined}>
        {!heroImage && <FoodIllustration subject={[restaurant.category,restaurant.foodGroup,...restaurant.signatureDishes].join(" ")} className="editorial-hero-art" />}
        <div className="restaurant-hero-content">
          <div className="section-label">{restaurant.prefecture} — SHIKOKU FOOD DIRECTORY</div>
          <span className="restaurant-hero-kicker">{isCafe ? "CAFE" : "RESTAURANT"} / {restaurant.foodGroup.toUpperCase()} / {restaurant.area.toUpperCase()}</span>
          <h1>{restaurant.name}</h1><p>{restaurant.description}</p>
          <a href="#restaurant-details" className="hero-link">EXPLORE THIS {isCafe ? "CAFE" : "RESTAURANT"} <span>↓</span></a>
        </div>
        {!heroImage && <span className="restaurant-hero-illustration-label">ORIGINAL FOOD ILLUSTRATION · NOT A STORE PHOTOGRAPH</span>}
        {restaurant.image && restaurant.imageCredit && <span className="restaurant-hero-photo-credit">{restaurant.imageCredit}</span>}
        {!restaurant.image && fallbackPhoto && <span className="restaurant-hero-photo-credit">ILLUSTRATIVE FOOD PHOTO · NOT THIS VENUE</span>}
      </section>
      <div className="section-wrap restaurant-article-body" id="restaurant-details">
        <div className="restaurant-breadcrumb"><Link href="/">HOME</Link><span>/</span><Link href="/food">FOOD</Link><span>/</span><span>{restaurant.prefecture.toUpperCase()}</span></div>
        {restaurant.image && restaurant.imageNote && <p className="restaurant-image-note">{restaurant.imageNote} <span>{restaurant.imageCredit}</span> {restaurant.imageSourceUrl && <a href={restaurant.imageSourceUrl} target="_blank" rel="noreferrer">PHOTO SOURCE ↗</a>}</p>}
        {!restaurant.image && fallbackPhoto && <p className="restaurant-image-note">{heroPhotoNote} <a href={fallbackPhoto.source} target="_blank" rel="noreferrer">PHOTO SOURCE ↗</a></p>}
        <div className="restaurant-status"><span className="status-dot" /><span>OFFICIAL INFORMATION REVIEWED</span><span className="status-divider">·</span><span>EDITORIAL VISIT REVIEW PENDING</span></div>
        <section className="restaurant-lead-grid restaurant-generic-lead">
          <div><div className="section-label">01 — THE {isCafe ? "CAFE" : "RESTAURANT"}</div><h2>Discover <em>{restaurant.prefecture}.</em></h2><p>{restaurant.description}</p><div className="restaurant-taxonomy"><span>{restaurant.category}</span><span>{restaurant.foodGroup}</span><span>{restaurant.area}</span></div></div>
          <aside className="restaurant-score-card"><span className="section-label">LAST FRONTIER REVIEW</span><strong>FIELD REVIEW<br />PENDING</strong><p>現地での実食・接客・待ち時間の取材が完了するまで、編集部評価は掲載しません。</p></aside>
        </section>

        <FoodVisualProfile restaurant={restaurant} />

        <section className="restaurant-section">
          <div className="section-label">02 — MENU & LOCAL SPECIALTIES</div><div className="section-heading"><h2>What to <em>try.</em></h2><p>MENU GUIDE / PRICE REFERENCE</p></div>
          <div className="restaurant-signature-list">{restaurant.signatureDishes.map((dish) => <span key={dish}>{dish}</span>)}</div>
          {restaurant.menu.length > 0 && <div className="restaurant-menu-list">{restaurant.menu.map((item) => <div className="restaurant-menu-row" key={item.id}>
            <div><span>{item.category}</span><h3>{item.name}</h3><p>{item.description}</p></div>
            <strong>{typeof item.priceYen === "number" ? "¥" + item.priceYen.toLocaleString("ja-JP") : "価格は公式メニューで確認"}</strong>
          </div>)}</div>}
          <p className="restaurant-small-note">{restaurant.priceGuide}</p>
          {restaurant.udonProfile && <UdonProfileSection profile={restaurant.udonProfile} />}
          <RestaurantTools slug={restaurant.slug} menu={restaurant.menu} />
        </section>

        <section className="restaurant-section">
          <div className="section-label">03 — PLAN YOUR VISIT</div><div className="section-heading"><h2>Before <em>you go.</em></h2><p>QUICK INFORMATION / CHECK BEFORE VISITING</p></div>
          <div className="restaurant-info-grid">
            <div><span>ADDRESS</span><strong>{restaurant.address}</strong></div>
            {restaurant.phone && <div><span>PHONE</span><strong>{restaurant.phone}</strong></div>}
            <div><span>OPENING HOURS</span>{restaurant.hours.map((hours) => <strong key={hours}>{hours}</strong>)}</div>
            <div><span>CLOSED</span><strong>{restaurant.closed}</strong></div>
            <div><span>PARKING</span><strong>{restaurant.parking}</strong></div>
            <div><span>SEATING</span><strong>{restaurant.seats}</strong></div>
            <div><span>RESERVATION</span><strong>{restaurant.reservation}</strong></div>
            <div><span>ACCESS</span><strong>{restaurant.access}</strong></div>
            <div className="wide"><span>GOOD FOR</span><strong>{(restaurant.features || restaurant.tags).join(" · ")}</strong></div>
          </div>
          <div className="restaurant-map-wrap"><iframe title={restaurant.name + "の地図"} src={"https://www.google.com/maps?q=" + encodeURIComponent(restaurant.address) + "&output=embed"} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /><a href={restaurant.mapUrl} target="_blank" rel="noreferrer" className="outline-link">OPEN IN GOOGLE MAPS <span>↗</span></a></div>
        </section>

        <section className="restaurant-section restaurant-social-section">
          <div><div className="section-label">04 — OFFICIAL INFORMATION</div><h2>Plan with <em>confidence.</em></h2><p>営業時間・休業日・予約条件は変更される場合があります。来店前に店舗の公式案内で最新情報をご確認ください。</p>
            <div className="restaurant-social-links">
              {restaurant.officialUrl && <a href={restaurant.officialUrl} target="_blank" rel="noreferrer">OFFICIAL WEBSITE ↗</a>}
              {restaurant.officialInfoUrl && restaurant.officialInfoUrl !== restaurant.officialUrl && <a href={restaurant.officialInfoUrl} target="_blank" rel="noreferrer">STORE INFORMATION ↗</a>}
              {restaurant.menuUrl && restaurant.menuUrl !== restaurant.officialInfoUrl && <a href={restaurant.menuUrl} target="_blank" rel="noreferrer">OFFICIAL MENU ↗</a>}
              {restaurant.instagramUrl && <a href={restaurant.instagramUrl} target="_blank" rel="noreferrer">INSTAGRAM ↗</a>}
            </div>
          </div>
          <InstagramPosts name={restaurant.name} profileUrl={restaurant.instagramUrl || undefined} posts={restaurant.instagramPosts || []} />
          <aside className="source-panel"><span className="section-label">EDITORIAL TRANSPARENCY</span><p>店舗基本情報は公式店舗案内、自治体・観光協会の案内を参照しています。現地での実食レビューは未実施のため、味・接客・待ち時間・総合点は評価していません。</p><p>情報確認日：{restaurant.lastVerified}</p><p>掲載写真がない場合は、店舗写真の掲載許諾・利用条件を確認できていないため、画像を控えています。</p></aside>
        </section>
        <ReviewSection spotType={isCafe?"cafe":"restaurant"} spotSlug={restaurant.slug} spotName={restaurant.name} area={restaurant.prefecture+"県・"+restaurant.area}/>
        <div className="restaurant-back-link"><Link href="/food" className="outline-link">BACK TO FOOD DIRECTORY <span>↗</span></Link></div>
      </div>
    </main>
  );
}
