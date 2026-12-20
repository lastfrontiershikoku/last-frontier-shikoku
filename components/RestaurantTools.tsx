"use client";
import { useEffect, useMemo, useState } from "react";
import type { RestaurantMenuItem } from "../data/restaurants";

export default function RestaurantTools({ slug, menu }: { slug: string; menu: RestaurantMenuItem[] }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const pricedMenu = useMemo(() => menu.filter((item) => typeof item.priceYen === "number"), [menu]);
  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem("last-frontier-favorites") || "[]") as string[];
      setIsFavorite(saved.includes(slug));
    } catch { setIsFavorite(false); }
  }, [slug]);
  const total = useMemo(() => pricedMenu.reduce((sum, item) => sum + (item.priceYen || 0) * (quantities[item.id] || 0), 0), [pricedMenu, quantities]);
  function toggleFavorite() {
    try {
      const saved = JSON.parse(window.localStorage.getItem("last-frontier-favorites") || "[]") as string[];
      const next = isFavorite ? saved.filter((item) => item !== slug) : Array.from(new Set([...saved, slug]));
      window.localStorage.setItem("last-frontier-favorites", JSON.stringify(next)); setIsFavorite(!isFavorite);
    } catch { setIsFavorite(!isFavorite); }
  }
  function changeQuantity(id: string, difference: number) {
    setQuantities((current) => ({ ...current, [id]: Math.max(0, (current[id] || 0) + difference) }));
  }
  return (
    <div className="restaurant-tools">
      <div className="favorite-panel"><div><span className="section-label">SAVE THIS PLACE</span><p>旅の候補に追加して、あとから見返せます。</p></div><button className={isFavorite ? "favorite-button is-saved" : "favorite-button"} onClick={toggleFavorite} type="button">{isFavorite ? "♥ SAVED" : "♡ ADD TO MY SHIKOKU"}</button></div>
      {pricedMenu.length > 0 && <div className="budget-panel">
        <div className="section-label">BUILD YOUR MEAL</div><h2>Estimate your <em>meal budget.</em></h2>
        <p className="budget-intro">公式価格を確認できたメニューだけ、数量を選んで参考合計を計算できます。</p>
        <div className="budget-items">{pricedMenu.map((item) => <div className="budget-item" key={item.id}>
          <div className="budget-item-copy"><strong>{item.name}</strong><span>¥{item.priceYen!.toLocaleString("ja-JP")} · {item.category}</span></div>
          <div className="quantity-control"><button type="button" aria-label={item.name + "を1つ減らす"} onClick={() => changeQuantity(item.id, -1)} disabled={!quantities[item.id]}>−</button><output>{quantities[item.id] || 0}</output><button type="button" aria-label={item.name + "を1つ増やす"} onClick={() => changeQuantity(item.id, 1)}>＋</button></div>
        </div>)}</div>
        <div className="budget-total"><span>ESTIMATED TOTAL</span><strong>¥{total.toLocaleString("ja-JP")}</strong></div>
        <p className="budget-disclaimer">未確認価格は計算対象外です。表示価格は掲載時点の参考情報で、季節・改定・品切れ等により変わる場合があります。最新価格は公式メニューをご確認ください。</p>
      </div>}
    </div>
  );
}
