export type RestaurantMenuItem = {
  id: string;
  name: string;
  description: string;
  priceYen: number;
  category: string;
};

export type Restaurant = {
  slug: string;
  name: string;
  englishName: string;
  prefecture: string;
  area: string;
  category: string;
  description: string;
  image: string;
  imageNote: string;
  imageCredit: string;
  imageSourceUrl: string;
  address: string;
  phone: string;
  officialUrl: string;
  menuUrl: string;
  instagramUrl: string;
  mapUrl: string;
  hours: string[];
  closed: string;
  parking: string;
  seats: string;
  reservation: string;
  menu: RestaurantMenuItem[];
  tags: string[];
  lastVerified: string;
  editorialStatus: "official-info-reviewed" | "field-review-pending";
};

export const restaurants: Restaurant[] = [
  {
    slug: "yamadaya",
    name: "うどん本陣 山田家 讃岐本店",
    englishName: "UDON HONJIN YAMADAYA",
    prefecture: "香川",
    area: "高松市牟礼町",
    category: "讃岐うどん",
    description: "約800坪の敷地に広がる歴史ある屋敷と庭園で、讃岐うどんを味わえる高松の老舗。食事と建物、庭の景色をあわせて楽しめる一軒です。",
    image: "https://www.my-kagawa.jp/photo/thumbnail/10000410?v=2b6d9f023dc9b39c73bb1c935fd772be88ddaa78",
    imageNote: "香川県観光協会の公式写真「釜玉うどん」です。山田家の店舗外観・内観や、同店で撮影された料理写真ではありません。",
    imageCredit: "写真提供：（公社）香川県観光協会",
    imageSourceUrl: "https://www.my-kagawa.jp/photo/10000410",
    address: "〒761-0121 香川県高松市牟礼町牟礼3186",
    phone: "087-845-6522",
    officialUrl: "https://yamada-ya.com/honten.html",
    menuUrl: "https://yamada-ya.com/oshinagaki.html",
    instagramUrl: "https://www.instagram.com/yamadaya_honten/",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=うどん本陣+山田家+讃岐本店",
    hours: [
      "月・火・木・金：11:00〜15:00（L.O. 14:50）／17:00〜20:00（L.O. 19:50）",
      "土・日・祝・正月・お盆・大型連休など：10:00〜20:00（L.O. 19:50）",
      "12月31日：15:00まで（公式案内）"
    ],
    closed: "毎週水曜日（祝日の場合は翌日。正月・GW・お盆などの大型連休を除く）",
    parking: "160台",
    seats: "300席以上。本館約90席、離れ約170席、庭園席約30席など。",
    reservation: "当日の予約・席のみの予約は不可。来店順の案内で、受付は店頭発券。ホームページ・EPARKからの予約や順番受付には対応していません。営業日や繁忙期の運用は公式案内を確認してください。",
    menu: [
      { id: "kama-bukkake", name: "登録商標 釜ぶっかけ", description: "釜から揚げたての麺に、つけ出汁を豪快にかけて味わう山田家の看板メニュー。", priceYen: 760, category: "温かい" },
      { id: "zaru-bukkake", name: "ざるぶっかけ", description: "冷水で締めた麺のコシと喉越しを楽しむ、冷たいぶっかけうどん。", priceYen: 760, category: "冷たい" },
      { id: "set-meal", name: "釜（ざる）ぶっかけ定食", description: "釜ぶっかけまたはざるぶっかけに、天ぷら盛合せと穴子の押し寿しを組み合わせた定食。", priceYen: 1550, category: "定食" }
    ],
    tags: ["讃岐うどん", "歴史ある建物", "庭園", "家族旅行", "車での訪問"],
    lastVerified: "2026-12-20",
    editorialStatus: "field-review-pending"
  }
];