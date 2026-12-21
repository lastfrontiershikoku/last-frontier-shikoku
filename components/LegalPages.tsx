import Link from "next/link";
import type { Metadata } from "next";
import type { Locale } from "../data/messages";
import { SITE_NAME } from "../lib/site";

export type LegalPageKind = "about" | "contact" | "privacy-policy";
type LegalSection = { heading: string; paragraphs: string[]; bullets?: string[] };
type LegalCopy = { eyebrow: string; title: string; lead: string; updated: string; sections: LegalSection[] };
const CONTACT_URL = "https://github.com/lastfrontiershikoku/last-frontier-shikoku/issues/new";

const copy: Record<Locale | "ja", Record<LegalPageKind, LegalCopy>> = {
 ja: {
  about: {
   eyebrow:"ABOUT THE JOURNAL",title:"このサイトについて",
   lead:"THE LAST FRONTIER SHIKOKUは、徳島・香川・愛媛・高知の4県を、食・温泉・自然・文化の視点から紹介する独立系の旅と地域文化のジャーナル。",
   updated:"最終更新日：2026年12月21日",
   sections:[
    {heading:"四国の魅力を、地域ごとに深く知る",paragraphs:["有名な観光名所だけでなく、土地に根付いた料理、温泉地、海や山の風景、町の歴史や暮らしまで。四国を構成する95市町村を旅の入口として、地域の情報を少しずつ集めています。","FOOD DIRECTORY、THE ONSEN ENCYCLOPEDIA、地域ガイド、テーマ別特集を通じて、旅の計画にも、四国を知るための読みものにもなる情報を目指しています。"]},
    {heading:"情報の確認と編集方針",paragraphs:["店舗・施設の所在地、営業時間、料金、利用条件などは、公式サイトや自治体・観光協会などの公開情報を優先して確認します。営業時間や料金は変更されることがあるため、訪問前には掲載先の公式情報もご確認ください。"],bullets:["公式情報と、編集者自身の訪問・体験に基づく感想を区別します。","現地訪問・実食が完了していない掲載先には、FIELD REVIEW PENDINGなどの表示を行い、体験済みのような表現や評価を掲載しません。","確認できない価格やサービス内容を推測で補いません。","写真は提供元の利用条件とクレジット表記を確認し、使用許諾が確認できないものは掲載しません。"]},
    {heading:"情報の訂正について",paragraphs:["掲載情報に誤りや変更を見つけた場合は、CONTACTページからお知らせください。確認のうえ、必要に応じて修正します。"]},
    {heading:"運営について",paragraphs:["運営・編集：THE LAST FRONTIER SHIKOKU。掲載内容や編集方針に関するお問い合わせは、CONTACTページをご利用ください。"]}
   ]
  },
  contact: {
   eyebrow:"CONTACT",title:"お問い合わせ",lead:"掲載情報の訂正、サイトの不具合、取材・掲載に関するご連絡を受け付けています。",updated:"最終更新日：2026年12月21日",
   sections:[
    {heading:"掲載情報の訂正・サイトの不具合",paragraphs:["店舗・施設の営業時間、住所、料金、リンクなどの誤りや、ページ表示・機能の不具合については、下記の公開窓口からお知らせください。","この窓口はGitHubの公開Issueを利用します。投稿内容はインターネット上に公開され、GitHubアカウント名などが表示される場合があります。"]},
    {heading:"取材・掲載・その他のご相談",paragraphs:["取材や情報提供、掲載に関するご相談も、まずは下記の窓口からご連絡ください。内容に応じて確認します。個別の非公開連絡先は、現在サイト上に掲載していません。"]},
    {heading:"投稿時のお願い",paragraphs:["公開Issueには、住所・電話番号・予約番号・決済情報など、公開を望まない個人情報や機密情報を記載しないでください。店舗・施設の公式ページなど、確認に役立つ公開URLを添えていただけると助かります。"]}
   ]
  },
  "privacy-policy": {
   eyebrow:"PRIVACY POLICY",title:"プライバシーポリシー",lead:"THE LAST FRONTIER SHIKOKUにおける情報の取り扱いについて説明します。",updated:"最終更新日：2026年12月21日",
   sections:[
    {heading:"1. 基本方針",paragraphs:["本サイトは、閲覧者のプライバシーに配慮し、必要な範囲で情報を取り扱います。現行サイトには会員登録機能や、氏名・メールアドレス等を送信する独自のお問い合わせフォームは設けていません。"]},
    {heading:"2. ブラウザ内への保存（お気に入り機能）",paragraphs:["飲食店ページのお気に入り機能では、保存した掲載先の識別情報を、閲覧者の端末・ブラウザ内のlocalStorageに保存します。保存内容はお気に入り機能の表示に利用するもので、本サイトのサーバーへ送信する仕組みではありません。","保存内容を削除するには、ブラウザのサイトデータ・閲覧データから本サイトの保存データを削除してください。localStorageの利用可否はブラウザの設定に依存します。"]},
    {heading:"3. Cookieおよびアクセス解析",paragraphs:["現行のサイトコードでは、Google Analytics等のアクセス解析タグや広告配信タグを導入していません。また、お気に入り機能はCookieではなくlocalStorageを使用します。今後、アクセス解析・広告配信などの外部サービスを導入する場合は、本ページに利用目的や提供先等を追記します。"]},
    {heading:"4. 外部サービス・埋め込みコンテンツ",paragraphs:["一部の店舗ページではInstagramの投稿を埋め込み、一部の地図表示ではGoogle Mapsをiframeで読み込みます。これらのコンテンツを含むページを閲覧すると、各サービス提供者にIPアドレス、ブラウザ情報、閲覧ページ等が送信される場合があります。各サービスでの情報の取り扱いは、それぞれのプライバシーポリシーをご確認ください。"]},
    {heading:"5. サーバー・外部リンク",paragraphs:["本サイトはVercelのホスティング基盤を利用しています。サイトの配信・保護・障害対応のため、ホスティング事業者側でアクセスログ等が取り扱われる場合があります。Vercelにおける情報の取り扱いは、同社のプライバシーポリシーをご確認ください。","本サイトから外部の公式サイト、SNS、地図サービス等へ移動した場合、移動先サイトのプライバシーポリシーおよび利用条件が適用されます。"]},
    {heading:"6. お問い合わせ時の情報",paragraphs:["本サイトの訂正・不具合窓口にはGitHubの公開Issueを利用しています。投稿した内容は公開され、GitHubのアカウント情報などが表示される場合があります。非公開にしたい個人情報や機密情報は投稿しないでください。GitHubでの情報の取り扱いは、GitHubのプライバシーに関する説明をご確認ください。"]},
    {heading:"7. 口コミ・写真投稿",paragraphs:["口コミ投稿では表示名、訪問月、カテゴリ別評価、本文、任意のアドバイスと写真を保存します。会員登録やメールアドレスは必要ありません。投稿は運営側で確認し、承認された内容のみ公開します。","写真は1投稿につき最大20枚です。JPEG・PNG・WebPはブラウザー上でWebPに変換し、GPS位置情報などのメタデータを除去してから保存します。1枚あたりの保存上限は2MBです。","不正投稿の抑止に、IPアドレスを秘密のソルトでハッシュ化し、24時間の投稿回数制限に利用します。元のIPアドレスは口コミレコードに保存しません。"]},\n    {heading:"8. 本ポリシーの変更",paragraphs:["機能や利用サービスの変更に応じて、本ポリシーを改定する場合があります。変更後の内容は本ページに掲載した時点から適用します。"]}
   ]
  }
 },
 en: {
  about: {
   eyebrow:"ABOUT THE JOURNAL",title:"About this journal",lead:"THE LAST FRONTIER SHIKOKU is an independent travel and regional-culture journal exploring Tokushima, Kagawa, Ehime and Kochi through food, onsen, nature and local culture.",updated:"Last updated: December 21, 2026",
   sections:[
    {heading:"A deeper guide to Shikoku",paragraphs:["Beyond headline attractions, we document regional food, hot-spring destinations, coastlines, mountains, local history and everyday culture. The island's 95 municipalities provide a starting point for discovering the character of each area.","Our Food Directory, Onsen Encyclopedia, regional guides and thematic field notes are designed to help readers plan a trip and learn about Shikoku before they travel."]},
    {heading:"Research and editorial standards",paragraphs:["We prioritise information published by official businesses, facilities, municipalities and tourism organisations. Opening hours, prices and access conditions can change; check the relevant official source before travelling."],bullets:["Official information is kept distinct from first-hand visits and personal experience.","Listings not yet visited or reviewed in person are marked FIELD REVIEW PENDING and are not presented as first-hand reviews.","Unverified prices or services are not estimated.","Images are used only after checking the provider's usage conditions and attribution requirements."]},
    {heading:"Corrections",paragraphs:["Please use the CONTACT page to report inaccurate or outdated information. We review reports and update listings when appropriate."]},
    {heading:"Publisher",paragraphs:["Editorial publisher: THE LAST FRONTIER SHIKOKU. For questions about listings or editorial standards, please use the CONTACT page."]}
   ]
  },
  contact: {
   eyebrow:"CONTACT",title:"Contact",lead:"We welcome corrections to listings, reports of site issues, and enquiries about editorial coverage or information contributions.",updated:"Last updated: December 21, 2026",
   sections:[
    {heading:"Corrections and technical issues",paragraphs:["Please use the public channel below to report incorrect or changed opening hours, addresses, prices, links, page display problems or other site issues.","The channel uses public GitHub Issues. Submissions are publicly visible on the internet and may display your GitHub username."]},
    {heading:"Editorial and other enquiries",paragraphs:["For editorial, research, or listing enquiries, you may also start a conversation through the channel below. We will review the details as appropriate. A private email address is not currently published on this site."]},
    {heading:"Please do not post private information",paragraphs:["Do not include personal addresses, phone numbers, booking references, payment details or confidential information in a public issue. Public links to official business or facility information are helpful."]}
   ]
  },
  "privacy-policy": {
   eyebrow:"PRIVACY POLICY",title:"Privacy policy",lead:"This page explains how THE LAST FRONTIER SHIKOKU handles information when you use this website.",updated:"Last updated: December 21, 2026",
   sections:[
    {heading:"1. General",paragraphs:["We aim to handle information responsibly and only as needed to operate this site. The site does not require account registration or collect email addresses. Community reviews do collect a display name, visit month, ratings, review text, optional tips and photos."]},
    {heading:"2. Browser storage and saved places",paragraphs:["The restaurant-favourites feature stores identifiers for saved listings in localStorage in your own browser. This information is used to display your saved places and is not sent to our website server by that feature.","You can remove this information by clearing this site's stored data in your browser. Availability of localStorage depends on your browser settings."]},
    {heading:"3. Cookies and analytics",paragraphs:["The current site code does not include Google Analytics or advertising tags. The favourites feature uses localStorage rather than cookies. If analytics, advertising or other external services are added in the future, this policy will be updated to explain their purpose and providers."]},
    {heading:"4. Third-party embeds",paragraphs:["Some restaurant pages embed Instagram posts, and some map panels load Google Maps in an iframe. When you view a page containing this content, the relevant provider may receive information such as your IP address, browser details and the page being viewed. Please review the providers' privacy policies for details."]},
    {heading:"5. Hosting and external links",paragraphs:["This website is hosted on Vercel. The hosting provider may process access logs and related technical information to deliver, secure and troubleshoot the service. Please see Vercel's privacy policy for its handling of information.","When you follow a link to an external business website, social network, map or other service, that provider's privacy policy and terms apply."]},
    {heading:"6. Contact submissions",paragraphs:["Our correction and technical-issue channel uses public GitHub Issues. Submissions are public and may display account information. Do not post private or confidential information. Please see GitHub's privacy statement for information about its handling of data."]},
    {heading:"7. Community reviews and photo uploads",paragraphs:["When a visitor submits a review, we store a display name, visit month, category-specific ratings, review text, optional tips and uploaded photos. Account registration and email addresses are not required. Reviews are checked by the site operator before publication; only approved submissions are public.","A review may include up to 20 photos. JPEG, PNG and WebP images are converted in the browser to WebP files of up to 2 MB each, with embedded metadata such as GPS coordinates removed before upload.","To reduce abuse, the originating IP address is hashed with a secret salt and used only for a 24-hour submission limit. The raw IP address is not stored in review records."]},\n    {heading:"8. Changes to this policy",paragraphs:["We may update this policy when site features or service providers change. Revisions take effect when posted on this page."]}
   ]
  }
 },
 ko: {
  about: {
   eyebrow:"ABOUT THE JOURNAL",title:"사이트 소개",lead:"THE LAST FRONTIER SHIKOKU는 도쿠시마·가가와·에히메·고치 4개 현을 음식, 온천, 자연, 지역 문화의 관점에서 소개하는 독립 여행·지역 문화 저널입니다.",updated:"최종 업데이트: 2026년 12월 21일",
   sections:[
    {heading:"시코쿠를 지역별로 깊이 알아보기",paragraphs:["유명 관광지만이 아니라 지역 음식, 온천 지역, 해안과 산의 풍경, 마을의 역사와 생활 문화까지 기록합니다. 시코쿠의 95개 시정촌을 각 지역을 발견하는 출발점으로 삼습니다.","FOOD DIRECTORY, THE ONSEN ENCYCLOPEDIA, 지역 가이드와 테마 특집을 통해 여행 계획에 도움이 되고 시코쿠를 미리 알아볼 수 있는 정보를 제공합니다."]},
    {heading:"정보 확인과 편집 원칙",paragraphs:["영업 정보와 시설 안내는 사업자·시설·지자체·관광 기관의 공식 공개 정보를 우선하여 확인합니다. 영업시간, 요금, 교통 조건은 변경될 수 있으므로 방문 전에 공식 정보를 확인해 주세요."],bullets:["공식 정보와 직접 방문·체험을 바탕으로 한 의견을 구분합니다.","직접 방문하거나 취재하지 않은 곳은 FIELD REVIEW PENDING으로 표시하며, 실제 방문 후기처럼 소개하지 않습니다.","확인되지 않은 가격이나 서비스를 추정하여 기재하지 않습니다.","사진은 제공처의 이용 조건과 출처 표기 요건을 확인한 뒤 사용합니다."]},
    {heading:"정보 정정",paragraphs:["게시된 정보가 잘못되었거나 변경된 경우 CONTACT 페이지를 통해 알려 주세요. 내용을 확인한 뒤 필요에 따라 수정합니다."]},
    {heading:"운영",paragraphs:["운영·편집: THE LAST FRONTIER SHIKOKU. 게시 내용과 편집 원칙에 관한 문의는 CONTACT 페이지를 이용해 주세요."]}
   ]
  },
  contact: {
   eyebrow:"CONTACT",title:"문의하기",lead:"장소 정보 정정, 사이트 오류 신고, 취재 및 정보 제공에 관한 문의를 받고 있습니다.",updated:"최종 업데이트: 2026년 12월 21일",
   sections:[
    {heading:"정보 정정 및 사이트 오류",paragraphs:["영업시간, 주소, 요금, 링크의 오류나 변경 사항, 페이지 표시 및 기능 문제는 아래 공개 창구를 통해 알려 주세요.","이 창구는 GitHub 공개 Issue를 사용합니다. 게시 내용은 인터넷에 공개되며 GitHub 사용자 이름 등이 표시될 수 있습니다."]},
    {heading:"취재·게재 및 기타 문의",paragraphs:["취재, 정보 제공, 게재 관련 문의도 아래 창구에서 시작할 수 있습니다. 내용에 따라 확인하겠습니다. 현재 사이트에는 비공개 이메일 주소를 게시하지 않았습니다."]},
    {heading:"개인정보를 게시하지 마세요",paragraphs:["공개 Issue에는 개인 주소·전화번호·예약번호·결제정보 등 공개를 원하지 않는 개인정보나 기밀정보를 적지 마세요. 확인에 도움이 되는 공식 업체·시설 페이지 링크를 함께 보내 주시면 좋습니다."]}
   ]
  },
  "privacy-policy": {
   eyebrow:"PRIVACY POLICY",title:"개인정보 처리방침",lead:"THE LAST FRONTIER SHIKOKU 웹사이트 이용 시 정보 처리에 관한 안내입니다.",updated:"최종 업데이트: 2026년 12월 21일",
   sections:[
    {heading:"1. 기본 방침",paragraphs:["본 사이트는 개인정보를 배려하며 사이트 운영에 필요한 범위에서 정보를 처리합니다. 회원가입이나 이메일 주소 수집은 필요하지 않습니다. 커뮤니티 후기 기능에서는 표시 이름, 방문 월, 평가, 후기 본문, 선택 팁과 사진을 저장합니다."]},
    {heading:"2. 브라우저 저장 및 즐겨찾기",paragraphs:["음식점 즐겨찾기 기능은 저장한 목록의 식별 정보를 이용자의 브라우저 localStorage에 저장합니다. 이 정보는 즐겨찾기 표시를 위한 것이며 해당 기능을 통해 본 사이트 서버로 전송되지 않습니다.","브라우저의 사이트 데이터 또는 방문 기록 설정에서 본 사이트의 저장 데이터를 삭제할 수 있습니다. localStorage 사용 가능 여부는 브라우저 설정에 따라 달라집니다."]},
    {heading:"3. 쿠키 및 접속 분석",paragraphs:["현재 사이트 코드에는 Google Analytics 등 접속 분석 태그나 광고 태그가 포함되어 있지 않습니다. 즐겨찾기 기능은 쿠키가 아닌 localStorage를 사용합니다. 앞으로 분석·광고 등 외부 서비스를 도입하면 목적과 제공업체를 이 페이지에 추가합니다."]},
    {heading:"4. 외부 서비스 및 삽입 콘텐츠",paragraphs:["일부 음식점 페이지에는 Instagram 게시물이 삽입되어 있고, 일부 지도는 iframe으로 Google Maps를 불러옵니다. 해당 콘텐츠가 포함된 페이지를 열면 서비스 제공업체에 IP 주소, 브라우저 정보, 열람 페이지 등이 전송될 수 있습니다. 자세한 내용은 각 제공업체의 개인정보 처리방침을 확인해 주세요."]},
    {heading:"5. 호스팅 및 외부 링크",paragraphs:["본 사이트는 Vercel의 호스팅 환경을 사용합니다. 사이트 제공·보안·장애 대응을 위해 호스팅 사업자가 접속 로그 등 기술 정보를 처리할 수 있습니다. 자세한 내용은 Vercel 개인정보 처리방침을 확인해 주세요.","외부 업체의 공식 홈페이지, SNS, 지도 서비스 등으로 이동하면 해당 서비스의 개인정보 처리방침과 이용 조건이 적용됩니다."]},
    {heading:"6. 문의 시 정보",paragraphs:["정보 정정 및 기술 문제 신고에는 GitHub 공개 Issue를 이용합니다. 게시 내용은 공개되며 GitHub 계정 정보가 표시될 수 있습니다. 개인 또는 기밀 정보는 게시하지 마세요. GitHub의 정보 처리에 대해서는 GitHub 개인정보 안내를 확인해 주세요."]},
    {heading:"7. 커뮤니티 후기 및 사진 업로드",paragraphs:["후기를 등록하면 표시 이름, 방문 월, 카테고리별 평가, 후기 본문, 선택한 팁과 사진을 저장합니다. 회원가입이나 이메일 주소는 필요하지 않습니다. 운영자가 확인한 뒤 승인된 후기만 공개합니다.","후기당 사진은 최대 20장입니다. JPEG·PNG·WebP 이미지는 브라우저에서 WebP로 변환하고 GPS 좌표 등 메타데이터를 제거한 뒤 업로드합니다. 사진 한 장의 저장 용량은 최대 2MB입니다.","부정 등록을 줄이기 위해 접속 IP 주소는 비밀 솔트로 해시 처리하여 24시간 등록 횟수 제한에만 사용합니다. 원본 IP 주소는 후기 레코드에 저장하지 않습니다."]},\n    {heading:"8. 방침 변경",paragraphs:["사이트 기능이나 이용 서비스가 변경되는 경우 본 방침을 개정할 수 있습니다. 변경 내용은 이 페이지에 게시한 시점부터 적용됩니다."]}
   ]
  }
 }
};

