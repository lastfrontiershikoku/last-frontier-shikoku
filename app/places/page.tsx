import PlaceCard from "../../components/PlaceCard";
import { places } from "../../data/places";

export default function PlacesPage({ searchParams }: { searchParams?: { category?: string } }) {
  const category = searchParams?.category;
  const visiblePlaces = category ? places.filter((place) => place.category === category) : places;
  const title = category === "グルメ" ? "Taste " : category === "温泉" ? "Find " : "Discover ";

  return (
    <main className="listing-page">
      <div className="section-wrap">
        <div className="section-label">THE FIELD GUIDE — SHIKOKU</div>
        <h1 className="page-title">{title}<em>Shikoku.</em></h1>
        <p className="page-lead">四国の観光・グルメ・温泉・カフェ。旅の目的地になる場所を集めたフィールドガイド。</p>
        <div className="place-grid">{visiblePlaces.map((place) => <PlaceCard key={place.slug} place={place} />)}</div>
        {visiblePlaces.length === 0 && <p className="empty">このカテゴリのスポットは準備中です。</p>}
      </div>
    </main>
  );
}