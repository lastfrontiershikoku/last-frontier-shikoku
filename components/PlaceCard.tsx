import Link from "next/link";
import type { Place } from "../data/places";
import { TravelIllustration } from "./EditorialIllustrations";

export default function PlaceCard({ place }: { place: Place }) {
  return (
    <Link href={"/places/" + place.slug} className="place-card">
      <div
        className={place.image ? "card-image" : "card-image card-image-illustrated"}
        style={place.image ? { backgroundImage: "url('" + place.image + "')" } : undefined}
        role={place.image ? "img" : undefined}
        aria-label={place.image ? (place.imageNote || place.name) : place.name + "のイラスト"}
      >
        {!place.image && <TravelIllustration subject={place.category + " " + place.name} />}
        <span className="card-area">{place.area}</span>
        {place.image ? (
          <span className="card-photo-credit">{place.imageCredit}</span>
        ) : (
          <span className="place-card-illustration-label">FIELD GUIDE ILLUSTRATION</span>
        )}
      </div>
      <div className="card-copy">
        <span className="eyebrow">{place.category}</span>
        <h3>{place.name}</h3>
        <p>{place.description}</p>
        {place.imageNote && <p className="photo-note">{place.imageNote}</p>}
        <span className="read-more">DISCOVER <b>↗</b></span>
      </div>
    </Link>
  );
}