export type RestaurantMenuItem = {
  id: string;
  name: string;
  description: string;
  priceYen?: number;
  category: string;
};

export type InstagramPost = { url: string; caption: string };
export type UdonProfile = { noodle: string; broth: string; tempura: string; sides: string };
export type VenueType = "restaurant" | "cafe" | "food-experience";

export type Restaurant = {
  venueType?: VenueType;
  features?: string[];
  instagramPosts?: InstagramPost[];
  udonProfile?: UdonProfile;
  slug: string;
  name: string;
  englishName: string;
  prefecture: string;
  area: string;
  category: string;
  foodGroup: string;
  description: string;
  signatureDishes: string[];
  image: string;
  imageNote: string;
  imageCredit: string;
  imageSourceUrl: string;
  address: string;
  phone: string;
  officialUrl: string;
  officialInfoUrl: string;
  menuUrl: string;
  instagramUrl: string;
  mapUrl: string;
  hours: string[];
  closed: string;
  parking: string;
  seats: string;
  reservation: string;
  access: string;
  priceGuide: string;
  menu: RestaurantMenuItem[];
  tags: string[];
  lastVerified: string;
  editorialStatus: "official-info-reviewed" | "field-review-pending";
};

const baseRestaurants: Restaurant[] = [
  {
    slug: "yamadaya",
    name: "うどん本陣 山田家 讃岐本店",
    englishName: "UDON HONJIN YAMADAYA",
    prefecture: "香川",
    area: "高松市牟礼町",
    category: "讃岐うどん",
    foodGroup: "うどん・麺料理",
    description: "約800坪の敷地に広がる歴史ある屋敷と庭園で、讃岐うどんを味わえる高松の老舗。食事と建物、庭の景色をあわせて楽しめる一軒です。",
    signatureDishes: ["釜ぶっかけ", "ざるぶっかけ", "釜（ざる）ぶっかけ定食"],
    image: "https://www.my-kagawa.jp/photo/thumbnail/10000410?v=2b6d9f023dc9b39c73bb1c935fd772be88ddaa78",
    imageNote: "香川県観光協会の公式写真「釜玉うどん」です。山田家の店舗外観・内観や、同店で撮影された料理写真ではありません。",
    imageCredit: "写真提供：（公社）香川県観光協会",
    imageSourceUrl: "https://www.my-kagawa.jp/photo/10000410",
    address: "〒761-0121 香川県高松市牟礼町牟礼3186",
    phone: "087-845-6522",
    officialUrl: "https://yamada-ya.com/honten.html",
    officialInfoUrl: "https://yamada-ya.com/honten.html",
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
    reservation: "当日の予約・席のみの予約は不可。来店順の案内で、受付は店頭発券。ホームページ・EPARKからの予約や順番受付には対応していません。",
    access: "高松市牟礼町。詳細な公共交通・車での経路は公式案内で確認してください。",
    priceGuide: "公式お品書き掲載の価格を参照。季節・改定等で変更される場合があります。",
    menu: [
      { id: "kama-bukkake", name: "登録商標 釜ぶっかけ", description: "釜から揚げたての麺に、つけ出汁を豪快にかけて味わう山田家の看板メニュー。", priceYen: 760, category: "温かい" },
      { id: "zaru-bukkake", name: "ざるぶっかけ", description: "冷水で締めた麺のコシと喉越しを楽しむ、冷たいぶっかけうどん。", priceYen: 760, category: "冷たい" },
      { id: "set-meal", name: "釜（ざる）ぶっかけ定食", description: "釜ぶっかけまたはざるぶっかけに、天ぷら盛合せと穴子の押し寿しを組み合わせた定食。", priceYen: 1550, category: "定食" }
    ],
    tags: ["讃岐うどん", "歴史ある建物", "庭園", "高松", "香川グルメ"],
    lastVerified: "2026-12-20",
    editorialStatus: "field-review-pending"
  },
  {
    slug: "awa-no-irodori-bizan",
    name: "阿波の彩り びざん",
    englishName: "AWA NO IRODORI BIZAN",
    prefecture: "徳島",
    area: "徳島市・徳島駅前",
    category: "阿波郷土料理",
    foodGroup: "郷土料理・会席",
    description: "徳島駅から徒歩1分、ホテルサンルート徳島2階にある和食店。徳島の食材や郷土の味を、半個室を中心とした落ち着いた空間で楽しめます。",
    signatureDishes: ["阿波尾鶏", "鳴門鯛", "阿波の旬の食材を使った会席料理"],
    image: "",
    imageNote: "店舗写真の掲載許諾が確認できていないため、公式写真の使用確認後に追加します。",
    imageCredit: "",
    imageSourceUrl: "",
    address: "〒770-0834 徳島県徳島市元町1丁目5-1 ホテルサンルート徳島・名店街ビル2F",
    phone: "0120-307-492",
    officialUrl: "https://man-nen.co.jp/bizan/",
    officialInfoUrl: "https://man-nen.co.jp/bizan/info/",
    menuUrl: "https://man-nen.co.jp/bizan/",
    instagramUrl: "",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=阿波の彩り+びざん+徳島市元町1-5-1",
    hours: ["ランチ：11:00〜14:30（L.O. 14:00）", "ディナー：17:00〜22:00（料理L.O. 21:15・飲物L.O. 21:30）"],
    closed: "店休日は公式休日カレンダーで案内。変更あり。",
    parking: "提携駐車場あり（駅前モータープール。詳細は公式案内を確認）",
    seats: "卓席10卓。掘りごたつ半個室6室を含む全席半個室。",
    reservation: "電話・公式案内から予約可能。",
    access: "JR徳島駅から徒歩約1分。",
    priceGuide: "メニュー・コースにより異なります。最新価格は公式メニューをご確認ください。",
    menu: [],
    tags: ["阿波尾鶏", "鳴門鯛", "徳島駅前", "和食", "会席料理"],
    lastVerified: "2026-12-20",
    editorialStatus: "field-review-pending"
  },
  {
    slug: "ikkou-akitamachi",
    name: "一鴻 秋田町本店",
    englishName: "IKKOU AKITAMACHI",
    prefecture: "徳島",
    area: "徳島市・秋田町",
    category: "骨付き阿波尾鶏",
    foodGroup: "鶏料理",
    description: "徳島の繁華街・秋田町にある、骨付き阿波尾鶏を看板に掲げる鶏料理店。阿波尾鶏のほか、阿波牛や徳島の旬野菜を使った料理も公式メニューで紹介されています。",
    signatureDishes: ["骨付き阿波尾鶏", "阿波尾鶏のよだれ鶏", "阿波尾鶏すき焼き"],
    image: "",
    imageNote: "公式サイトに店舗写真・料理写真はありますが、転載許諾の確認ができていないため、写真の直接掲載は控えています。",
    imageCredit: "",
    imageSourceUrl: "",
    address: "〒770-0918 徳島県徳島市紺屋町5番地 ACTY21 1F",
    phone: "088-623-2311",
    officialUrl: "https://www.i-kko.com/honten",
    officialInfoUrl: "https://www.i-kko.com/honten",
    menuUrl: "https://www.i-kko.com/honten",
    instagramUrl: "https://www.instagram.com/ikkou_akitamachi/",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=一鴻+秋田町本店+徳島市紺屋町5",
    hours: ["月〜土：17:00〜24:00", "日・祝：17:00〜23:00"],
    closed: "基本無休（元旦休業の場合あり。臨時休業は公式案内を確認）",
    parking: "なし",
    seats: "個室・半個室・カウンター・テーブル席あり。",
    reservation: "公式サイトから予約ページへ案内があります。",
    access: "徳島市の繁華街・秋田町。ACTY21 1F。",
    priceGuide: "メニュー・コースにより異なります。最新価格は公式メニューをご確認ください。",
    menu: [],
    tags: ["阿波尾鶏", "骨付き鶏", "徳島グルメ", "地鶏", "居酒屋"],
    lastVerified: "2026-12-20",
    editorialStatus: "field-review-pending"
  },
  {
    slug: "toritotai-naruto",
    name: "とりとたい 鳴門店",
    englishName: "TORITOTAI NARUTO",
    prefecture: "徳島",
    area: "鳴門市・大桑島",
    category: "鯛×鶏白湯ラーメン",
    foodGroup: "麺・ラーメン",
    description: "鳴門鯛と鶏の旨みを組み合わせた鯛鶏白湯ラーメンを提供する店。鳴門市公式観光サイトでは、高速鳴門バス停近くの店舗として案内されています。",
    signatureDishes: ["とりとたいラーメン", "鶏白湯ラーメン", "徳島県産しらす丼"],
    image: "",
    imageNote: "店舗写真の掲載許諾が確認できていないため、公式写真の使用確認後に追加します。",
    imageCredit: "",
    imageSourceUrl: "",
    address: "〒772-0011 徳島県鳴門市撫養町大桑島濘岩浜48-60",
    phone: "088-624-8185",
    officialUrl: "https://www.instagram.com/toritotai_naruto/",
    officialInfoUrl: "https://naruto-tourism.jp/jp/spot/17804",
    menuUrl: "https://www.instagram.com/toritotai_naruto/",
    instagramUrl: "https://www.instagram.com/toritotai_naruto/",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=とりとたい+鳴門店",
    hours: ["月〜金：11:00〜15:30／17:00〜20:00（L.O. 19:30）", "土日：11:00〜20:00（L.O. 19:30）"],
    closed: "麺がなくなり次第終了。定休日は公式観光案内に記載なし。訪問前に公式SNSで確認してください。",
    parking: "公式観光案内に記載なし。",
    seats: "公式観光案内に記載なし。",
    reservation: "公式観光案内に記載なし。",
    access: "徳島バス「高速鳴門」バス停前。JR鳴門駅から車で約4分、徒歩約15分。",
    priceGuide: "メニューにより異なります。最新価格は公式SNS・店頭でご確認ください。",
    menu: [],
    tags: ["鳴門鯛", "鶏白湯", "ラーメン", "鳴門グルメ"],
    lastVerified: "2026-12-20",
    editorialStatus: "field-review-pending"
  },
  {
    slug: "ikkaku-marugame",
    name: "骨付鳥 一鶴 丸亀本店",
    englishName: "IKKAKU MARUGAME HEAD STORE",
    prefecture: "香川",
    area: "丸亀市・浜町",
    category: "骨付鳥",
    foodGroup: "鶏料理",
    description: "丸亀発祥のご当地グルメ「骨付鳥」を代表する専門店。親どり・ひなどりの2種類を、焼きたての一皿で味わえます。",
    signatureDishes: ["おやどり", "ひなどり"],
    image: "https://www.my-kagawa.jp/photo/thumbnail/10003311?v=f84726490eded251b3d232076c5293378ec66b92",
    imageNote: "香川県観光協会の公式フォト「骨付鳥」です。一鶴の店舗・提供料理を撮影した写真ではなく、香川県のご当地料理のイメージ写真です。",
    imageCredit: "写真提供：（公社）香川県観光協会",
    imageSourceUrl: "https://www.my-kagawa.jp/photo/10003311",
    address: "〒763-0022 香川県丸亀市浜町317",
    phone: "0877-22-9111",
    officialUrl: "https://www.ikkaku.co.jp/honten/info.html",
    officialInfoUrl: "https://www.ikkaku.co.jp/honten/info.html",
    menuUrl: "https://www.ikkaku.co.jp/",
    instagramUrl: "",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=骨付鳥+一鶴+丸亀本店",
    hours: ["平日：11:00〜14:00（L.O. 13:45）／17:00〜22:00", "土日祝：11:00〜22:00"],
    closed: "毎週火曜日",
    parking: "専用駐車場なし。近隣の有料駐車場をご利用ください。",
    seats: "122席",
    reservation: "混雑時の運用や予約可否は公式案内をご確認ください。",
    access: "JR丸亀駅北口から徒歩約1分。",
    priceGuide: "メニュー・注文内容により異なります。最新価格は公式サイトをご確認ください。",
    menu: [],
    tags: ["骨付鳥", "おやどり", "ひなどり", "丸亀グルメ", "香川名物"],
    lastVerified: "2026-12-20",
    editorialStatus: "field-review-pending"
  },
  {
    slug: "moriya-symbol-tower",
    name: "本格手打もり家 高松シンボルタワー店",
    englishName: "HONKAKU TEUCHI MORIYA",
    prefecture: "香川",
    area: "高松市・サンポート",
    category: "讃岐うどん",
    foodGroup: "うどん・麺料理",
    description: "高松駅から徒歩3分、サンポートのマリタイムプラザ3階にある讃岐うどん店。うどんのほか、揚げたての天ぷらや地元食材を使ったメニューを公式サイトで案内しています。",
    signatureDishes: ["讃岐うどん", "天ぷらうどん", "地元食材を使った季節のメニュー"],
    image: "https://www.my-kagawa.jp/photo/thumbnail/10000410?v=2b6d9f023dc9b39c73bb1c935fd772be88ddaa78",
    imageNote: "香川県観光協会の公式写真「釜玉うどん」です。もり家の店舗・提供料理そのものを撮影した写真ではありません。",
    imageCredit: "写真提供：（公社）香川県観光協会",
    imageSourceUrl: "https://www.my-kagawa.jp/photo/10000410",
    address: "香川県高松市サンポート2-1 マリタイムプラザ3F",
    phone: "087-802-5177",
    officialUrl: "https://moriya-symbol.jp/",
    officialInfoUrl: "https://moriya-symbol.jp/about",
    menuUrl: "https://moriya-symbol.jp/free/menu",
    instagramUrl: "",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=本格手打もり家+高松シンボルタワー店",
    hours: ["昼：11:00〜15:00（L.O. 14:30）", "夜：17:00〜21:00（L.O. 20:30）"],
    closed: "毎週火曜日および第1・第3月曜日（祝日営業の場合あり。営業カレンダーをご確認ください）",
    parking: "シンボルタワー等の有料駐車場を利用。割引サービスなし。",
    seats: "公式店舗案内に席数記載なし。",
    reservation: "平日夜は予約優先。昼は来店優先のため予約不可。土日祝・イベント日は予約受付を停止する場合があります。",
    access: "JR高松駅から徒歩約3分。",
    priceGuide: "公式店舗案内の平均予算目安：1,000〜3,000円。",
    menu: [],
    tags: ["讃岐うどん", "高松駅近く", "天ぷら", "サンポート"],
    lastVerified: "2026-12-20",
    editorialStatus: "field-review-pending"
  },
  {
    slug: "taiya-mitsuhama",
    name: "鯛メシ専門・鯛や",
    englishName: "TAIMESHI TAIYA",
    prefecture: "愛媛",
    area: "松山市・三津浜",
    category: "三津浜鯛めし",
    foodGroup: "鯛めし・魚介料理",
    description: "松山市三津浜の港町にある鯛めし専門店。登録有形文化財「森家住宅」を店舗として活用し、鯛以外の具材を加えず炊き込む三津浜鯛めしを提供しています。",
    signatureDishes: ["三津浜鯛めし", "鯛メシ膳"],
    image: "",
    imageNote: "店舗・料理写真の再利用許諾が確認できていないため、公式写真の使用確認後に追加します。",
    imageCredit: "",
    imageSourceUrl: "",
    address: "〒791-8061 愛媛県松山市三津1丁目3-21",
    phone: "089-951-1061",
    officialUrl: "https://taimesi.net/",
    officialInfoUrl: "https://taimesi.net/",
    menuUrl: "https://taimesi.net/",
    instagramUrl: "https://www.instagram.com/taimeshi_taiya/",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=鯛メシ専門+鯛や+松山市三津1-3-21",
    hours: ["10:30〜14:30（L.O. 14:00）"],
    closed: "毎週火曜日・水曜日。祝日・貸切などによる変更は公式Instagramで確認してください。",
    parking: "専用駐車場5台（港山側。渡し船で三津側へ渡る案内）。",
    seats: "公式店舗案内に席数記載なし。",
    reservation: "電話または予約サイトで受付。",
    access: "伊予鉄道高浜線・港山駅から渡し船を利用して徒歩約10分。三津駅から徒歩約10分。",
    priceGuide: "鯛メシ膳：税込3,080円（公式サイト掲載。改定前に要確認）。",
    menu: [
      { id: "taiya-set", name: "鯛メシ膳", description: "炊き込み鯛めし、鯛と旬の刺身、鯛の吸い物、季節の一品、じゃこ天などの膳。", priceYen: 3080, category: "膳" }
    ],
    tags: ["鯛めし", "三津浜", "登録有形文化財", "松山グルメ"],
    lastVerified: "2026-12-20",
    editorialStatus: "field-review-pending"
  },
  {
    slug: "kadoya-uwajima",
    name: "かどや 本店",
    englishName: "KADOYA UWAJIMA HONTEN",
    prefecture: "愛媛",
    area: "宇和島市・鶴島町",
    category: "宇和島郷土料理",
    foodGroup: "鯛めし・魚介料理",
    description: "宇和島駅前通りにルーツを持つ郷土料理店。宇和島鯛めしをはじめ、じゃこ天やさつま汁など、宇和海の魚介を使った南予の味を楽しめます。",
    signatureDishes: ["宇和島鯛めし", "じゃこ天", "宇和島さつま膳"],
    image: "",
    imageNote: "店舗・料理写真の再利用許諾が確認できていないため、公式写真の使用確認後に追加します。",
    imageCredit: "",
    imageSourceUrl: "",
    address: "愛媛県宇和島市鶴島町1-23",
    phone: "0895-22-1543",
    officialUrl: "https://www.kadoya-taimeshi.com/kadoyamanage/shoplist/kadoyaekimae/",
    officialInfoUrl: "https://www.kadoya-taimeshi.com/kadoyamanage/shoplist/kadoyaekimae/",
    menuUrl: "https://www.kadoya-taimeshi.com/kadoyamanage/shoplist/kadoyaekimae/",
    instagramUrl: "",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=かどや+本店+宇和島市鶴島町1-23",
    hours: ["11:00〜14:30（L.O. 14:00）", "17:00〜21:00（L.O. 20:30）"],
    closed: "年中無休（12月31日〜1月1日休業）",
    parking: "専用駐車場なし。近隣駐車場をご利用ください。",
    seats: "70席",
    reservation: "個室あり。貸切は要問い合わせ。",
    access: "JR宇和島駅から徒歩約3分。",
    priceGuide: "料理・膳により異なります。最新価格は公式メニューをご確認ください。",
    menu: [],
    tags: ["宇和島鯛めし", "じゃこ天", "さつま汁", "南予", "宇和島グルメ"],
    lastVerified: "2026-12-20",
    editorialStatus: "field-review-pending"
  },
  {
    slug: "goshiki-matsuyama",
    name: "郷土料理 五志喜",
    englishName: "GOSHIKI",
    prefecture: "愛媛",
    area: "松山市・三番町",
    category: "松山郷土料理",
    foodGroup: "郷土料理・会席",
    description: "創業380年以上の歴史を持つ松山の郷土料理店。鯛めしや鯛そうめんなど、瀬戸内の魚介と愛媛の食材を取り入れた郷土料理を提供しています。",
    signatureDishes: ["松山鯛めし", "鯛そうめん", "愛媛の郷土料理"],
    image: "",
    imageNote: "店舗・料理写真の再利用許諾が確認できていないため、公式写真の使用確認後に追加します。",
    imageCredit: "",
    imageSourceUrl: "",
    address: "〒790-0003 愛媛県松山市三番町3-5-4",
    phone: "050-5486-6517",
    officialUrl: "https://s422500.gorp.jp/",
    officialInfoUrl: "https://s422500.gorp.jp/",
    menuUrl: "https://s422500.gorp.jp/",
    instagramUrl: "",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=郷土料理+五志喜+松山市三番町3-5-4",
    hours: ["ランチ：11:00〜14:00（L.O. 13:30）", "ディナー：17:00〜21:00（L.O. 20:20）。土・祝前日のディナーは17:00〜21:20（L.O. 20:20）"],
    closed: "定休日なし（不定休日あり）",
    parking: "専用駐車場なし。近隣コインパーキングをご利用ください。",
    seats: "127席",
    reservation: "個室・宴会利用の詳細は店舗へお問い合わせください。",
    access: "伊予鉄道・大街道駅から徒歩約6分、県庁前駅から徒歩約7分。",
    priceGuide: "コース・メニューにより異なります。",
    menu: [],
    tags: ["松山鯛めし", "鯛そうめん", "愛媛郷土料理", "三番町"],
    lastVerified: "2026-12-20",
    editorialStatus: "field-review-pending"
  },
  {
    slug: "hozumi-tei-uwajima",
    name: "郷土料理 大衆割烹 ほづみ亭",
    englishName: "HOZUMITEI",
    prefecture: "愛媛",
    area: "宇和島市・新町",
    category: "宇和島郷土料理",
    foodGroup: "鯛めし・魚介料理",
    description: "宇和島駅から徒歩圏の大衆割烹。宇和島鯛めし、さつま汁、ふくめんなど、南予の郷土料理を一度に楽しめる店として愛媛県公式観光サイトでも紹介されています。",
    signatureDishes: ["宇和島鯛めし", "さつま汁", "ふくめん"],
    image: "",
    imageNote: "店舗・料理写真の再利用許諾が確認できていないため、公式写真の使用確認後に追加します。",
    imageCredit: "",
    imageSourceUrl: "",
    address: "〒798-0035 愛媛県宇和島市新町2-3-8",
    phone: "050-5484-8569",
    officialUrl: "https://s401200.gorp.jp/",
    officialInfoUrl: "https://www.iyokannet.jp/feature/gourmet/local",
    menuUrl: "https://s401200.gorp.jp/",
    instagramUrl: "",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=ほづみ亭+宇和島市新町2-3-8",
    hours: ["ランチ：11:00〜13:20", "ディナー：17:00〜21:00"],
    closed: "日曜日（3日間以上の連休の場合は最終日休業）",
    parking: "駐車場の掲載情報は店舗・予約サイトで差があるため、訪問前に確認してください。",
    seats: "公式観光案内には収容人員80名と掲載。",
    reservation: "予約可（店舗情報ページ）。",
    access: "JR宇和島駅から徒歩約5分。",
    priceGuide: "メニューにより異なります。",
    menu: [],
    tags: ["宇和島鯛めし", "さつま汁", "ふくめん", "南予", "宇和島グルメ"],
    lastVerified: "2026-12-20",
    editorialStatus: "field-review-pending"
  },
  {
    slug: "myojinmaru-hirome",
    name: "藁焼き鰹たたき 明神丸 ひろめ市場店",
    englishName: "MYOJINMARU HIROME MARKET",
    prefecture: "高知",
    area: "高知市・ひろめ市場",
    category: "カツオのたたき",
    foodGroup: "鰹・海鮮料理",
    description: "高知の観光スポット・ひろめ市場にある明神丸の1号店。店頭で藁焼きを実演し、名物の塩たたきをはじめ土佐の魚介を提供しています。",
    signatureDishes: ["藁焼き鰹の塩たたき", "カツオのたたき"],
    image: "",
    imageNote: "カツオのタタキの公式フォトは使用申請が必要なため、許諾取得までは画像を掲載していません。",
    imageCredit: "",
    imageSourceUrl: "https://kochi-tabi.jp/corp/photo_library.html?id=26",
    address: "〒780-0841 高知県高知市帯屋町2-3-1 ひろめ市場内",
    phone: "",
    officialUrl: "https://shop.myojinmaru.jp/shop/hiromeichiba/",
    officialInfoUrl: "https://shop.myojinmaru.jp/shop/hiromeichiba/",
    menuUrl: "https://shop.myojinmaru.jp/shop/hiromeichiba/",
    instagramUrl: "",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=明神丸+ひろめ市場店+高知市帯屋町2-3-1",
    hours: ["月〜土：11:00〜21:00", "日：10:00〜20:00"],
    closed: "ひろめ市場の休館日に準ずる。",
    parking: "ひろめ市場の有料駐車場あり。",
    seats: "フードコート。市場内共用席。",
    reservation: "フードコートのため席予約不可。",
    access: "とさでん交通・大橋通駅から徒歩約1分。JR高知駅から徒歩約15分。",
    priceGuide: "メニューにより異なります。最新価格は店舗でご確認ください。",
    menu: [],
    tags: ["カツオのたたき", "藁焼き", "塩たたき", "ひろめ市場", "高知グルメ"],
    lastVerified: "2026-12-20",
    editorialStatus: "field-review-pending"
  },
  {
    slug: "tsukasa-kochi-honten",
    name: "土佐料理 司 高知本店",
    englishName: "TOSA RYORI TSUKASA",
    prefecture: "高知",
    area: "高知市・はりまや町",
    category: "土佐料理",
    foodGroup: "郷土料理・会席",
    description: "大正6年創業。土佐料理の伝統を受け継ぐ高知本店で、鰹や地元食材を使った料理、皿鉢料理などを提供しています。",
    signatureDishes: ["皿鉢料理", "鰹料理", "土佐の郷土料理"],
    image: "",
    imageNote: "店舗・料理写真の再利用許諾が確認できていないため、公式写真の使用確認後に追加します。",
    imageCredit: "",
    imageSourceUrl: "",
    address: "〒780-0822 高知県高知市はりまや町1-2-15",
    phone: "088-873-4351",
    officialUrl: "https://kazuoh.com/",
    officialInfoUrl: "https://kazuoh.com/access/",
    menuUrl: "https://kazuoh.com/",
    instagramUrl: "",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=土佐料理+司+高知本店+高知市はりまや町1-2-15",
    hours: ["月〜土：12:00〜14:30／17:00〜21:30", "日・祝：11:30〜14:30／17:00〜21:00"],
    closed: "年末年始（12月30日〜1月1日）および不定休あり。",
    parking: "契約駐車場あり。3,000円以上の飲食で基本料金サービス（公式情報）。",
    seats: "店舗公式案内を確認してください。",
    reservation: "予約可能。詳細は公式サイトまたは電話で確認してください。",
    access: "土佐電鉄・はりまや橋電停から徒歩約2分。JR高知駅から徒歩約12分。",
    priceGuide: "料理・コースにより異なります。",
    menu: [],
    tags: ["土佐料理", "皿鉢料理", "鰹", "高知本店", "はりまや町"],
    lastVerified: "2026-12-20",
    editorialStatus: "field-review-pending"
  },
  {
    slug: "katsuo-bune-tataki-dojo",
    name: "かつお船・土佐タタキ道場",
    englishName: "KATSUO-BUNE / TOSA TATAKI DOJO",
    prefecture: "高知",
    area: "高知市・仁井田",
    category: "藁焼き体験・カツオ料理",
    foodGroup: "食体験・海鮮料理",
    description: "桂浜から車で約10分のドライブイン型グルメ施設。敷地内の土佐タタキ道場では、藁火でカツオのたたきを焼く体験ができます。食事処や土産物店も併設しています。",
    signatureDishes: ["藁焼きカツオのたたき", "土佐タタキ道場の藁焼き体験"],
    image: "",
    imageNote: "カツオのタタキの公式フォトは使用申請が必要なため、許諾取得までは画像を掲載していません。",
    imageCredit: "",
    imageSourceUrl: "https://kochi-tabi.jp/corp/photo_library.html?id=26",
    address: "〒781-0112 高知県高知市仁井田201-2",
    phone: "088-847-3255",
    officialUrl: "https://www.tataki.co.jp/",
    officialInfoUrl: "https://www.tataki.co.jp/shisetsu.htm",
    menuUrl: "https://www.tataki.co.jp/",
    instagramUrl: "",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=かつお船+高知市仁井田201-2",
    hours: ["売店：8:30〜17:00", "土佐タタキ道場：10:30〜15:00（公式観光案内）"],
    closed: "年中無休（臨時変更は公式案内をご確認ください）。",
    parking: "無料駐車場あり。",
    seats: "施設内の店舗・食事処により異なります。",
    reservation: "藁焼き体験の予約条件は店舗へお問い合わせください。",
    access: "桂浜から車で約10分。高知市仁井田。",
    priceGuide: "食事・体験内容により異なります。",
    menu: [],
    tags: ["カツオのたたき", "藁焼き体験", "土佐タタキ道場", "桂浜周辺", "高知グルメ"],
    lastVerified: "2026-12-20",
    editorialStatus: "field-review-pending"
  }
];

