import type { Metadata } from "next";
import { photoCredits } from "../../data/photoCredits";

export const metadata: Metadata = {
  title: "Photo Credits & Usage Notes | THE LAST FRONTIER SHIKOKU",
  description: "THE LAST FRONTIER SHIKOKUで使用する、四国各地の公式観光フォトライブラリー写真の出典と利用条件。"
};

export default function PhotoCreditsPage() {
  return (
    <main className="listing-page photo-credits-page">
      <div className="section-wrap">
        <div className="section-label">EDITORIAL POLICY / IMAGE SOURCES</div>
        <h1 className="page-title">Photo <em>credits.</em></h1>
        <p className="page-lead">本サイトの写真は、四国の自治体・観光協会・地域観光団体が公開する公式フォトライブラリーを中心に選定しています。各写真の出典と利用条件を確認し、撮影場所の取り違えや、実際の店舗写真と誤認される表現を避けるため、必要な注記を併記しています。</p>
        <div className="photo-policy-panel">
          <h2>How we use official photographs.</h2>
          <p>写真は各提供元が定める観光PR用途の範囲でのみ使用します。販売、再配布、画像素材としての再提供は行いません。許可が必要な素材は、承認前には掲載しません。トリミングは表示領域に合わせた必要最小限にとどめます。</p>
          <p>徳島の素材は掲載ページURLの報告、愛媛の素材は成果物の提出など、提供元の規約に応じた事後手続きが必要です。公開・更新後も、掲載先URLや成果物の提出状況を運営者が管理してください。</p>
        </div>
        <section className="original-illustration-panel">
          <div className="section-label">ORIGINAL ARTWORK / EDITORIAL ILLUSTRATIONS</div>
          <h2>Illustrations created for this field guide.</h2>
          <p>下記のイラストは本サイトのために制作したオリジナル図版です。実在する店舗・温泉施設の写真ではなく、料理の種類や地域の風景を説明するためのイメージです。個別施設の外観・内観・実際の提供料理を示すものではありません。</p>
          <div className="original-illustration-grid">
            <figure><img src="/images/illustrations/food-udon.svg" alt="讃岐うどんのオリジナルイラスト"/><figcaption>讃岐うどん / SANUKI UDON</figcaption></figure>
            <figure><img src="/images/illustrations/food-seafood.svg" alt="土佐のカツオ料理のオリジナルイラスト"/><figcaption>土佐のカツオ / TOSA BONITO</figcaption></figure>
            <figure><img src="/images/illustrations/food-cafe.svg" alt="コーヒーとスイーツのオリジナルイラスト"/><figcaption>四国のカフェ / SHIKOKU CAFÉS</figcaption></figure>
            <figure><img src="/images/illustrations/onsen-mountain.svg" alt="山あいの温泉のオリジナルイラスト"/><figcaption>山と渓谷の温泉 / MOUNTAIN ONSEN</figcaption></figure>
            <figure><img src="/images/illustrations/onsen-town.svg" alt="歴史ある温泉街のオリジナルイラスト"/><figcaption>歴史ある温泉街 / ONSEN TOWN</figcaption></figure>
            <figure><img src="/images/illustrations/onsen-coast.svg" alt="海辺の温泉のオリジナルイラスト"/><figcaption>海辺の温泉 / COASTAL ONSEN</figcaption></figure>
          </div>
        </section>
        <div className="photo-credit-list">
          {photoCredits.map((item) => (
            <article className="photo-credit-item" key={item.place}>
              <div className="photo-credit-item-top">
                <span className="eyebrow">{item.status}</span>
                <h2>{item.place}</h2>
              </div>
              <p><strong>{item.photo}</strong> — {item.credit}</p>
              <p>{item.terms}</p>
              <a href={item.source} target="_blank" rel="noreferrer">OPEN OFFICIAL SOURCE ↗</a>
            </article>
          ))}
        </div>
        <p className="photo-credits-disclaimer">高知県観光コンベンション協会のフォトライブラリーは、画像ごとに事前申請・許諾を受けたうえで、指定クレジットの表示と成果品提出が必要です。現在、許諾を得ていない高知県の写真は掲載せず、オリジナルイラストで視覚情報を補っています。</p>
      </div>
    </main>
  );
}