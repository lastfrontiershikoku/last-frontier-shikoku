export type EditorialPhoto = {src:string;alt:string;title:string;credit:string;source:string;note?:string};
const photos = {
 setouchi:{src:"https://download.pakutaso.com/shared/img/thumb/yogon1014_TP_V.jpg",alt:"夕暮れの瀬戸内海に架かる来島海峡大橋と島々",title:"来島海峡大橋と瀬戸内の島々",credit:"PAKUTASO / よーごん",source:"https://www.pakutaso.com/en/20230122010content-203.html"},
 udon:{src:"https://download.pakutaso.com/shared/img/thumb/PAK56_turuttoudon_TP_V.jpg",alt:"竹ざるに盛られた艶のある讃岐うどんのイメージ",title:"うどんのある風景",credit:"PAKUTASO / susi-paku",source:"https://www.pakutaso.com/en/20130510135post-2734.html",note:"料理のイメージ写真です。特定の店舗や提供メニューを撮影したものではありません。"},
 onsen:{src:"https://download.pakutaso.com/shared/img/thumb/YAMA_DSC1754_TP_V.jpg",alt:"雪景色に囲まれた平湯温泉の露天風呂",title:"雪景色の露天風呂",credit:"PAKUTASO / 平湯温泉観光協会",source:"https://www.pakutaso.com/en/20170345083post-10752.html",note:"岐阜県・平湯温泉の写真です。四国の個別温泉施設を示す写真ではなく、温泉文化のイメージとして掲載しています。"},
 cafe:{src:"https://download.pakutaso.com/shared/img/thumb/YAMA_DSC0797_TP_V.jpg",alt:"グラスに盛り付けたコーヒーゼリーのカフェスイーツ",title:"カフェのひと休み",credit:"PAKUTASO / 平湯温泉観光協会",source:"https://www.pakutaso.com/en/20170308089post-10817.html",note:"カフェ時間のイメージ写真です。四国の特定店舗で撮影されたものではありません。"},
 seafood:{src:"https://download.pakutaso.com/shared/img/thumb/PK-010A1020_TP_V.jpg",alt:"鮮魚やいくらを盛り合わせた海鮮丼のイメージ",title:"海の幸を味わう",credit:"PAKUTASO / susi-paku",source:"https://www.pakutaso.com/en/20230454109post-46511.html",note:"海鮮料理のイメージ写真です。四国の特定店舗や郷土料理そのものを撮影した写真ではありません。"},
 curry:{src:"https://download.pakutaso.com/shared/img/thumb/A13I7301makinami_TP_V.jpg",alt:"白い皿に盛り付けた日本のカレーライス",title:"スパイスと食の時間",credit:"PAKUTASO / Makinami-san",source:"https://www.pakutaso.com/en/20251010299post-55605.html",note:"カレー料理のイメージ写真です。特定店舗の提供メニューを撮影したものではありません。"},
 setMeal:{src:"https://download.pakutaso.com/shared/img/thumb/SAWA_saikyouteisyoku_TP_V.jpg",alt:"焼き魚とごはん、小鉢を組み合わせた和定食のイメージ",title:"和食のある食卓",credit:"PAKUTASO / sawataro",source:"https://www.pakutaso.com/en/20150959245post-5980.html",note:"和定食のイメージ写真です。四国の特定店舗や実際の提供メニューを撮影したものではありません。"},
 shikokuKarst:{src:"https://upload.wikimedia.org/wikipedia/commons/5/56/Sikokukarusuto_20250724_26.jpg",alt:"夏の四国カルスト・天狗高原の草原と山並み",title:"四国カルスト・天狗高原",credit:"Araiyasushige / Wikimedia Commons",source:"https://commons.wikimedia.org/wiki/File:Sikokukarusuto_20250724_26.jpg",note:"CC0 1.0 Universal Public Domain Dedication"},
 tokushima:{src:"https://www.awanavi.jp/wp-content/uploads/attachment/21461.jpg",alt:"徳島県・鳴門海峡の渦潮",title:"鳴門の渦潮",credit:"写真提供：徳島県観光協会（阿波ナビ）",source:"https://www.awanavi.jp/archives/gallery/20963"},
 kagawa:{src:"https://www.my-kagawa.jp/photo/thumbnail/10000087?v=160e2ef597ed8d086b76bb1557d465c49c9ca3bb",alt:"香川県・栗林公園の庭園風景",title:"栗林公園",credit:"写真提供：（公社）香川県観光協会",source:"https://www.my-kagawa.jp/photo/10000087"},
 ehime:{src:"https://www.iyokannet.jp/photo/download/2970/d6582c9e5a0deba07767f4288aaf415ec9f844cd",alt:"愛媛県・しまなみ海道と来島海峡第三大橋",title:"しまなみ海道",credit:"写真提供：愛媛県（いよ観ネット）",source:"https://www.iyokannet.jp/photo/2970"},
 kochi:{src:"https://tosareihoku-kanko.com/images/photolibrary/otoyo/images2022040617002260.jpg",alt:"高知県嶺北地域・吉野川の風景",title:"吉野川と嶺北の自然",credit:"写真提供：土佐れいほく観光協議会",source:"https://tosareihoku-kanko.com/photo/otoyo/"},
 dogo:{src:"https://www.iyokannet.jp/photo/download/1189/1ed5d3ec602ef5d09d1c77be37911d10146b3ba8",alt:"愛媛県・道後温泉本館",title:"道後温泉本館",credit:"写真提供：愛媛県（いよ観ネット）",source:"https://www.iyokannet.jp/photo/1189"}
} satisfies Record<string,EditorialPhoto>;
export type PhotoAssetKey=keyof typeof photos;
export const photoAssets: Record<PhotoAssetKey,EditorialPhoto> = photos;
export function restaurantPhotoKey(restaurant:{venueType?:string;foodGroup?:string;category?:string;signatureDishes?:string[]}):PhotoAssetKey|null{
 if(restaurant.venueType==="cafe")return "cafe";
 const text=[restaurant.foodGroup,restaurant.category,...(restaurant.signatureDishes||[])].join(" ");
 if(/うどん|麺|そば|ラーメン/.test(text))return "udon";
 if(/カレー|麻婆|スパイス/.test(text))return "curry";
 if(/魚|海鮮|刺身|鯛|寿司|かつお|カツオ/.test(text))return "seafood";
 if(/和食|郷土料理|会席|鶏料理|骨付き|骨付鳥/.test(text))return "setMeal";
 return null;
}