type CafeInput = Pick<Restaurant,
  "slug" | "name" | "englishName" | "prefecture" | "area" | "description" | "signatureDishes" |
  "address" | "phone" | "officialUrl" | "officialInfoUrl" | "menuUrl" | "instagramUrl" |
  "hours" | "closed" | "parking" | "seats" | "access" | "menu" | "tags"
> & { features: string[]; instagramPosts?: InstagramPost[] };

function makeCafe(input: CafeInput): Restaurant {
  return {
    ...input, venueType: "cafe", category: "カフェ・喫茶", foodGroup: "カフェ・スイーツ",
    image: "", imageNote: "店舗写真の掲載許諾を確認できていないため、写真は未掲載です。",
    imageCredit: "", imageSourceUrl: "",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(input.name + " " + input.address),
    reservation: "予約条件は店舗の公式案内でご確認ください。",
    priceGuide: input.slug === "umie-takamatsu" ? "公式メニューPDF（2026年1月版）の掲載価格を参考表示しています。価格改定の可能性があるため、最新価格は店舗の公式案内・店頭でご確認ください。" : "価格の掲載がないメニューは店頭・公式メニューをご確認ください。季節・改定により変更されます。",
    lastVerified: "2026-12-20", editorialStatus: "field-review-pending"
  };
}

