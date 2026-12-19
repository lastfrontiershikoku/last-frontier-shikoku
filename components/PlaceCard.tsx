import Link from 'next/link';
import type { Place } from '../data/places';
export default function PlaceCard({place}: {place: Place}) {
  return <Link href={`/places/${place.slug}`} className="place-card">
    <div className="card-image" style={{backgroundImage:`url('${place.image}')`}}><span className="card-area">{place.area}</span></div>
    <div className="card-copy"><span className="eyebrow">{place.category}</span><h3>{place.name}</h3><p>{place.description}</p><span className="read-more">DISCOVER <b>↗</b></span></div>
  </Link>;
}
