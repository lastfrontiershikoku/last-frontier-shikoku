import { notFound } from "next/navigation";
import Link from "next/link";
import { places } from "../../../data/places";
import { ReviewSection } from "../../../components/ReviewWidgets";
import { inferReviewType } from "../../../data/reviewCriteria";

export function generateStaticParams() {
  return places.map((place) => ({ slug: place.slug }));
}

export default async function PlaceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const {slug}=await params;
  const place = places.find((item) => item.slug === slug);
  if (!place) notFound();

  const heroStyle = place.image
    ? { backgroundImage: "linear-gradient(90deg,rgba(10,25,31,.68),rgba(10,25,31,.12)),url('" + place.image + "')" }
    : undefined;

  return (
    <main className="detail-page">
      <div className={place.image ? "detail-hero" : "detail-hero photo-pending-hero"} style={heroStyle}>
        <div className="detail-hero-inner">
          <div className="section-label">{place.area} — {place.category}</div>
          <h1>{place.name}</h1>
          <p>{place.description}</p>
        </div>
        {place.imageCredit && <span className="detail-photo-credit">{place.imageCredit}</span>}
        {!place.image && <span className="photo-pending-label detail-pending-label">OFFICIAL PHOTO PENDING</span>}
      </div>
      <div className="section-wrap detail-body">
        {place.imageNote && <p className="image-credit-note">{place.imageNote} {place.imageSourceUrl && <a href={place.imageSourceUrl} target="_blank" rel="noreferrer">PHOTO SOURCE ↗</a>}</p>}
        <Link href="/places" className="back-link">← BACK TO FIELD GUIDE</Link>
        <div className="detail-columns">
          <article>
            <div className="section-label">THE EXPERIENCE</div>
            <h2>Discover the<br /><em>character of this place.</em></h2>
            <p>{place.description} このページでは、現地での体験やアクセス、料金、訪問時のポイントなどを紹介します。公開時には、実際の取材情報に置き換えてください。</p>
            <h3>What to know before you go</h3>
            <p>営業時間・定休日・料金・交通手段は変更される場合があります。訪問前に公式情報をご確認ください。</p>
          </article>
          <aside className="info-panel">
            <div className="section-label">QUICK INFORMATION</div>
            <dl>
              <dt>AREA</dt><dd>{place.area}県</dd>
              <dt>CATEGORY</dt><dd>{place.category}</dd>
              <dt>PRICE GUIDE</dt><dd>{place.price}</dd>
              <dt>TIME NEEDED</dt><dd>{place.duration}</dd>
              <dt>GOOD FOR</dt><dd>{place.tags.join(" · ")}</dd>
            </dl>
          </aside>
        </div>
        <ReviewSection spotType={inferReviewType(place.category)} spotSlug={place.slug} spotName={place.name} area={place.area+"県"}/>
      </div>
    </main>
  );
}