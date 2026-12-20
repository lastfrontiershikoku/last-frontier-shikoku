import type { UdonProfile } from "../data/restaurants";

const topics = [
  { key: "noodle", label: "NOODLES", title: "麺の特徴" },
  { key: "broth", label: "BROTH & SAUCE", title: "出汁・つゆの特徴" },
  { key: "tempura", label: "TEMPURA", title: "天ぷらの種類と特徴" },
  { key: "sides", label: "SIDE DISHES", title: "サイドメニュー" }
] as const;

export default function UdonProfileSection({ profile }: { profile: UdonProfile }) {
  return (
    <section className="restaurant-udon-profile">
      <div className="section-label">SANUKI UDON / KNOW BEFORE YOU ORDER</div>
      <div className="section-heading"><h2>Inside the <em>udon bowl.</em></h2><p>NOODLE / BROTH / TEMPURA / SIDES</p></div>
      <div className="restaurant-udon-grid">
        {topics.map((topic) => <article className="restaurant-udon-card" key={topic.key}><span>{topic.label}</span><h3>{topic.title}</h3><p>{profile[topic.key]}</p></article>)}
      </div>
      <p className="restaurant-small-note">食材・提供内容は季節や仕入れで変更される場合があります。ここでは店舗公式情報に基づく特徴を紹介しています。</p>
    </section>
  );
}
