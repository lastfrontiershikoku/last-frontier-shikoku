import Link from "next/link";
import type { Restaurant } from "../data/restaurants";
import { FoodIllustration } from "./EditorialIllustrations";
import { photoAssets, restaurantPhotoKey } from "../data/photoAssets";

export default function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  const isCafe = restaurant.venueType === "cafe";
  const fallbackKey = restaurant.image ? null : restaurantPhotoKey(restaurant);
  const fallbackPhoto = fallbackKey ? photoAssets[fallbackKey] : null;
  const imageUrl = restaurant.image || fallbackPhoto?.src || "";
  const hasPhoto = Boolean(imageUrl);
  const photoNote = restaurant.image ? restaurant.imageNote : fallbackPhoto?.note || "";
  return (
    <Link href={"/food/" + restaurant.slug} className="restaurant-card">
      <div className={hasPhoto ? "restaurant-card-image" : "restaurant-card-image restaurant-card-image-illustrated"} style={hasPhoto ? { backgroundImage: "url('" + imageUrl + "')" } : undefined} role={hasPhoto ? "img" : undefined} aria-label={hasPhoto ? photoNote || restaurant.name : restaurant.name + "の料理イメージイラスト"}>
        {!hasPhoto && <FoodIllustration subject={[restaurant.category,restaurant.foodGroup,...restaurant.signatureDishes].join(" ")} />}
        <span className="card-area">{restaurant.prefecture}・{restaurant.area}</span>
        {restaurant.image ? <span className="restaurant-card-photo-credit">{restaurant.imageCredit || "OFFICIAL PHOTO"}</span> : fallbackPhoto ? <span className="restaurant-card-photo-credit">ILLUSTRATIVE FOOD PHOTO · NOT THIS VENUE</span> : <span className="restaurant-card-illustration-label">ORIGINAL ILLUSTRATION</span>}
        <span className="restaurant-card-category">{restaurant.category}</span>
        <span className="restaurant-type-badge">{isCafe ? "CAFE" : "RESTAURANT"}</span>
      </div>
      <div className="restaurant-card-copy">
        <span className="eyebrow">{restaurant.prefecture} / {restaurant.foodGroup}</span>
        <h2>{restaurant.name}</h2><p>{restaurant.description}</p>
        {fallbackPhoto && <p className="restaurant-photo-note">{photoNote || "料理のイメージ写真です。店舗の外観・内観・提供料理を示すものではありません。"}</p>}
        <div className="restaurant-signature-dishes">{restaurant.signatureDishes.slice(0, 3).map((dish) => <span key={dish}>{dish}</span>)}</div>
        <div className="restaurant-card-meta"><span>{restaurant.menu.length} MENU ITEMS</span>{restaurant.instagramUrl && <span>INSTAGRAM</span>}{restaurant.instagramPosts?.length ? <span>IG POSTS</span> : null}</div>
        <div className="restaurant-card-foot"><span className="restaurant-review-pending">FIELD REVIEW PENDING</span><span className="read-more">VIEW DETAILS <b>↗</b></span></div>
      </div>
    </Link>
  );
}
