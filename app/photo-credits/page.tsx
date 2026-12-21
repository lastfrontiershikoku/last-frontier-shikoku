import type { Metadata } from "next";
import { photoCredits } from "../../data/photoCredits";

export const metadata: Metadata = {
  title: "Photo Credits & Usage Notes | THE LAST FRONTIER SHIKOKU",
  description: "THE LAST FRONTIER SHIKOKUの写真出典、公式観光フォトライブラリー、PAKUTASO、Wikimedia Commonsの利用条件。"
};

export default function PhotoCreditsPage() {
  return (
    <main className="listing-page photo-credits-page">
      <div className="section-wrap">
        <div className="section-label">EDITORIAL POLICY / IMAGE SOURCES</div>
        <h1 className="page-title">Photo <em>credits.</em></h1>
        <p className="page-lead">本サイトでは、四国の自治体・観光協会・地域観光団体の公式写真に加え、商用利用条件が明示されたPAKUTASOのフリー写真素材、Wikimedia CommonsのCC0写真を使用しています。写真ごとに出典・利用条件を確認し、実際の店舗や温泉施設で撮影した写真と誤認されないよう、イメージ写真には注記を付けています。</p>
        <div className="photo-policy-panel">
          <h2>How we use photographs & image resources.</h2>
          <p>自治体・観光協会の公式写真は、各提供元が定める観光PR用途・クレジット表記・報告手続きの範囲で使用します。PAKUTASOの写真素材は同サイトの利用規約に従い、個人・商用利用の範囲で掲載します。写真素材そのものの販売・再配布は行いません。Wikimedia CommonsのCC0素材は、公開されたライセンス条件に従って利用します。</p>
          <p>店舗・温泉施設の写真が未確認の場合は、汎用の料理・温泉写真をイメージとして使用し、特定の店舗や施設の写真ではないことを明記します。公式写真のトリミングは表示領域に合わせた必要最小限にとどめます。</p>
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
              <a href={item.source} target="_blank" rel="noreferrer">OPEN SOURCE & LICENSE ↗</a>
            </article>
          ))}
        </div>
        <p className="photo-credits-disclaimer">高知県観光コンベンション協会のフォトライブラリーは、画像ごとに事前申請・許諾を受けたうえで、指定クレジットの表示と成果品提出が必要です。現在、許諾を得ていない高知県の写真は掲載せず、オリジナルイラストで視覚情報を補っています。</p>
      </div>
    </main>
  );
}