const cafeRestaurants: Restaurant[] = [
  makeCafe({
    slug: "sakurajaya-tokushima", name: "櫻茶屋", englishName: "SAKURAJAYA",
    prefecture: "徳島", area: "徳島市・北沖洲",
    description: "徳島市北沖洲のカフェ。週替わりランチや阿波牛カレー、野菜を使ったごはんもの、パスタ、自家焙煎コーヒー、季節の甘味まで、食事と喫茶の両方を楽しめます。",
    signatureDishes: ["櫻カレー", "八菜丼", "季節のパフェ"],
    address: "徳島県徳島市北沖洲3-8-61", phone: "088-664-1251",
    officialUrl: "https://sakurajaya.com/", officialInfoUrl: "https://sakurajaya.com/", menuUrl: "https://sakurajaya.com/", instagramUrl: "",
    hours: ["11:00〜19:30（L.O. 18:45）", "ランチメニュー：11:30〜14:00"],
    closed: "木曜日。金曜日は不定休の案内があるため、訪問前に公式情報をご確認ください。",
    parking: "駐車場の最新条件は店舗へご確認ください。", seats: "公式サイトでご確認ください。",
    access: "徳島市北沖洲。車でのアクセス・駐車場は公式案内をご確認ください。",
    menu: [
      {id:"sakura-weekly-lunch",name:"週替わりランチ",description:"週ごとに内容が変わるランチ。公式案内の提供時間は11:30〜14:00。",category:"ランチ"},
      {id:"sakura-curry",name:"櫻カレー",description:"阿波牛を使った店のカレー。",category:"カレー"},
      {id:"sakura-yasai-don",name:"八菜丼",description:"野菜を中心に八種類の具材と温泉卵を合わせた丼。",category:"ごはんもの"},
      {id:"sakura-pasta",name:"トマトソースパスタ",description:"トマトソースを使ったパスタメニュー。",category:"パスタ"},
      {id:"sakura-parfait",name:"季節のパフェ",description:"季節の素材を使ったデザート。提供内容は時期により変わります。",category:"スイーツ"},
      {id:"sakura-coffee",name:"自家焙煎コーヒー",description:"食後や喫茶時間に楽しめるコーヒー。",category:"ドリンク"}
    ],
    features:["ランチ","カフェタイム","スイーツ","地元食材","観光途中"],
    tags:["徳島カフェ","阿波牛カレー","野菜ランチ","自家焙煎","パフェ"]
  }),
  makeCafe({
    slug: "umie-takamatsu", name: "umie", englishName: "UMIE",
    prefecture: "香川", area: "高松市・北浜",
    description: "高松港近くの北浜alleyにある海辺のカフェ。倉庫街の雰囲気の中で、コーヒーやジュース、ケーキや焼き菓子を楽しめます。",
    signatureDishes: ["オリジナルブレンドコーヒー", "チーズケーキ", "瀬戸内スコーン"],
    address: "香川県高松市北浜町3-2 北浜alley内", phone: "087-811-7455",
    officialUrl: "https://umie.info/", officialInfoUrl: "https://umie.info/", menuUrl: "https://umie.info/", instagramUrl: "https://www.instagram.com/cafeumie/",
    hours: ["月・火・木・金・日：11:00〜19:00（L.O. 18:00）", "土：11:00〜21:00（L.O. 20:00）"],
    closed: "水曜日（祝日・臨時営業は公式案内をご確認ください）。",
    parking: "専用駐車場なし。北浜alley周辺の有料駐車場をご利用ください。",
    seats: "約40席（店舗情報掲載値。最新状況は店舗へご確認ください）。",
    access: "ことでん片原町駅から徒歩圏。高松港・北浜alleyエリア。",
    menu: [
      {id:"umie-blend",name:"オリジナルブレンドコーヒー",description:"umieの定番ブレンド。ホット・アイスなどの提供形態があります。",priceYen:550,category:"コーヒー"},
      {id:"umie-cheesecake",name:"チーズケーキ",description:"コーヒーと合わせやすい定番ケーキ。",priceYen:420,category:"ケーキ"},
      {id:"umie-chocolate-banana",name:"チョコバナナケーキ",description:"チョコレートとバナナを組み合わせたケーキ。",priceYen:500,category:"ケーキ"},
      {id:"umie-coffee-jelly",name:"コーヒーゼリー",description:"コーヒーの風味を楽しむ冷たいデザート。",priceYen:680,category:"スイーツ"},
      {id:"umie-scone",name:"瀬戸内スコーン",description:"瀬戸内の素材を取り入れたスコーン。",priceYen:350,category:"焼き菓子"},
      {id:"umie-tofu-donut",name:"豆腐ドーナツ",description:"豆腐を使った小ぶりのドーナツ。",priceYen:180,category:"焼き菓子"}
    ],
    features:["カフェタイム","スイーツ","観光途中","海辺・港","テイクアウト"],
    tags:["高松カフェ","北浜alley","港町","コーヒー","ケーキ","焼き菓子"]
  }),
  makeCafe({
    slug: "wakakusa-coffee", name: "わかくさ珈琲", englishName: "WAKAKUSA COFFEE",
    prefecture: "愛媛", area: "松山市・若草町",
    description: "松山市若草町のカフェ。手づくりカレーや焼きカレー、季節のケーキ、プリン、スコーンなどを用意し、モーニングからランチ、午後の喫茶まで時間帯ごとに楽しめます。",
    signatureDishes: ["手づくりカレー", "焼きカレー", "季節のケーキ・プリン"],
    address: "〒790-0808 愛媛県松山市若草町2-10", phone: "070-6650-5360",
    officialUrl: "https://wakakusa-coffee.jp/", officialInfoUrl: "https://wakakusa-coffee.jp/", menuUrl: "https://wakakusa-coffee.jp/", instagramUrl: "https://www.instagram.com/wakakusacoffee_official/",
    hours: ["平日：9:00〜16:30", "土・日・祝：11:00〜16:30（L.O. 16:00）"],
    closed: "不定休。最新の営業日は公式Instagramをご確認ください。",
    parking: "店舗奥側に駐車スペースの案内あり。台数・利用条件は来店前に確認してください。",
    seats: "公式案内をご確認ください。", access: "松山市若草町。最寄り交通・駐車場は公式案内をご確認ください。",
    menu: [
      {id:"wakakusa-morning",name:"モーニングメニュー",description:"平日9:00〜11:00の朝時間帯に提供されるモーニング。",category:"モーニング"},
      {id:"wakakusa-curry",name:"手づくりカレー",description:"店内で仕込むカレー。ランチの主役となる食事メニュー。",category:"ランチ"},
      {id:"wakakusa-baked-curry",name:"焼きカレー",description:"熱々の器で楽しむ焼きカレー。",category:"ランチ"},
      {id:"wakakusa-pudding",name:"自家製プリン",description:"喫茶時間に楽しめる自家製スイーツ。",category:"スイーツ"},
      {id:"wakakusa-scone",name:"スコーン",description:"コーヒーや紅茶と合わせやすい焼き菓子。",category:"焼き菓子"}
    ],
    features:["朝食・モーニング","ランチ","カフェタイム","スイーツ","テイクアウト","駐車場あり"],
    tags:["松山カフェ","自家製カレー","プリン","スコーン","コーヒー"],
    instagramPosts:[
      {url:"https://www.instagram.com/p/DWkNgu3k5h8/",caption:"わかくさ珈琲 公式Instagramの投稿"},
      {url:"https://www.instagram.com/p/DWfGGWjk-iR/",caption:"わかくさ珈琲 公式Instagramの投稿"},
      {url:"https://www.instagram.com/p/DWSKRPVE-To/",caption:"わかくさ珈琲 公式Instagramの投稿"}
    ]
  }),
  makeCafe({
    slug: "tosacoya-kochi", name: "とさこや", englishName: "TOSACOYA",
    prefecture: "高知", area: "高知市・本町",
    description: "高知市本町の食堂とカフェ。オーガニックファームの米を使った日替わりランチや、そば粉のガレット、米粉ケーキ、自家焙煎コーヒーなど、食事と喫茶を一か所で楽しめます。",
    signatureDishes: ["日替わりランチ", "そば粉のガレット", "米粉のケーキ"],
    address: "〒780-0870 高知県高知市本町5丁目1-4", phone: "088-821-7606",
    officialUrl: "https://tosacoya.com/", officialInfoUrl: "https://tosacoya.com/about/", menuUrl: "https://tosacoya.com/", instagramUrl: "https://www.instagram.com/tosacoya/",
    hours: ["10:00〜15:30", "ランチ：11:30〜（L.O. 13:30）／カフェ L.O. 15:00"],
    closed: "土・日・月曜日（臨時営業・変更は公式案内をご確認ください）。",
    parking: "駐車場なし。", seats: "公式案内をご確認ください。",
    access: "とさでん交通・県庁前電停近く。高知市本町。",
    menu: [
      {id:"tosacoya-daily-lunch",name:"日替わりランチ",description:"オーガニックファームの米を使った日替わりの食事。内容は日によって変わります。",category:"ランチ"},
      {id:"tosacoya-soba-galette",name:"そば粉のガレット",description:"そば粉で焼くフランス由来の薄焼き料理。",category:"食事"},
      {id:"tosacoya-rice-cake",name:"米粉のケーキ",description:"米粉を使った手づくりケーキ。",category:"スイーツ"},
      {id:"tosacoya-canele",name:"カヌレ",description:"外側を香ばしく焼いた小さな焼き菓子。",category:"焼き菓子"},
      {id:"tosacoya-coffee",name:"自家焙煎コーヒー",description:"スイーツやランチ後に合わせられるコーヒー。",category:"ドリンク"}
    ],
    features:["ランチ","カフェタイム","スイーツ","テイクアウト","地元食材","駅近"],
    tags:["高知カフェ","オーガニック","米粉","ガレット","自家焙煎"]
  }),
  makeCafe({
    slug: "salon-de-the-tutu", name: "Salon de the TuTu", englishName: "SALON DE THE TUTU",
    prefecture: "愛媛", area: "松山市・南江戸",
    description: "松山市南江戸のカフェ。朝のセットやランチ、スリランカティーとケーキを組み合わせたアフタヌーンティーなど、時間帯ごとに異なる喫茶メニューを楽しめます。",
    signatureDishes: ["フレンチトースト", "TuTuランチ", "スリランカティーのアフタヌーンティー"],
    address: "愛媛県松山市南江戸4丁目3-58", phone: "089-973-6220",
    officialUrl: "https://tutu-cafe.jp/", officialInfoUrl: "https://tutu-cafe.jp/access/", menuUrl: "https://tutu-cafe.jp/menu/", instagramUrl: "",
    hours: ["8:00〜18:00（L.O. 17:00）", "モーニング：8:00〜14:00／ランチ：11:15〜13:45／アフタヌーンティー：14:00〜16:00"],
    closed: "水曜日。", parking: "33台。", seats: "24席。",
    access: "松山市南江戸。詳細は公式アクセス案内をご確認ください。",
    menu: [
      {id:"tutu-french-toast",name:"フレンチトースト",description:"朝のセットで選べるパンメニュー。",category:"モーニング"},
      {id:"tutu-japanese-breakfast",name:"和朝食",description:"おむすびと出汁茶などを組み合わせた和の朝食。",category:"モーニング"},
      {id:"tutu-lunch",name:"TuTuランチ",description:"日替わり内容を含むランチメニュー。提供内容は公式メニューをご確認ください。",category:"ランチ"},
      {id:"tutu-afternoon-tea",name:"アフタヌーンティー",description:"ケーキとスリランカティーを組み合わせた午後のセット。",category:"アフタヌーンティー"},
      {id:"tutu-roast-coffee",name:"自家焙煎コーヒー",description:"焙煎後の日数にも配慮したコーヒーを案内。",category:"ドリンク"}
    ],
    features:["朝食・モーニング","ランチ","カフェタイム","スイーツ","アフタヌーンティー","駐車場あり"],
    tags:["松山カフェ","モーニング","アフタヌーンティー","スリランカティー","自家焙煎"]
  })
];

