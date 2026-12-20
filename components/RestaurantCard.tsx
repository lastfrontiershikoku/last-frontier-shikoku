import Link from "next/link";
import type { Restaurant } from "../data/restaurants";

export default function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  return (
    <Link href={"/food/" + restaurant.slug} className="restaurant-card">
      <div
        className={restaurant.image ? "restaurant-card-image" : "restaurant-card-image photo-pending"}
        style={restaurant.image ? { backgroundImage: "url('" + restaurant.image + "')" } : undefined}
        role={restaurant.image ? "img" : undefined}
        aria-label={restaurant.imageNote}
      >
        <span className="card-area">{restaurant.prefecture}・{restaurant.area}</span>
        {restaurant.image && <span className="restaurant-card-image-note">KAGAWA TOURISM PHOTO</span>}
        {!restaurant.image && <span className="photo-pending-label">OFFICIAL PHOTO PENDING</span>}
      </div>
      <div className="restaurant-card-copy">
        <span className="eyebrow">{restaurant.category} / {restaurant.englishName}</span>
        <h2>{restaurant.name}</h2>
        <p>{restaurant.description}</p>
        <p className="photo-note">{restaurant.imageNote}</p>
        <span className="read-more">VIEW RESTAURANT <b>↗</b></span>
      </div>
    </Link>
  );
}