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
          <p>徳島・愛媛の写真は、利用規約に従い公開後の使用報告が必要です。報告・成果物の提出が未完了の場合は、サイト運営者が公開後に対応してください。</p>
        </div>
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
        <p className="photo-credits-disclaimer">高知県の「四万十川」「カツオのタタキ」は、掲載予定の公式素材に事前申請が必要なため、許諾取得後に差し替えます。現在は未許諾写真を掲載せず、画像待ちの表示にしています。</p>
      </div>
    </main>
  );
}