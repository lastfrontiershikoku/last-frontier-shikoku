export type Place = {
  slug: string;
  name: string;
  area: string;
  category: string;
  enCategory: string;
  description: string;
  image: string;
  imageCredit: string;
  imageSourceUrl: string;
  imageNote?: string;
  tags: string[];
  price: string;
  duration: string;
};

export const places: Place[] = [
  {
    slug: "naruto-whirlpools",
    name: "鳴門の渦潮",
    area: "徳島",
    category: "絶景・自然",
    enCategory: "Nature",
    description: "潮の満ち引きが生み出す、世界有数のダイナミックな渦潮。",
    image: "https://www.awanavi.jp/wp-content/uploads/attachment/21461.jpg",
    imageCredit: "写真提供：徳島県観光協会（阿波ナビ）",
    imageSourceUrl: "https://www.awanavi.jp/archives/gallery/20963",
    imageNote: "阿波ナビ公式フォトギャラリー「鳴門の渦潮」の写真です。",
    tags: ["絶景", "自然", "家族旅行"],
    price: "観潮船は有料",
    duration: "約1〜2時間"
  },
  {
    slug: "sanuki-udon",
    name: "讃岐うどん巡り",
    area: "香川",
    category: "グルメ",
    enCategory: "Food",
    description: "店ごとに異なる麺のコシと出汁を楽しむ、香川の定番体験。",
    image: "https://www.my-kagawa.jp/photo/thumbnail/10000410?v=2b6d9f023dc9b39c73bb1c935fd772be88ddaa78",
    imageCredit: "写真提供：（公社）香川県観光協会",
    imageSourceUrl: "https://www.my-kagawa.jp/photo/10000410",
    imageNote: "香川県観光協会フォトダウンロード「釜玉うどん」の写真です。",
    tags: ["うどん", "ローカルフード", "食べ歩き"],
    price: "¥300〜",
    duration: "半日〜"
  },
  {
    slug: "dogo-onsen",
    name: "道後温泉",
    area: "愛媛",
    category: "温泉",
    enCategory: "Onsen",
    description: "歴史ある温泉街で、湯上がりの散策まで楽しむ。",
    image: "https://www.iyokannet.jp/photo/download/1189/1ed5d3ec602ef5d09d1c77be37911d10146b3ba8",
    imageCredit: "写真提供：愛媛県（いよ観ネット・フォトギャラリー）",
    imageSourceUrl: "https://www.iyokannet.jp/photo/1189",
    imageNote: "いよ観ネット公式フォトギャラリー「道後温泉本館13」の写真です。",
    tags: ["温泉", "歴史", "街歩き"],
    price: "入浴施設により異なる",
    duration: "約2〜3時間"
  },
  {
    slug: "shimanto-river",
    name: "四万十川",
    area: "高知",
    category: "絶景・自然",
    enCategory: "Nature",
    description: "清流と山々が織りなす風景。カヌーや沈下橋巡りも。",
    image: "",
    imageCredit: "高知県観光コンベンション協会フォトライブラリー（許諾申請前）",
    imageSourceUrl: "https://kochi-tabi.jp/corp/photo_library.html?id=88",
    imageNote: "四万十川の公式写真は個別申請・許可が必要なため、許諾取得まで画像を掲載していません。",
    tags: ["清流", "アクティビティ", "ドライブ"],
    price: "散策無料",
    duration: "半日〜1日"
  },
  {
    slug: "shodoshima-cafe",
    name: "小豆島の海辺カフェ",
    area: "香川",
    category: "カフェ",
    enCategory: "Cafes",
    description: "瀬戸内海を眺めながら、島時間を味わうカフェ巡り。",
    image: "https://www.my-kagawa.jp/photo/thumbnail/10000166?v=ba4162ac43e074b2164727128f3837eee7110d55",
    imageCredit: "写真提供：（公社）香川県観光協会",
    imageSourceUrl: "https://www.my-kagawa.jp/photo/10000166",
    imageNote: "香川県観光協会フォトダウンロード「エンジェルロード」の写真です。カフェ店舗の写真ではありません。",
    tags: ["カフェ", "瀬戸内海", "島旅"],
    price: "¥1,000〜",
    duration: "約1〜2時間"
  },
  {
    slug: "iya-valley",
    name: "祖谷渓・かずら橋",
    area: "徳島",
    category: "絶景・自然",
    enCategory: "Nature",
    description: "深い渓谷と秘境感あふれる山里をめぐる。",
    image: "https://www.awanavi.jp/wp-content/uploads/attachment/20271.JPG",
    imageCredit: "写真提供：徳島県観光協会（阿波ナビ）",
    imageSourceUrl: "https://www.awanavi.jp/archives/gallery/20832",
    imageNote: "阿波ナビ公式フォトギャラリー「祖谷渓」の写真です。",
    tags: ["秘境", "絶景", "ドライブ"],
    price: "施設により異なる",
    duration: "半日〜1日"
  },
  {
    slug: "katsuo-kochi",
    name: "高知・かつおのたたき",
    area: "高知",
    category: "グルメ",
    enCategory: "Food",
    description: "藁焼きの香ばしさと、土地ごとの食べ方を楽しむ高知の名物。",
    image: "",
    imageCredit: "高知県観光コンベンション協会フォトライブラリー（許諾申請前）",
    imageSourceUrl: "https://kochi-tabi.jp/corp/photo_library.html?id=26",
    imageNote: "カツオのタタキの公式写真は個別申請・許可が必要なため、許諾取得まで画像を掲載していません。",
    tags: ["郷土料理", "海鮮", "ローカルフード"],
    price: "店舗により異なる",
    duration: "約1時間"
  },
  {
    slug: "shimanami-kaido",
    name: "しまなみ海道",
    area: "愛媛",
    category: "アクティビティ",
    enCategory: "Activities",
    description: "島々を橋でつなぐ、瀬戸内海のサイクリングルート。",
    image: "https://www.iyokannet.jp/photo/download/2970/d6582c9e5a0deba07767f4288aaf415ec9f844cd",
    imageCredit: "写真提供：愛媛県（いよ観ネット・フォトギャラリー）",
    imageSourceUrl: "https://www.iyokannet.jp/photo/2970",
    imageNote: "いよ観ネット公式フォトギャラリー「しまなみ海道来島海峡第三大橋」の写真です。",
    tags: ["サイクリング", "島旅", "絶景"],
    price: "レンタル等は別途",
    duration: "半日〜1日"
  }
];