const menuAdditions: Record<string, RestaurantMenuItem[]> = {
  yamadaya: [
    {id:"yamada-sesame-zaru",name:"胡麻だれざるぶっかけ",description:"冷たく締めた麺に、香ばしい胡麻だれを合わせる一品。",priceYen:920,category:"冷たい"},
    {id:"yamada-kamaage",name:"釜上げうどん",description:"釜から上げた麺を温かい状態で味わい、小麦の香りともちっとした食感を楽しむ。",priceYen:680,category:"温かい"},
    {id:"yamada-tempura",name:"天ぷら盛合せ",description:"海老2尾、鳴門金時、かぼちゃ、しそ、季節野菜などを組み合わせた盛合せ。",priceYen:880,category:"天ぷら"},
    {id:"yamada-oden",name:"おでん（小・大）",description:"自家製鶏つくね、こんにゃく、ちくわなど。甘めの味噌だれを添えるサイドメニュー。",category:"サイドメニュー"},
    {id:"yamada-shoyumame",name:"しょうゆ豆",description:"炒ったそら豆を甘辛い醤油だれに漬けた香川の郷土料理。",priceYen:350,category:"サイドメニュー"}
  ],
  "awa-no-irodori-bizan": [
    {id:"bizan-seiro",name:"阿波尾鶏のせいろ蒸し",description:"阿波尾鶏と野菜を蒸し上げ、素材の旨みを楽しむ一品。",priceYen:1550,category:"夕食・鶏料理"},
    {id:"bizan-grilled-chicken",name:"阿波尾鶏の皮パリ焼き",description:"皮目を香ばしく焼いた阿波尾鶏料理。",priceYen:1580,category:"夕食・鶏料理"},
    {id:"bizan-sashimi",name:"お造り五種盛り",description:"魚介を盛り合わせた刺身。内容は仕入れ・季節で変わる場合があります。",priceYen:2600,category:"刺身"},
    {id:"bizan-tai-meshi",name:"鯛釜めし（二人前）",description:"注文後に炊き上げる鯛の釜めし。炊き上がりまでの所要時間は注文時に確認を。",priceYen:1200,category:"ごはんもの"},
    {id:"bizan-tempura-set",name:"天ぷら御膳",description:"天ぷらを主役にしたランチ御膳。",priceYen:1500,category:"ランチ"},
    {id:"bizan-awa-beef",name:"阿波牛グリル",description:"徳島のブランド牛・阿波牛を焼き上げた料理。",priceYen:1850,category:"ランチ"}
  ],
  "ikkou-akitamachi": [
    {id:"ikkou-bone-in",name:"骨付き阿波尾鶏",description:"阿波尾鶏を骨付きのまま焼き上げる看板料理。詳細は店舗メニューでご確認ください。",category:"看板料理"},
    {id:"ikkou-yodare",name:"阿波尾鶏のよだれ鶏",description:"阿波尾鶏を使った冷菜。",category:"鶏料理"},
    {id:"ikkou-sukiyaki-course",name:"阿波尾鶏すき焼きコース",description:"阿波尾鶏をすき焼きで楽しむコース。季節・人数・予約条件を公式案内でご確認ください。",priceYen:3500,category:"コース"}
  ],
  "toritotai-naruto": [
    {id:"toritotai-ramen",name:"とりとたいラーメン",description:"鳴門鯛の旨みと鶏白湯を組み合わせた看板ラーメン。スープの濃さや具材の詳細は店頭・公式SNSでご確認ください。",category:"ラーメン"},
    {id:"toritotai-shirasu",name:"徳島県産しらす丼",description:"徳島県産しらすを使ったごはんもの。",category:"ごはんもの"}
  ],
  "ikkaku-marugame": [
    {id:"ikkaku-oya",name:"おやどり",description:"親鶏ならではのしっかりした歯ごたえと、噛むほどに広がる旨みを楽しむ骨付鳥。",category:"骨付鳥"},
    {id:"ikkaku-hina",name:"ひなどり",description:"やわらかくジューシーな食感が特徴の骨付鳥。",category:"骨付鳥"},
    {id:"ikkaku-torimeshi",name:"とりめし",description:"鶏の旨みを含ませたごはんもの。店舗提供価格・内容は店頭でご確認ください。",category:"サイドメニュー"}
  ],
  "moriya-symbol-tower": [
    {id:"moriya-kakiage-oroshi",name:"かき揚げおろし",description:"瀬戸内海の小海老を使った大きなかき揚げをのせた、シンボルタワー店の看板メニュー。",priceYen:1210,category:"温・冷うどん"},
    {id:"moriya-kake",name:"かけうどん",description:"いりこや昆布、節類を合わせた出汁を味わう基本の一杯。",priceYen:660,category:"温かい"},
    {id:"moriya-bukkake",name:"ぶっかけうどん",description:"麺に濃いめの出汁を少量かけ、麺の弾力を楽しむタイプ。",priceYen:660,category:"温・冷うどん"},
    {id:"moriya-zaru",name:"ざるうどん",description:"冷水で締めた麺をつけ出汁で味わう。麺のコシと歯切れを感じやすい。",priceYen:660,category:"冷たい"},
    {id:"moriya-naruto-wakame",name:"鳴門わかめうどん",description:"磯の香りと食感が楽しめる鳴門わかめを合わせた一杯。",priceYen:880,category:"温かい"}
  ],
  "kadoya-uwajima": [
    {id:"kadoya-taimeshi",name:"宇和島鯛めし",description:"鯛の刺身を特製のたれや卵と合わせ、ごはんにのせて食べる南予の郷土料理。",category:"郷土料理"},
    {id:"kadoya-jakoten",name:"じゃこ天",description:"小魚をすり身にして揚げる、愛媛南予の定番練り物。",category:"サイドメニュー"},
    {id:"kadoya-satsuma",name:"宇和島さつま",description:"魚の身を使った汁をごはんにかけて味わう郷土料理。",category:"郷土料理"}
  ],
  "goshiki-matsuyama": [
    {id:"goshiki-taimeshi",name:"松山鯛めし",description:"鯛と米を炊き込む松山地域の鯛めし。",category:"郷土料理"},
    {id:"goshiki-taisomen",name:"鯛そうめん",description:"鯛を煮付けなどにして、そうめんと合わせる愛媛の郷土料理。",category:"郷土料理"},
    {id:"goshiki-gozen",name:"郷土料理の御膳",description:"鯛めしや郷土料理を組み合わせる御膳。内容と価格は公式メニューでご確認ください。",category:"御膳"}
  ],
  "hozumi-tei-uwajima": [
    {id:"hozumi-taimeshi",name:"宇和島鯛めし",description:"鯛の刺身をたれ・卵と合わせ、ごはんと味わう宇和島の代表的な郷土料理。",category:"郷土料理"},
    {id:"hozumi-satsuma",name:"さつま汁",description:"魚の身を味噌と合わせ、ごはんにかけて食べる南予の郷土料理。",category:"郷土料理"},
    {id:"hozumi-fukumen",name:"ふくめん",description:"こんにゃくの上に魚そぼろや野菜を彩りよく盛り付ける宇和島の郷土料理。",category:"郷土料理"}
  ],
  "myojinmaru-hirome": [
    {id:"myojinmaru-salt",name:"藁焼き鰹の塩たたき",description:"店頭で藁焼きする鰹を塩で味わう看板料理。藁火の香ばしさと鰹の風味を楽しむ。",category:"鰹料理"},
    {id:"myojinmaru-sauce",name:"鰹のたたき（たれ）",description:"藁焼きした鰹を薬味とたれで味わう定番の食べ方。",category:"鰹料理"}
  ],
  "tsukasa-kochi-honten": [
    {id:"tsukasa-salt-tataki",name:"鰹の塩たたき",description:"土佐の鰹を塩で味わう一品。",priceYen:1680,category:"鰹料理"},
    {id:"tsukasa-katsuo-sashimi",name:"鰹のお造り",description:"鰹の味わいを刺身で楽しむ一品。",priceYen:1800,category:"鰹料理"},
    {id:"tsukasa-korokke",name:"鰹コロッケ",description:"鰹を使った揚げ物のサイドメニュー。",priceYen:650,category:"揚げ物"},
    {id:"tsukasa-chazuke",name:"鰹茶漬け",description:"鰹を使ったごはんもの。",priceYen:850,category:"ごはんもの"},
    {id:"tsukasa-sawachi",name:"皿鉢料理",description:"刺身・鰹のたたき・寿司・揚げ物・煮物などを大皿に盛り合わせる土佐の宴席料理。人数・コースで内容が変わります。",category:"郷土料理・コース"}
  ],
  "katsuo-bune-tataki-dojo": [
    {id:"katsuobune-tataki-experience",name:"土佐タタキ道場・藁焼き体験",description:"藁火で鰹を焼き、たたきとして味わう体験。実施時間・予約条件・料金は事前に公式案内をご確認ください。",category:"体験"}
  ]
};