const pagePath = (kind: LegalPageKind) => kind === "privacy-policy" ? "/privacy-policy" : "/" + kind;
export function getLegalMetadata(kind: LegalPageKind, locale: Locale | "ja"): Metadata {
 const item = copy[locale][kind];
 const path = pagePath(kind);
 return {
  title: item.title + " | " + SITE_NAME,
  description: item.lead,
  alternates: { canonical: locale === "ja" ? path : "/" + locale + path, languages: { ja: path, en: "/en" + path, ko: "/ko" + path } },
  openGraph: { title: item.title, description: item.lead, type: "website" }
 };
}

export default function LegalPage({ kind, locale = "ja" }: { kind: LegalPageKind; locale?: Locale | "ja" }) {
 const item = copy[locale][kind];
 const homePath = locale === "ja" ? "/" : "/" + locale;
 const contactPath = locale === "ja" ? "/contact" : "/" + locale + "/contact";
 const isContact = kind === "contact";
 const isPrivacy = kind === "privacy-policy";
 return (
  <main className="listing-page legal-page">
   <div className="section-wrap">
    <div className="legal-breadcrumb"><Link href={homePath}>HOME</Link><span>/</span><span>{item.eyebrow}</span></div>
    <div className="section-label">{item.eyebrow}</div>
    <h1 className="page-title">{item.title}</h1>
    <p className="page-lead legal-lead">{item.lead}</p>
    <p className="legal-updated">{item.updated}</p>
    <div className="legal-content">
     {item.sections.map(section => (
      <section className="legal-section" key={section.heading}>
       <h2>{section.heading}</h2>
       {section.paragraphs.map((paragraph,index)=><p key={index}>{paragraph}</p>)}
       {section.bullets && <ul>{section.bullets.map(bullet=><li key={bullet}>{bullet}</li>)}</ul>}
      </section>
     ))}
     {isContact && <div className="legal-action">
      <span className="section-label">PUBLIC CONTACT CHANNEL</span>
      <a href={CONTACT_URL} target="_blank" rel="noreferrer">
       {locale === "ja" ? "GitHubでお問い合わせ・情報訂正を送る" : locale === "en" ? "Open the contact and corrections channel on GitHub" : "GitHub 문의 및 정보 정정 창구 열기"} <b>↗</b>
      </a>
      <small>{locale === "ja" ? "公開Issueとして投稿されます。非公開情報は記載しないでください。" : locale === "en" ? "Submissions are public issues. Do not include private information." : "공개 Issue로 등록됩니다. 비공개 정보는 입력하지 마세요."}</small>
     </div>}
     {isPrivacy && <div className="legal-external-links">
      <span className="section-label">SERVICE PRIVACY INFORMATION</span>
      <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noreferrer">Vercel Privacy Policy ↗</a>
      <a href="https://privacycenter.instagram.com/policy/" target="_blank" rel="noreferrer">Instagram Privacy Policy ↗</a>
      <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Google Privacy Policy ↗</a>
      <a href="https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement" target="_blank" rel="noreferrer">GitHub Privacy Statement ↗</a>
     </div>}
    </div>
    {!isContact && <div className="legal-contact-note"><Link href={contactPath}>{locale === "ja" ? "お問い合わせ・情報の訂正はこちら" : locale === "en" ? "Contact us or report a correction" : "문의 및 정보 정정하기"} ↗</Link></div>}
   </div>
  </main>
 );
}
