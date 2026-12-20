"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import RestaurantCard from "./RestaurantCard";
import { restaurants } from "../data/restaurants";

const prefectures = ["すべて", "徳島", "香川", "愛媛", "高知"];
const venueTypes = [
  { value: "すべて", label: "すべて" },
  { value: "restaurant", label: "レストラン" },
  { value: "cafe", label: "カフェ" }
];
const scenes = ["朝食・モーニング", "ランチ", "ディナー", "カフェタイム", "アフタヌーンティー", "スイーツ", "テイクアウト", "うどん", "天ぷら", "郷土料理", "魚介・海鮮", "個室", "予約可", "駐車場あり", "駅近", "観光途中", "ひとり利用", "家族・グループ", "体験あり"];
const areas = ["すべて", ...Array.from(new Set(restaurants.map((restaurant) => restaurant.area))).sort()];
const groups = ["すべて", ...Array.from(new Set(restaurants.map((restaurant) => restaurant.foodGroup))).sort()];
const categories = ["すべて", ...Array.from(new Set(restaurants.map((restaurant) => restaurant.category))).sort()];

export default function FoodDirectory() {
  const [prefecture, setPrefecture] = useState("すべて");
  const [venueType, setVenueType] = useState("すべて");
  const [area, setArea] = useState("すべて");
  const [group, setGroup] = useState("すべて");
  const [category, setCategory] = useState("すべて");
  const [scene, setScene] = useState("");
  const [menuOnly, setMenuOnly] = useState(false);
  const [instagramOnly, setInstagramOnly] = useState(false);
  const [postsOnly, setPostsOnly] = useState(false);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("ja-JP");
    return restaurants.filter((restaurant) => {
      const menuText = restaurant.menu.flatMap((item) => [item.name, item.description, item.category]).join(" ");
      const features = restaurant.features || [];
      const haystack = [
        restaurant.name, restaurant.englishName, restaurant.prefecture, restaurant.area,
        restaurant.category, restaurant.foodGroup, restaurant.description,
        ...restaurant.signatureDishes, ...restaurant.tags, ...features, menuText
      ].join(" ").toLocaleLowerCase("ja-JP");
      return (
        (prefecture === "すべて" || restaurant.prefecture === prefecture) &&
        (venueType === "すべて" || restaurant.venueType === venueType) &&
        (area === "すべて" || restaurant.area === area) &&
        (group === "すべて" || restaurant.foodGroup === group) &&
        (category === "すべて" || restaurant.category === category) &&
        (!scene || features.includes(scene)) &&
        (!menuOnly || restaurant.menu.length > 0) &&
        (!instagramOnly || Boolean(restaurant.instagramUrl)) &&
        (!postsOnly || Boolean(restaurant.instagramPosts?.length)) &&
        (!q || haystack.includes(q))
      );
    });
  }, [prefecture, venueType, area, group, category, scene, menuOnly, instagramOnly, postsOnly, query]);

  const prefectureCounts = prefectures.slice(1).map((name) => ({
    name, count: restaurants.filter((restaurant) => restaurant.prefecture === name).length
  }));
  const cafeCount = restaurants.filter((restaurant) => restaurant.venueType === "cafe").length;
  const restaurantCount = restaurants.length - cafeCount;

  function reset() {
    setPrefecture("すべて"); setVenueType("すべて"); setArea("すべて");
    setGroup("すべて"); setCategory("すべて"); setScene("");
    setMenuOnly(false); setInstagramOnly(false); setPostsOnly(false); setQuery("");
  }

  return (
    <div className="food-directory">
      <div className="food-directory-overview">
        <div className="food-directory-stat"><strong>{restaurants.length}</strong><span>SHIKOKU FOOD & CAFE GUIDES</span><small>{restaurantCount} restaurants / {cafeCount} cafes</small></div>
        <div className="food-directory-prefectures">
          {prefectureCounts.map((item) => <button key={item.name} type="button" onClick={() => setPrefecture(item.name)} className={prefecture === item.name ? "food-prefecture-count selected" : "food-prefecture-count"}><span>{item.name}</span><strong>{item.count.toString().padStart(2, "0")}</strong></button>)}
        </div>
      </div>

      <div className="food-filter-panel">
        <div className="food-filter-heading"><div><div className="section-label">FIND YOUR TABLE</div><p>県・施設タイプ・エリア・料理・利用シーンで探す</p></div><button type="button" className="food-reset-button" onClick={reset}>RESET FILTERS ↺</button></div>
        <div className="food-filter-block"><span className="food-filter-label">VENUE TYPE</span><div className="food-filter-group" aria-label="施設タイプで絞り込む">
          {venueTypes.map((item) => <button key={item.value} className={venueType === item.value ? "filter active" : "filter"} onClick={() => setVenueType(item.value)} type="button">{item.label}</button>)}
        </div></div>
        <div className="food-filter-block food-prefecture-filter"><span className="food-filter-label">PREFECTURE</span><div className="food-filter-group" aria-label="県で絞り込む">
          {prefectures.map((item) => <button className={prefecture === item ? "filter active" : "filter"} key={item} onClick={() => setPrefecture(item)} type="button">{item}</button>)}
        </div></div>
        <div className="food-filter-selects food-filter-selects-wide">
          <label><span className="food-filter-label">AREA</span><select aria-label="エリア" value={area} onChange={(event) => setArea(event.target.value)}>{areas.map((item) => <option key={item} value={item}>{item === "すべて" ? "すべてのエリア" : item}</option>)}</select></label>
          <label><span className="food-filter-label">FOOD CATEGORY</span><select aria-label="料理ジャンル" value={group} onChange={(event) => setGroup(event.target.value)}>{groups.map((item) => <option key={item} value={item}>{item === "すべて" ? "すべての料理ジャンル" : item}</option>)}</select></label>
          <label><span className="food-filter-label">DISH / SPECIALTY</span><select aria-label="料理・名物" value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item} value={item}>{item === "すべて" ? "すべての料理・名物" : item}</option>)}</select></label>
        </div>
        <div className="food-filter-block food-scene-block"><span className="food-filter-label">OCCASION / FEATURES</span><div className="food-scene-chips">
          {scenes.map((item) => <button key={item} type="button" className={scene === item ? "food-scene-chip active" : "food-scene-chip"} onClick={() => setScene(scene === item ? "" : item)}>{item}</button>)}
        </div></div>
        <div className="food-filter-options">
          <label><input type="checkbox" checked={menuOnly} onChange={(event) => setMenuOnly(event.target.checked)} /> メニュー一覧あり</label>
          <label><input type="checkbox" checked={instagramOnly} onChange={(event) => setInstagramOnly(event.target.checked)} /> 公式Instagramあり</label>
          <label><input type="checkbox" checked={postsOnly} onChange={(event) => setPostsOnly(event.target.checked)} /> IG投稿埋め込みあり</label>
        </div>
        <div className="food-search-row"><input aria-label="店名・料理・メニュー検索" placeholder="店名・エリア・メニュー名・食材・特徴で検索" value={query} onChange={(event) => setQuery(event.target.value)} /><span className="food-search-icon">⌕</span></div>
      </div>

      <div className="food-results-heading"><div><strong>{filtered.length.toString().padStart(2, "0")}</strong><span> RESULTS</span></div><span>OFFICIAL INFORMATION / MENU / SOCIAL LINKS</span></div>
      {filtered.length > 0 ? <div className="restaurant-grid">{filtered.map((restaurant) => <RestaurantCard key={restaurant.slug} restaurant={restaurant} />)}</div> : <div className="food-empty-state"><span>NO MATCHING RESTAURANTS OR CAFES</span><p>検索条件に一致するお店はありません。条件をリセットするか、別の料理名・利用シーンで検索してください。</p><button type="button" className="outline-link" onClick={reset}>RESET SEARCH ↺</button></div>}
      <div className="directory-editorial-note"><span className="section-label">ABOUT THIS DIRECTORY</span><p>掲載情報は各店舗の公式案内を中心に整理しています。メニューと価格は確認できた項目だけ掲載し、未確認価格は空欄にしています。営業時間や休業日は変更される場合があります。現地取材を行っていない店舗には編集部評価を付けていません。</p><Link href="/photo-credits">PHOTO CREDITS & IMAGE POLICY ↗</Link></div>
    </div>
  );
}