const udonProfiles: Record<string, UdonProfile> = {
  yamadaya: {
    noodle: "店専用に調整した小麦粉を使い、季節の湿度や気温に合わせて水分・塩分・熟成時間を調整。足踏みや手作業を重ねた麺は、表面のなめらかさと讃岐うどんらしい弾力が持ち味です。釜から上げた直後はもちっとした食感、冷水で締めるとコシがより際立ちます。",
    broth: "煮干しを複数使った、香りと旨みを感じる出汁が特徴。釜ぶっかけは熱い麺に出汁をかけて香りを楽しみ、ざるぶっかけは冷たく締めた麺でコシと喉越しを楽しむスタイルです。かけうどんの汁と、少量をかけるぶっかけ出汁は役割が異なります。",
    tempura: "公式お品書きの天ぷら盛合せは、海老2尾、鳴門金時、かぼちゃ、しそ、季節野菜などを組み合わせた内容。揚げ物の量や構成は季節やメニューにより変わるため、注文時に確認すると安心です。",
    sides: "穴子の押し寿しは定食の組み合わせとして登場。サイドには、鶏つくね・こんにゃく・ちくわなどのおでんや、そら豆を甘辛く煮含めた香川の郷土料理「しょうゆ豆」もあります。"
  },
  "moriya-symbol-tower": {
    noodle: "完全手打ちの生地を空回しなどの工程で鍛え、弾力のある食感に仕上げます。温かいかけではしなやかさ、冷たいざる・ぶっかけでは麺のコシと歯切れが分かりやすく、同じ麺でも食べ方で印象が変わります。",
    broth: "伊吹島のいりこ、北海道産昆布、鯖節やうるめ節などの節類を組み合わせ、軟水でゆっくり旨みを引き出す出汁。かけうどんは汁をたっぷり味わう一杯、ぶっかけは少量の濃い出汁で麺を主役にする食べ方です。",
    tempura: "衣は素材の食感を生かすように工夫し、麺のゆで上がりに合わせて揚げるスタイル。シンボルタワー店の名物「かき揚げおろし」は瀬戸内海の小海老を使った大きなかき揚げが特徴です。",
    sides: "鳴門わかめなどのトッピングを使った一杯のほか、温泉玉子やちくわ天など、うどんに合わせる具材も選択肢。天ぷらを追加するか、かけ・ざる・ぶっかけのシンプルな一杯にするかで食べ方を組み立てられます。"
  }
};

