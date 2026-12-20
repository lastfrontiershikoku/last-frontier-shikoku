import Link from "next/link";
import type { Restaurant } from "../data/restaurants";

export default function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  return (
    <Link href={"/food/" + restaurant.slug} className="restaurant-card">
      <div className="restaurant-card-image" style={{ backgroundImage: "url('" + restaurant.image + "')" }}>
        <span className="card-area">{restaurant.prefecture}・{restaurant.area}</span>
        <span className="restaurant-card-image-note">ILLUSTRATIVE IMAGE</span>
      </div>
      <div className="restaurant-card-copy">
        <span className="eyebrow">{restaurant.category} / {restaurant.englishName}</span>
        <h2>{restaurant.name}</h2>
        <p>{restaurant.description}</p>
        <span className="read-more">VIEW RESTAURANT <b>↗</b></span>
      </div>
    </Link>
  );
}