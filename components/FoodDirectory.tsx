"use client";

import { useMemo, useState } from "react";
import RestaurantCard from "./RestaurantCard";
import { restaurants } from "../data/restaurants";

const prefectures = ["すべて", "徳島", "香川", "愛媛", "高知"];
const categories = Array.from(new Set(restaurants.map((restaurant) => restaurant.category)));

export default function FoodDirectory() {
  const [prefecture, setPrefecture] = useState("すべて");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("すべて");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return restaurants.filter((restaurant) => {
      const matchesPrefecture = prefecture === "すべて" || restaurant.prefecture === prefecture;
      const matchesCategory = category === "すべて" || restaurant.category === category;
      const searchable = [
        restaurant.name,
        restaurant.englishName,
        restaurant.prefecture,
        restaurant.area,
        restaurant.category,
        restaurant.description,
        ...restaurant.tags
      ].join(" ").toLowerCase();
      return matchesPrefecture && matchesCategory && (!normalized || searchable.includes(normalized));
    });
  }, [prefecture, query, category]);

  return (
    <div className="food-directory">
      <div className="food-filters">
        <div className="food-filter-group" aria-label="県で絞り込む">
          {prefectures.map((item) => (
            <button className={prefecture === item ? "filter active" : "filter"} key={item} onClick={() => setPrefecture(item)} type="button">
              {item}
            </button>
          ))}
        </div>
        <div className="food-search-row">
          <select aria-label="料理ジャンル" value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="すべて">すべてのジャンル</option>
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <input aria-label="レストラン検索" placeholder="店名・エリア・料理で検索" value={query} onChange={(event) => setQuery(event.target.value)} />
        </div>
      </div>
      <div className="food-results-heading">
        <span>{filtered.length} RESTAURANT{filtered.length === 1 ? "" : "S"}</span>
        <span>FIELD NOTES FROM SHIKOKU</span>
      </div>
      {filtered.length > 0 ? (
        <div className="restaurant-grid">
          {filtered.map((restaurant) => <RestaurantCard key={restaurant.slug} restaurant={restaurant} />)}
        </div>
      ) : (
        <p className="empty">条件に一致するレストランはまだ登録されていません。検索条件を変えてください。</p>
      )}
      <p className="directory-note">掲載店舗は現地取材と情報確認を進めながら順次追加します。掲載数の少なさを補うための架空店舗・未確認店舗は掲載していません。</p>
    </div>
  );
}