const featureMap: Record<string, string[]> = {
  yamadaya:["ランチ","ディナー","うどん","天ぷら","郷土料理","家族・グループ","観光途中","駐車場あり"],
  "awa-no-irodori-bizan":["ランチ","ディナー","郷土料理","地元食材","個室","予約可","駅近","家族・グループ"],
  "ikkou-akitamachi":["ディナー","郷土料理","地元食材","個室","予約可"],
  "toritotai-naruto":["ランチ","ディナー","ラーメン","駅近","ひとり利用"],
  "ikkaku-marugame":["ランチ","ディナー","郷土料理","駅近","家族・グループ"],
  "moriya-symbol-tower":["ランチ","ディナー","うどん","天ぷら","駅近","観光途中"],
  "taiya-mitsuhama":["ランチ","郷土料理","地元食材","予約可","観光途中"],
  "kadoya-uwajima":["ランチ","ディナー","郷土料理","魚介・海鮮","駅近","予約可"],
  "goshiki-matsuyama":["ランチ","ディナー","郷土料理","魚介・海鮮","個室","予約可"],
  "hozumi-tei-uwajima":["ランチ","ディナー","郷土料理","魚介・海鮮","駅近","予約可"],
  "myojinmaru-hirome":["ランチ","ディナー","魚介・海鮮","ひとり利用","観光途中"],
  "tsukasa-kochi-honten":["ランチ","ディナー","郷土料理","魚介・海鮮","個室","予約可"],
  "katsuo-bune-tataki-dojo":["ランチ","郷土料理","魚介・海鮮","体験あり","家族・グループ","駐車場あり"]
};


