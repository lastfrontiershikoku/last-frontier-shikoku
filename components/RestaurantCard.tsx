import Link from "next/link";
import type { Restaurant } from "../data/restaurants";

export default function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  const isCafe = restaurant.venueType === "cafe";
  return (
    <Link href={"/food/" + restaurant.slug} className="restaurant-card">
      <div className={restaurant.image ? "restaurant-card-image" : "restaurant-card-image photo-pending"} style={restaurant.image ? { backgroundImage: "url('" + restaurant.image + "')" } : undefined} role={restaurant.image ? "img" : undefined} aria-label={restaurant.imageNote || restaurant.name}>
        <span className="card-area">{restaurant.prefecture}・{restaurant.area}</span>
        {restaurant.image ? <span className="restaurant-card-photo-credit">{restaurant.imageCredit || "OFFICIAL PHOTO"}</span> : <span className="photo-pending-label">PHOTO PENDING</span>}
        <span className="restaurant-card-category">{restaurant.category}</span>
        <span className="restaurant-type-badge">{isCafe ? "CAFE" : "RESTAURANT"}</span>
      </div>
      <div className="restaurant-card-copy">
        <span className="eyebrow">{restaurant.prefecture} / {restaurant.foodGroup}</span>
        <h2>{restaurant.name}</h2><p>{restaurant.description}</p>
        <div className="restaurant-signature-dishes">{restaurant.signatureDishes.slice(0, 3).map((dish) => <span key={dish}>{dish}</span>)}</div>
        <div className="restaurant-card-meta"><span>{restaurant.menu.length} MENU ITEMS</span>{restaurant.instagramUrl && <span>INSTAGRAM</span>}{restaurant.instagramPosts?.length ? <span>IG POSTS</span> : null}</div>
        <div className="restaurant-card-foot"><span className="restaurant-review-pending">FIELD REVIEW PENDING</span><span className="read-more">VIEW DETAILS <b>↗</b></span></div>
      </div>
    </Link>
  );
}
