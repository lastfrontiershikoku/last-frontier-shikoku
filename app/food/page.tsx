import type { Metadata } from "next";
import FoodDirectory from "../../components/FoodDirectory";

export const metadata: Metadata = {
  title: "Food & Restaurants | THE LAST FRONTIER SHIKOKU",
  description: "四国のレストラン、郷土料理、ローカルフードを探す。現地取材と公式情報をもとに、訪問前に知りたいことを紹介します。"
};

export default function FoodPage() {
  return (
    <main className="listing-page food-page">
      <div className="section-wrap">
        <div className="section-label">EAT & DRINK — THE SHIKOKU FOOD DIRECTORY</div>
        <h1 className="page-title">Taste <em>Shikoku.</em></h1>
        <p className="page-lead">讃岐うどんから郷土料理、地元の食堂まで。四国の食を、料理の背景とお店の情報の両方から探すためのディレクトリです。</p>
        <div className="food-intro-band">
          <div>
            <span className="feature-kicker">LOCAL FOOD, LOCAL STORIES.</span>
            <h2>A place is best understood <em>through its food.</em></h2>
          </div>
          <p>営業時間、アクセス、駐車場、注文方法など、旅先で役立つ情報もひとつずつ確認しながら掲載していきます。</p>
        </div>
        <FoodDirectory />
      </div>
    </main>
  );
}