type AdditionalVenueSeed = {
  slug:string; name:string; englishName:string; prefecture:string; area:string;
  venueType:"restaurant"|"cafe"; category:string; foodGroup:string; description:string;
  signatureDishes:string[]; address:string; phone:string; officialUrl:string; officialInfoUrl:string;
  menuUrl:string; instagramUrl:string; hours:string[]; closed:string; parking:string; seats:string;
  reservation:string; access:string; priceGuide:string; menu:RestaurantMenuItem[]; features:string[]; tags:string[];
};
function makeAdditionalVenue(input:AdditionalVenueSeed):Restaurant {
  return {
    ...input, image:"", imageNote:"店舗写真の掲載条件・許諾を確認できていないため、現時点では写真を掲載していません。",
    imageCredit:"", imageSourceUrl:"",
    mapUrl:"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(input.name+" "+input.address),
    instagramPosts:[], lastVerified:"2026-12-21", editorialStatus:"field-review-pending"
  };
}
const additionalVenues:Restaurant[]=[
 makeAdditionalVenue({
  slug:"oboke-mannaka-restaurant",name:"レストラン 大歩危峡まんなか",englishName:"RESTAURANT OBOKEKYO MANNAKA",
  prefecture:"徳島",area:"三好市・大歩危峡",venueType:"restaurant",category:"祖谷そば・川魚料理",foodGroup:"郷土料理・川魚",
  description:"大歩危峡の遊覧船乗り場に隣接するレストラン。窓の外に吉野川の渓谷を眺めながら、地元の川魚料理や祖谷そばなど、山と川の食文化を取り入れた食事を楽しめます。遊覧船や道の駅・土産店と合わせて立ち寄りやすい一軒です。",
  signatureDishes:["祖谷そば","川魚の塩焼き","地元食材を使った定食"],
  address:"〒779-5451 徳島県三好市山城町西宇1520",phone:"0883-84-1211",
  officialUrl:"https://mannaka.co.jp/restaurant/",officialInfoUrl:"https://mannaka.co.jp/restaurant/",menuUrl:"https://mannaka.co.jp/restaurant/",instagramUrl:"",
  hours:["9:00〜17:00（料理のラストオーダー16:00。天候・設備等により変更の場合あり）"],
  closed:"通常の営業案内に加え、天候・設備状況による臨時変更があります。訪問当日に公式案内をご確認ください。",
  parking:"遊覧船・土産店と共用の駐車場あり。",seats:"席数は公式案内で未確認。",reservation:"予約条件は施設へ直接ご確認ください。",
  access:"JR大歩危駅から車で約5分。大歩危峡観光の立ち寄り拠点に隣接。",
  priceGuide:"メニュー・価格は季節や仕入れで変更される場合があります。店頭・公式案内でご確認ください。",
  menu:[
   {id:"mannaka-iya-soba",name:"祖谷そば",description:"祖谷地方で親しまれる、そばの風味を楽しむ郷土の麺料理。",category:"郷土料理"},
   {id:"mannaka-river-fish",name:"川魚の塩焼き",description:"吉野川流域の食文化を感じる川魚料理。魚種や提供状況は季節・仕入れによります。",category:"川魚"},
   {id:"mannaka-local-set",name:"地元食材の定食",description:"地元食材を使った食事メニュー。内容は当日のメニューをご確認ください。",category:"定食"}
  ],
  features:["ランチ","郷土料理","魚介・海鮮","観光途中","家族・グループ","駐車場あり"],
  tags:["徳島グルメ","大歩危峡","祖谷そば","川魚","渓谷ビュー"]
 }),
 makeAdditionalVenue({
  slug:"hidekura-nibankan",name:"珈琲日出蔵 二番館",englishName:"COFFEE HIDEKURA NIBANKAN",
  prefecture:"徳島",area:"徳島市・佐古",venueType:"cafe",category:"自家焙煎コーヒー・喫茶",foodGroup:"コーヒー・喫茶",
  description:"JR佐古駅近くにある、日出蔵グループの喫茶店。スペシャルティコーヒーを自家焙煎し、一杯ずつハンドドリップで提供。食事メニューや手づくりスイーツもそろい、モーニングから午後のカフェタイムまで幅広く利用できます。",
  signatureDishes:["自家焙煎スペシャルティコーヒー","ハンドドリップコーヒー","手づくりフード＆スイーツ"],
  address:"〒770-0011 徳島県徳島市北佐古一番町58-1",phone:"088-677-8080",
  officialUrl:"https://hidekura-group.co.jp/cafe/",officialInfoUrl:"https://hidekura-group.co.jp/about/",menuUrl:"https://hidekura-group.co.jp/cafe/",instagramUrl:"https://www.instagram.com/hidekuraofficial/",
  hours:["月〜金・祝：10:00〜18:00（フード・ドリンクL.O.17:30）","土・日：9:00〜18:00（フード・ドリンクL.O.17:30）"],
  closed:"水曜日（祝日の場合は営業し、翌日振替休業の案内）。最新情報は公式サイトをご確認ください。",
  parking:"40台。",seats:"83席（公式案内）。",reservation:"予約の可否・条件は店舗へ直接ご確認ください。",
  access:"JR徳島線・佐古駅から徒歩約1分。",
  priceGuide:"公式サイトに掲載されたメニューを紹介しています。価格は改定される場合があるため、店頭・公式メニューでご確認ください。",
  menu:[
   {id:"hidekura-specialty",name:"スペシャルティコーヒー",description:"スペシャルティコーヒー豆を丁寧に自家焙煎し、ハンドドリップで提供。",category:"コーヒー"},
   {id:"hidekura-morning",name:"モーニングメニュー",description:"朝の時間帯に楽しめるセットメニュー。内容は店舗の最新メニューをご確認ください。",category:"モーニング"},
   {id:"hidekura-food",name:"食事メニュー",description:"丼もの・トースト・パスタなど、喫茶と食事の両方に対応したフードメニュー。",category:"食事"},
   {id:"hidekura-sweets",name:"手づくりスイーツ",description:"自家製スイーツを中心としたデザート。季節や当日の品ぞろえは店舗へご確認ください。",category:"スイーツ"}
  ],
  features:["朝食・モーニング","ランチ","カフェタイム","スイーツ","駅近","駐車場あり"],
  tags:["徳島カフェ","佐古駅","スペシャルティコーヒー","自家焙煎","モーニング"]
 }),
 makeAdditionalVenue({
  slug:"jakoya-takamatsu",name:"海鮮食堂 じゃこや",englishName:"JAKOYA SEAFOOD DINING",
  prefecture:"香川",area:"高松市・牟礼",venueType:"restaurant",category:"瀬戸内海鮮・定食",foodGroup:"魚介・海鮮料理",
  description:"道の駅「源平の里むれ」にある海鮮食堂。瀬戸内海の魚介を中心に、刺身や丼、小鉢を組み合わせた食事を提供しています。地元の食材を家庭的な料理で味わえる、ドライブ途中にも立ち寄りやすい店です。",
  signatureDishes:["ハマチづけ丼","刺身・魚介の定食","日替わりの魚料理"],
  address:"〒761-0123 香川県高松市牟礼町原631-7 道の駅 源平の里むれ内",phone:"087-845-6080",
  officialUrl:"https://www.genpei-mure.jp/pages/23/",officialInfoUrl:"https://sanukinoshoku.jp/restaurant/海鮮食堂じゃこや/",menuUrl:"https://sanukinoshoku.jp/restaurant/海鮮食堂じゃこや/",instagramUrl:"",
  hours:["11:00〜14:00（土・日・祝は15:00までの案内）"],
  closed:"道の駅・店舗の休業案内をご確認ください。案内媒体により定休日表記に差があるため、来店前の確認をおすすめします。",
  parking:"道の駅の駐車場を利用。",seats:"約90席（掲載案内）。",reservation:"予約不可の案内。",access:"ことでん志度線・房前駅から徒歩圏。車では高松東IC・志度IC方面からアクセス。",
  priceGuide:"価格は改定される場合があります。最新のメニュー・価格は店舗でご確認ください。",
  menu:[
   {id:"jakoya-hamachi-zuke",name:"ハマチづけ丼",description:"醤油ベースのタレに漬けたハマチを主役にした丼。",category:"海鮮丼"},
   {id:"jakoya-sashimi",name:"刺身定食",description:"瀬戸内の魚介を中心とする刺身とご飯を楽しむ定食。",category:"定食"},
   {id:"jakoya-seasonal",name:"日替わり魚料理",description:"その日の仕入れや季節に合わせた魚料理。",category:"魚料理"}
  ],
  features:["ランチ","郷土料理","魚介・海鮮","ひとり利用","家族・グループ","駐車場あり","観光途中"],
  tags:["香川グルメ","瀬戸内海鮮","ハマチづけ丼","道の駅","高松"]
 }),
 makeAdditionalVenue({
  slug:"tako-no-makura",name:"珈琲とおやつ タコのまくら",englishName:"TAKO NO MAKURA",
  prefecture:"香川",area:"小豆島・池田",venueType:"cafe",category:"自家焙煎コーヒー・古民家カフェ",foodGroup:"コーヒー・焼き菓子",
  description:"小豆島の海辺に建つ、古民家を改装した小さなカフェ。店主が手廻し焙煎機で焙煎するコーヒーと、素材にこだわった手づくりのおやつが楽しめます。季節によって営業形態が変わり、夏はかき氷を中心に営業します。",
  signatureDishes:["手廻し焙煎コーヒー","自家製のおやつ・焼き菓子","夏季のかき氷"],
  address:"〒761-4301 香川県小豆郡小豆島町池田1336",phone:"0879-62-9511",
  officialUrl:"https://takomaku88.com/",officialInfoUrl:"https://takomaku88.com/",menuUrl:"https://takomaku88.com/",instagramUrl:"",
  hours:["7〜9月：水・木・金・土 11:00〜16:30（L.O.16:00）","10〜6月：月内の営業週が限られるため、公式Instagramで当月の営業日をご確認ください。"],
  closed:"固定の週休ではありません。10〜6月は月ごとに営業日が変わります。公式Instagramの営業カレンダーをご確認ください。",
  parking:"駐車場の利用条件は店舗へご確認ください。",seats:"公式案内をご確認ください。",reservation:"予約条件は公式案内をご確認ください。",
  access:"小豆島町池田。島内の移動手段・バス時刻は事前確認をおすすめします。",
  priceGuide:"提供内容は季節により変わります。価格は店頭・公式案内でご確認ください。",
  menu:[
   {id:"tako-coffee",name:"手廻し焙煎コーヒー",description:"店主が手廻し焙煎機で焙煎するコーヒー。",category:"コーヒー"},
   {id:"tako-homemade",name:"手づくりのおやつ",description:"素材にこだわって作るケーキや焼き菓子。提供時期は営業案内をご確認ください。",category:"スイーツ"},
   {id:"tako-shaved-ice",name:"かき氷",description:"夏季（7〜9月）はかき氷を中心とした営業形態。",category:"夏季限定"}
  ],
  features:["カフェタイム","スイーツ","季節限定","海辺・島","テイクアウト"],
  tags:["小豆島カフェ","古民家カフェ","自家焙煎","手づくりおやつ","かき氷"]
 }),
 makeAdditionalVenue({
  slug:"taimeshi-maki-matsuyama",name:"鯛めし 槇 松山店",englishName:"TAIMESHI MAKI MATSUYAMA",
  prefecture:"愛媛",area:"松山市・湊町",venueType:"restaurant",category:"愛媛の鯛めし",foodGroup:"鯛めし・魚介料理",
  description:"松山市駅から徒歩圏の鯛めし専門店。愛媛の鯛を主役にした郷土料理を味わえます。鯛がなくなり次第終了する時間帯があるため、ランチ・ディナーともに提供状況を事前に確認して訪ねたい一軒です。",
  signatureDishes:["鯛めし","鯛を使った季節の料理"],
  address:"〒790-0012 愛媛県松山市湊町5丁目4-10 村上ビル1F",phone:"089-941-8340",
  officialUrl:"https://taimeshi-maki.com/",officialInfoUrl:"https://taimeshi-maki.com/",menuUrl:"https://taimeshi-maki.com/",instagramUrl:"",
  hours:["昼：11:30〜14:00","夜：18:00〜（鯛がなくなり次第終了）"],
  closed:"火曜日・不定休あり。最新の営業日は公式案内をご確認ください。",
  parking:"専用駐車場の案内は公式サイトで確認できません。周辺の有料駐車場をご利用ください。",
  seats:"公式案内をご確認ください。",reservation:"予約条件は店舗へ直接ご確認ください。",
  access:"伊予鉄道・松山市駅から徒歩約1分。",
  priceGuide:"提供内容・価格は変更される場合があります。松山店の最新案内をご確認ください。",
  menu:[
   {id:"maki-taimeshi",name:"鯛めし",description:"愛媛の鯛を主役にした郷土料理。盛り付け・食べ方は店舗の案内をご確認ください。",category:"郷土料理"},
   {id:"maki-seasonal",name:"季節の鯛料理",description:"鯛の仕入れや季節に応じた料理。内容は当日のメニューをご確認ください。",category:"魚料理"}
  ],
  features:["ランチ","ディナー","郷土料理","魚介・海鮮","駅近"],
  tags:["愛媛グルメ","松山","鯛めし","郷土料理","松山市駅"]
 }),
 makeAdditionalVenue({
  slug:"cafe-bc-matsuyama",name:"CAFÉ BC",englishName:"CAFÉ BC",
  prefecture:"愛媛",area:"松山市・大街道",venueType:"cafe",category:"コーヒー・モーニング",foodGroup:"カフェ・洋食",
  description:"松山市の大街道商店街近くにあるカフェ。朝のモーニングからパスタランチ、コーヒーまで、街歩きの合間に利用しやすい一軒です。営業時間・定休日は月ごとに変動する場合があるため、公式Instagramで最新情報を確認してください。",
  signatureDishes:["モーニングセット","パスタランチ","コーヒー"],
  address:"〒790-0004 愛媛県松山市大街道2丁目2-20",phone:"089-945-9295",
  officialUrl:"https://cafebc.base.ec/",officialInfoUrl:"https://cafebc.base.ec/about",menuUrl:"https://cafebc.base.ec/",instagramUrl:"",
  hours:["9:00〜18:00","モーニング：9:00〜14:30","パスタランチ：11:30〜14:30（夏季休止の案内あり）"],
  closed:"木曜日、金曜日（月2回不定休の案内あり）。最新の営業日は公式Instagramをご確認ください。",
  parking:"公式案内に専用駐車場の記載なし。",seats:"公式案内をご確認ください。",reservation:"電話で席の予約を受け付ける案内があります。",
  access:"伊予鉄道・大街道駅から徒歩圏。",
  priceGuide:"メニュー・価格は公式オンライン案内または店頭でご確認ください。",
  menu:[
   {id:"cafebc-morning",name:"モーニングセット",description:"9:00〜14:30の朝食メニュー。内容は店舗の最新案内をご確認ください。",category:"モーニング"},
   {id:"cafebc-pasta",name:"パスタランチセット",description:"11:30〜14:30に提供されるランチセット。夏季休止の案内があります。",category:"ランチ"},
   {id:"cafebc-coffee",name:"コーヒー",description:"街歩きの休憩に楽しめるカフェドリンク。",category:"ドリンク"}
  ],
  features:["朝食・モーニング","ランチ","カフェタイム","駅近"],
  tags:["松山カフェ","大街道","モーニング","パスタランチ","コーヒー"]
 }),
 makeAdditionalVenue({
  slug:"nishimura-shouten-kochi",name:"市場レストラン 西村商店",englishName:"ICHIBA RESTAURANT NISHIMURA SHOTEN",
  prefecture:"高知",area:"高知市・葛島",venueType:"restaurant",category:"土佐の鮮魚・定食",foodGroup:"鰹・海鮮料理",
  description:"高知市葛島にある市場レストラン。県内各地の港から仕入れる鮮魚を使った刺身・鰹のたたき・海鮮丼のほか、肉料理や麺類まで定食の選択肢が豊富です。ランチと夜営業があり、当日の限定メニューも公式サイトで案内されています。",
  signatureDishes:["刺身定食","鰹のたたき定食","海鮮丼"],
  address:"〒781-8121 高知県高知市葛島2丁目7-20",phone:"088-855-8794",
  officialUrl:"https://nishimurashoten-kochi.com/",officialInfoUrl:"https://nishimurashoten-kochi.com/",menuUrl:"https://nishimurashoten-kochi.com/menu/",instagramUrl:"",
  hours:["昼：11:00〜15:00（L.O.14:30）","夜：17:30〜20:30（L.O.20:00）","土曜夜：17:30〜21:00（L.O.20:30）"],
  closed:"火曜日の夜。臨時変更は公式案内をご確認ください。",
  parking:"25台。",seats:"80席。",reservation:"予約条件・受付可能時間は公式お知らせをご確認ください。",
  access:"とさでん交通・県立美術館通停留場から徒歩約2分。",
  priceGuide:"公式メニューに税込価格が掲載されています。仕入れ・期間限定メニューにより変更されるため、最新メニューをご確認ください。",
  menu:[
   {id:"nishimura-sashimi",name:"お刺身定食",description:"旬の鮮魚を盛り合わせた定食。魚種は仕入れにより変わります。",category:"定食"},
   {id:"nishimura-katsuo",name:"鰹のタタキ定食",description:"高知名物の鰹のたたきを主役にした定食。",category:"定食"},
   {id:"nishimura-kaisen-don",name:"海鮮丼定食",description:"その日の魚介を楽しむ丼もの。",category:"丼・ごはん"},
   {id:"nishimura-mini-tataki",name:"ミニタタキ丼定食",description:"鰹のたたきを小ぶりの丼で楽しむセット。",category:"丼・ごはん"}
  ],
  features:["ランチ","ディナー","郷土料理","魚介・海鮮","家族・グループ","駐車場あり"],
  tags:["高知グルメ","市場レストラン","鮮魚","鰹のたたき","海鮮丼"]
 }),
 makeAdditionalVenue({
  slug:"mephistopheles-kochi",name:"メフィストフェレス",englishName:"MEPHISTOPHELES",
  prefecture:"高知",area:"高知市・帯屋町",venueType:"cafe",category:"喫茶・カフェ",foodGroup:"コーヒー・喫茶",
  description:"高知市の帯屋町商店街にある現代企業社のカフェ。朝の時間帯から夜まで営業し、街なか散策や買い物の休憩に立ち寄りやすい喫茶店です。席の予約は受け付けていないため、混雑時は時間に余裕をもって訪ねましょう。",
  signatureDishes:["コーヒー","喫茶メニュー","軽食・スイーツ"],
  address:"〒780-0841 高知県高知市帯屋町2丁目5-23",phone:"088-823-7871",
  officialUrl:"https://gendaikigyosha.co.jp/locations/mephistopheles/",officialInfoUrl:"https://gendaikigyosha.co.jp/locations/mephistopheles/",menuUrl:"https://gendaikigyosha.co.jp/locations/mephistopheles/",instagramUrl:"",
  hours:["平日：9:00〜21:00（L.O.20:30）","土・日・祝：8:00〜21:00（L.O.20:30）"],
  closed:"定休日なしの案内。臨時休業は公式案内をご確認ください。",
  parking:"専用駐車場なし。近隣のコインパーキングをご利用ください。",seats:"公式案内をご確認ください。",reservation:"席の予約は受け付けていません。",
  access:"高知市・帯屋町2丁目。ひろめ市場・高知城エリアからの街歩きに組み込みやすい立地。",
  priceGuide:"メニュー・価格は店舗の公式案内・店頭でご確認ください。",
  menu:[
   {id:"mephis-coffee",name:"コーヒー",description:"喫茶時間の定番ドリンク。",category:"ドリンク"},
   {id:"mephis-cafe-meal",name:"喫茶・軽食メニュー",description:"休憩や食事に利用できるカフェメニュー。内容は当日のメニューをご確認ください。",category:"軽食"},
   {id:"mephis-sweets",name:"スイーツ",description:"カフェタイムに楽しめる甘味。提供内容は店頭でご確認ください。",category:"スイーツ"}
  ],
  features:["朝食・モーニング","ランチ","ディナー","カフェタイム","スイーツ","駅近","観光途中"],
  tags:["高知カフェ","帯屋町","喫茶店","街歩き","コーヒー"]
 })
];

export const restaurants: Restaurant[] = [...baseRestaurants, ...cafeRestaurants, ...additionalVenues].map((restaurant) => ({
  ...restaurant,
  venueType: restaurant.venueType || "restaurant",
  features: restaurant.features || featureMap[restaurant.slug] || [],
  instagramPosts: restaurant.instagramPosts || [],
  udonProfile: restaurant.udonProfile || udonProfiles[restaurant.slug],
  menu: [...restaurant.menu, ...(menuAdditions[restaurant.slug] || [])]
}));
