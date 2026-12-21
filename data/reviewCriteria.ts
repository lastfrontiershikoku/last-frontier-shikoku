export type ReviewSpotType = "restaurant" | "cafe" | "onsen" | "place" | "temple" | "artfest" | "island";
export type Criterion = {key:string;ja:string;en:string;ko:string;description:string};
export const reviewCriteria:Record<ReviewSpotType,Criterion[]> = {
 restaurant:[
  {key:"taste",ja:"味・料理の完成度",en:"Food quality & flavour",ko:"맛과 음식 완성도",description:"味付け、食材、調理、看板料理の満足度"},
  {key:"local_identity",ja:"土地らしさ・郷土性",en:"Local character",ko:"지역다움·향토성",description:"その土地ならではの食材・料理・文化を感じられたか"},
  {key:"hospitality",ja:"接客・もてなし",en:"Hospitality",ko:"접객·환대",description:"スタッフの対応、説明、気配り"},
  {key:"value",ja:"価格と満足度",en:"Value for money",ko:"가격 대비 만족도",description:"価格、量、内容を総合した納得感"},
  {key:"atmosphere",ja:"空間・居心地",en:"Atmosphere",ko:"공간·분위기",description:"店内の雰囲気、清潔感、席の快適さ"},
  {key:"signature",ja:"名物・看板料理",en:"Signature dishes",ko:"대표 메뉴",description:"看板料理や地域メニューを試す価値"}
 ],
 cafe:[
  {key:"coffee",ja:"コーヒー・ドリンク",en:"Coffee & drinks",ko:"커피·음료",description:"豆・抽出・味・ドリンクの個性"},
  {key:"sweets",ja:"スイーツ・軽食",en:"Sweets & light meals",ko:"디저트·간단한 식사",description:"甘味、焼き菓子、軽食の満足度"},
  {key:"view",ja:"景色・ロケーション",en:"View & location",ko:"경치·위치",description:"海・山・町並みなど立地の魅力"},
  {key:"comfort",ja:"居心地・滞在性",en:"Comfort & stay",ko:"편안함·체류성",description:"席、音、照明、長居のしやすさ"},
  {key:"service",ja:"接客・サービス",en:"Service",ko:"서비스",description:"注文、案内、提供のスムーズさ"},
  {key:"value",ja:"価格と満足度",en:"Value for money",ko:"가격 대비 만족도",description:"価格、量、空間を含めた満足度"}
 ],
 onsen:[
  {key:"water",ja:"湯の個性・泉質体験",en:"Character of the water",ko:"온천수의 개성·수질 체험",description:"湯ざわり、香り、温度、掲示された泉質の体験"},
  {key:"baths",ja:"浴槽・湯めぐり",en:"Baths & bathing options",ko:"탕·온천 시설",description:"内湯、露天、貸切など浴槽の魅力"},
  {key:"cleanliness",ja:"清潔感",en:"Cleanliness",ko:"청결도",description:"浴室、脱衣所、共用部の清潔さ"},
  {key:"scenery",ja:"景観・開放感",en:"Scenery & openness",ko:"경관·개방감",description:"渓谷、海、山、庭など湯からの眺め"},
  {key:"facilities",ja:"設備・休憩環境",en:"Facilities & rest areas",ko:"시설·휴식 공간",description:"洗い場、備品、休憩所、バリアフリーなど"},
  {key:"crowding",ja:"混雑・落ち着き",en:"Crowding & calm",ko:"혼잡도·여유로움",description:"訪問時の混み具合、静かさ、待ち時間"}
 ],
 place:[
  {key:"uniqueness",ja:"ここならではの魅力",en:"Distinctive appeal",ko:"이곳만의 매력",description:"他の場所では得られない個性や体験"},
  {key:"scenery",ja:"景色・自然環境",en:"Scenery & nature",ko:"경치·자연환경",description:"眺望、自然、季節ごとの表情"},
  {key:"experience",ja:"現地体験の充実度",en:"On-site experience",ko:"현장 체험의 만족도",description:"展示、アクティビティ、見学・散策の内容"},
  {key:"access",ja:"アクセス・移動",en:"Access & transport",ko:"접근성·이동",description:"公共交通、駐車場、徒歩動線、案内"},
  {key:"facilities",ja:"施設・安全・案内",en:"Facilities & information",ko:"시설·안전·안내",description:"トイレ、休憩、案内表示、安全面"},
  {key:"value",ja:"費用と満足度",en:"Cost & value",ko:"비용 대비 만족도",description:"入場料、体験料、移動費に対する満足度"}
 ],
 temple:[
  {key:"atmosphere",ja:"札所の雰囲気・精神性",en:"Atmosphere & spiritual character",ko:"사찰 분위기·정신성",description:"境内の空気感、歴史、祈りの場としての魅力"},
  {key:"history",ja:"歴史・建築・文化",en:"History & architecture",ko:"역사·건축·문화",description:"建築、仏像、文化財、由緒への理解"},
  {key:"welcome",ja:"参拝者への対応",en:"Welcome for pilgrims",ko:"순례자 환대",description:"案内、声かけ、巡拝者への配慮"},
  {key:"route",ja:"遍路道・アクセス",en:"Pilgrimage route & access",ko:"순례길·접근성",description:"歩き遍路・車遍路の動線、道標、交通"},
  {key:"facilities",ja:"参拝設備・納経環境",en:"Visitor facilities",ko:"참배 시설·납경 환경",description:"納経所、トイレ、休憩所、駐車場など"},
  {key:"surroundings",ja:"周辺環境・景観",en:"Surroundings & scenery",ko:"주변 환경·경관",description:"門前、山並み、境内からの眺め"}
 ],
 artfest:[
  {key:"artworks",ja:"作品・展示の魅力",en:"Artworks & exhibitions",ko:"작품·전시의 매력",description:"作品の印象、質、テーマ、展示の伝わりやすさ"},
  {key:"site",ja:"場所と作品の一体感",en:"Art in its setting",ko:"장소와 작품의 조화",description:"島・港・集落の風景と作品の関係"},
  {key:"community",ja:"地域・住民との接点",en:"Local connection",ko:"지역·주민과의 접점",description:"地域文化、住民、歴史とのつながり"},
  {key:"route",ja:"会場回遊・移動",en:"Venue route & transport",ko:"회장 이동·동선",description:"港からの移動、作品間の距離、回遊しやすさ"},
  {key:"information",ja:"案内・鑑賞サポート",en:"Visitor information",ko:"안내·관람 지원",description:"案内表示、作品解説、スタッフのサポート"},
  {key:"crowding",ja:"混雑・待ち時間",en:"Crowding & waiting",ko:"혼잡도·대기 시간",description:"入場待ち、船便、チケット、会場の混雑"}
 ],
 island:[
  {key:"landscape",ja:"島の景観・自然",en:"Island scenery & nature",ko:"섬의 경관·자연",description:"海岸、集落、山、島ならではの風景"},
  {key:"ferry",ja:"船便・島へのアクセス",en:"Ferry & access",ko:"선박·섬 접근성",description:"航路、便数、港の案内、乗船のしやすさ"},
  {key:"mobility",ja:"島内移動・回遊",en:"Getting around the island",ko:"섬 안 이동·순환",description:"徒歩、自転車、バス、レンタカーなど"},
  {key:"culture",ja:"島の文化・暮らし",en:"Island culture & life",ko:"섬의 문화·생활",description:"歴史、産業、集落、住民との交流"},
  {key:"food",ja:"食・買い物",en:"Food & shopping",ko:"음식·쇼핑",description:"島の食材、飲食店、商店、営業時間"},
  {key:"convenience",ja:"旅行者向け設備",en:"Visitor facilities",ko:"여행자 편의시설",description:"トイレ、休憩、案内、キャッシュレス等"}
 ]
};
export const reviewSpotTypes:ReviewSpotType[]=["restaurant","cafe","onsen","place","temple","artfest","island"];
export function isReviewSpotType(value:string):value is ReviewSpotType{return reviewSpotTypes.includes(value as ReviewSpotType);}
export function criterionLabel(item:Criterion,locale:"ja"|"en"|"ko"){return item[locale];}
export function inferReviewType(category:string,venueType?:string):ReviewSpotType{
 if(venueType==="cafe"||category.includes("カフェ"))return "cafe";
 if(category.includes("温泉")||category.includes("温浴"))return "onsen";
 if(category.includes("グルメ")||category.includes("料理")||category.includes("うどん")||category.includes("鯛")||category.includes("カツオ"))return "restaurant";
 return "place";
}
