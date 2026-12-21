"use client";

import { useMemo, useState } from "react";
import { photoAssets } from "../data/photoAssets";

type Locale = "ja" | "en" | "ko";
type GuideProps = { locale?: Locale };
const copy = {
  ja: {
    templesKicker: "THE SACRED ROUTE / SHIKOKU, JAPAN",
    templesTitle: "四国八十八ヶ所",
    templesLead: "弘法大師・空海ゆかりの八十八の札所を、番号順にたどる四国遍路の総合ガイド。四県の「道場」を越えて、寺院の所在地や巡拝の基本情報をまとめました。",
    searchTemple: "札所名・番号・市町村で検索",
    allPrefectures: "四県すべて",
    results: "札所",
    map: "地図",
    reviewLink: "口コミを見る・投稿する",
    templeNote: "札所の正式な参拝時間、納経受付、駐車場、行事予定は寺院ごとに異なります。出発前に各寺院・霊場会の最新案内をご確認ください。第66番雲辺寺は「涅槃の道場」に含まれますが、所在地は徳島県三好市です。",
    triennaleKicker: "CONTEMPORARY ART / SETO INLAND SEA",
    triennaleTitle: "瀬戸内国際芸術祭",
    triennaleLead: "瀬戸内海の島々と沿岸部を舞台に、現代アートを通して地域の暮らしや風景に出会う芸術祭。次回2028年の会期と、現時点で発表されている17エリアを整理しました。",
    islandKicker: "ISLAND ENCYCLOPEDIA / SHIKOKU",
    islandTitle: "四国の島々",
    islandLead: "瀬戸内海に浮かぶ島々から、太平洋側の離島まで。四国4県の公的な離島資料・主要島資料をもとに、島名と所在自治体をまとめた島旅ディレクトリです。",
    searchIsland: "島名・市町村・諸島名で検索",
    islandCount: "掲載島・島嶼",
    sources: "資料・公式案内",
    official: "公式情報",
    all: "すべて",
    seasons: ["すべて", "全会期", "春会期", "夏会期", "秋会期"],
    spring: "春会期",
    summer: "夏会期",
    autumn: "秋会期",
    fullSeason: "全会期",
    upcoming: "NEXT EDITION / 2028",
    dateLabel: "開催予定期間",
    areaLabel: "発表済み会場",
    status: "現時点での公表情報",
    scheduleNote: "作品・参加アーティスト・各会場の開館日や休館日などは今後順次発表されます。会場構成は検討中の内容を含むため、訪問計画の前に必ず公式サイトで最新情報を確認してください。",
    islandScope: "掲載範囲について",
    islandScopeText: "「すべての島」は、干出岩や名称のない岩礁まで含めると境界が一定せず、航路・観光情報としても実用的ではありません。このページでは、香川県が公表する有人島24島と無人島等の島名一覧、国土交通省の四国各県の離島紹介、国土地理院が示す主な島を収録しています。小さな岩礁・無名島を含む地理上の全島リストではありません。",
    ferryNote: "船便・運航日・島内交通は季節や事業者により変わります。出発前に自治体・航路事業者の最新情報をご確認ください。",
    islandCategories: ["すべて", "有人島", "無人島・岩礁", "公的離島紹介", "主な地理上の島"],
    city: "所在地",
    type: "資料区分",
    islandMap: "地図で探す",
    pilgrimageStages: [
      ["徳島県", "発心の道場", "第1番〜第23番", "23札所"],
      ["高知県", "修行の道場", "第24番〜第39番", "16札所"],
      ["愛媛県", "菩提の道場", "第40番〜第65番", "26札所"],
      ["香川県", "涅槃の道場", "第66番〜第88番", "23札所"]
    ]
  },
  en: {
    templesKicker: "THE SACRED ROUTE / SHIKOKU, JAPAN",
    templesTitle: "The Shikoku 88 Temple Pilgrimage",
    templesLead: "A field guide to the 88 temples associated with Kobo Daishi (Kukai), arranged in pilgrimage order with prefecture and municipality details.",
    searchTemple: "Search by temple, number or municipality",
    allPrefectures: "All four prefectures",
    results: "temples",
    map: "Map",
    reviewLink: "Read & write reviews",
    templeNote: "Opening hours, stamp-office hours, parking and special events vary by temple. Check each temple or the pilgrimage association before travelling. Temple 66, Unpenji, belongs to the Kagawa pilgrimage stage but is physically located in Miyoshi, Tokushima.",
    triennaleKicker: "CONTEMPORARY ART / SETO INLAND SEA",
    triennaleTitle: "Setouchi Triennale",
    triennaleLead: "A contemporary art festival across islands and coastal communities of the Seto Inland Sea. Explore the announced dates and 17 areas for the next edition in 2028.",
    islandKicker: "ISLAND ENCYCLOPEDIA / SHIKOKU",
    islandTitle: "Islands of Shikoku",
    islandLead: "From the Seto Inland Sea to the Pacific coast, explore island names and municipalities across Tokushima, Kagawa, Ehime and Kochi.",
    searchIsland: "Search by island or municipality",
    islandCount: "listed islands",
    sources: "Sources & official information",
    official: "Official information",
    all: "All",
    seasons: ["All", "All sessions", "Spring", "Summer", "Autumn"],
    spring: "Spring",
    summer: "Summer",
    autumn: "Autumn",
    fullSeason: "All sessions",
    upcoming: "NEXT EDITION / 2028",
    dateLabel: "Scheduled dates",
    areaLabel: "Announced venues",
    status: "Information announced so far",
    scheduleNote: "Artists, individual artworks, opening days and venue-specific details will be announced later. Venue plans are subject to change; check the official website before planning a visit.",
    islandScope: "Scope of this directory",
    islandScopeText: "There is no single practical definition of every island when unnamed rocks and reefs are included. This guide combines Kagawa's official lists of 24 inhabited islands and named uninhabited islets, MLIT's remote-island directory for the four prefectures, and major islands identified by the Geospatial Information Authority of Japan. It is not a census of every unnamed rock or islet.",
    ferryNote: "Ferry services, operating days and local transport change by season and operator. Check municipal and ferry-operator updates before departure.",
    islandCategories: ["All", "Inhabited islands", "Uninhabited islets & rocks", "Official remote-island directory", "Other major islands"],
    city: "Municipality",
    type: "Source category",
    islandMap: "Find on map",
    pilgrimageStages: [
      ["Tokushima", "The Way of Awakening", "Temples 1–23", "23 temples"],
      ["Kochi", "The Way of Practice", "Temples 24–39", "16 temples"],
      ["Ehime", "The Way of Bodhi", "Temples 40–65", "26 temples"],
      ["Kagawa", "The Way of Nirvana", "Temples 66–88", "23 temples"]
    ]
  },
  ko: {
    templesKicker: "THE SACRED ROUTE / SHIKOKU, JAPAN",
    templesTitle: "시코쿠 88개 사찰 순례",
    templesLead: "고보 다이시(구카이)와 인연이 있는 88개 사찰을 순례 번호 순서와 현·시정촌 정보로 정리한 가이드입니다.",
    searchTemple: "사찰명·번호·지역 검색",
    allPrefectures: "시코쿠 4개 현 전체",
    results: "개 사찰",
    map: "지도",
    reviewLink: "후기 보기·작성",
    templeNote: "참배 시간, 납경 접수, 주차장, 행사 일정은 사찰마다 다릅니다. 방문 전 각 사찰 및 순례 협회의 최신 안내를 확인하세요. 66번 운펜지는 가가와 순례 구간에 속하지만 실제 소재지는 도쿠시마현 미요시시입니다.",
    triennaleKicker: "CONTEMPORARY ART / SETO INLAND SEA",
    triennaleTitle: "세토우치 국제예술제",
    triennaleLead: "세토 내해의 섬과 해안 마을을 무대로 펼쳐지는 현대미술 축제입니다. 다음 개최인 2028년의 일정과 현재 발표된 17개 지역을 정리했습니다.",
    islandKicker: "ISLAND ENCYCLOPEDIA / SHIKOKU",
    islandTitle: "시코쿠의 섬들",
    islandLead: "세토 내해의 섬부터 태평양 연안의 외딴섬까지. 시코쿠 4개 현의 공식 자료를 바탕으로 섬 이름과 소재 지자체를 정리했습니다.",
    searchIsland: "섬 이름·지자체 검색",
    islandCount: "개 섬·도서",
    sources: "자료 및 공식 안내",
    official: "공식 정보",
    all: "전체",
    seasons: ["전체", "모든 회기", "봄 회기", "여름 회기", "가을 회기"],
    spring: "봄 회기",
    summer: "여름 회기",
    autumn: "가을 회기",
    fullSeason: "모든 회기",
    upcoming: "NEXT EDITION / 2028",
    dateLabel: "개최 예정 기간",
    areaLabel: "발표된 개최 지역",
    status: "현재까지 공개된 정보",
    scheduleNote: "작품·참여 작가·각 개최지의 개관일과 휴관일 등은 추후 순차적으로 발표됩니다. 개최 지역은 변경될 수 있으므로 방문 계획 전에 공식 사이트에서 최신 정보를 확인하세요.",
    islandScope: "수록 범위 안내",
    islandScopeText: "이름 없는 암초와 간출암까지 포함하면 '모든 섬'의 범위를 하나로 정하기 어렵습니다. 이 가이드는 가가와현이 공개한 유인도 24개와 무인 소도서 목록, 국토교통성의 시코쿠 각 현 외딴섬 소개, 국토지리원 자료의 주요 섬을 수록합니다. 이름 없는 암초까지 모두 조사한 지리 목록은 아닙니다.",
    ferryNote: "선박 운항과 섬 내 교통은 계절과 사업자에 따라 달라집니다. 출발 전 지자체 및 선박 운영사의 최신 정보를 확인하세요.",
    islandCategories: ["전체", "유인도", "무인도·암초", "공식 외딴섬 목록", "주요 지리 섬"],
    city: "소재 지자체",
    type: "자료 구분",
    islandMap: "지도에서 찾기",
    pilgrimageStages: [
      ["도쿠시마현", "발심의 도량", "1~23번", "23개 사찰"],
      ["고치현", "수행의 도량", "24~39번", "16개 사찰"],
      ["에히메현", "보리의 도량", "40~65번", "26개 사찰"],
      ["가가와현", "열반의 도량", "66~88번", "23개 사찰"]
    ]
  }
} as const;

type Temple = { n:number; name:string; prefecture:string; city:string; dojo:string };
const temples:Temple[] = [
{n:1,name:"霊山寺",prefecture:"徳島",city:"鳴門市",dojo:"発心の道場"},
{n:2,name:"極楽寺",prefecture:"徳島",city:"鳴門市",dojo:"発心の道場"},
{n:3,name:"金泉寺",prefecture:"徳島",city:"板野町",dojo:"発心の道場"},
{n:4,name:"大日寺",prefecture:"徳島",city:"板野町",dojo:"発心の道場"},
{n:5,name:"地蔵寺",prefecture:"徳島",city:"板野町",dojo:"発心の道場"},
{n:6,name:"安楽寺",prefecture:"徳島",city:"上板町",dojo:"発心の道場"},
{n:7,name:"十楽寺",prefecture:"徳島",city:"阿波市",dojo:"発心の道場"},
{n:8,name:"熊谷寺",prefecture:"徳島",city:"阿波市",dojo:"発心の道場"},
{n:9,name:"法輪寺",prefecture:"徳島",city:"阿波市",dojo:"発心の道場"},
{n:10,name:"切幡寺",prefecture:"徳島",city:"阿波市",dojo:"発心の道場"},
{n:11,name:"藤井寺",prefecture:"徳島",city:"吉野川市",dojo:"発心の道場"},
{n:12,name:"焼山寺",prefecture:"徳島",city:"神山町",dojo:"発心の道場"},
{n:13,name:"大日寺",prefecture:"徳島",city:"徳島市",dojo:"発心の道場"},
{n:14,name:"常楽寺",prefecture:"徳島",city:"徳島市",dojo:"発心の道場"},
{n:15,name:"国分寺",prefecture:"徳島",city:"徳島市",dojo:"発心の道場"},
{n:16,name:"観音寺",prefecture:"徳島",city:"徳島市",dojo:"発心の道場"},
{n:17,name:"井戸寺",prefecture:"徳島",city:"徳島市",dojo:"発心の道場"},
{n:18,name:"恩山寺",prefecture:"徳島",city:"小松島市",dojo:"発心の道場"},
{n:19,name:"立江寺",prefecture:"徳島",city:"小松島市",dojo:"発心の道場"},
{n:20,name:"鶴林寺",prefecture:"徳島",city:"勝浦町",dojo:"発心の道場"},
{n:21,name:"太龍寺",prefecture:"徳島",city:"阿南市",dojo:"発心の道場"},
{n:22,name:"平等寺",prefecture:"徳島",city:"阿南市",dojo:"発心の道場"},
{n:23,name:"薬王寺",prefecture:"徳島",city:"美波町",dojo:"発心の道場"},
{n:24,name:"最御崎寺",prefecture:"高知",city:"室戸市",dojo:"修行の道場"},
{n:25,name:"津照寺",prefecture:"高知",city:"室戸市",dojo:"修行の道場"},
{n:26,name:"金剛頂寺",prefecture:"高知",city:"室戸市",dojo:"修行の道場"},
{n:27,name:"神峯寺",prefecture:"高知",city:"安田町",dojo:"修行の道場"},
{n:28,name:"大日寺",prefecture:"高知",city:"香南市",dojo:"修行の道場"},
{n:29,name:"国分寺",prefecture:"高知",city:"南国市",dojo:"修行の道場"},
{n:30,name:"善楽寺",prefecture:"高知",city:"高知市",dojo:"修行の道場"},
{n:31,name:"竹林寺",prefecture:"高知",city:"高知市",dojo:"修行の道場"},
{n:32,name:"禅師峰寺",prefecture:"高知",city:"南国市",dojo:"修行の道場"},
{n:33,name:"雪蹊寺",prefecture:"高知",city:"高知市",dojo:"修行の道場"},
{n:34,name:"種間寺",prefecture:"高知",city:"高知市",dojo:"修行の道場"},
{n:35,name:"清瀧寺",prefecture:"高知",city:"土佐市",dojo:"修行の道場"},
{n:36,name:"青龍寺",prefecture:"高知",city:"土佐市",dojo:"修行の道場"},
{n:37,name:"岩本寺",prefecture:"高知",city:"四万十町",dojo:"修行の道場"},
{n:38,name:"金剛福寺",prefecture:"高知",city:"土佐清水市",dojo:"修行の道場"},
{n:39,name:"延光寺",prefecture:"高知",city:"宿毛市",dojo:"修行の道場"},
{n:40,name:"観自在寺",prefecture:"愛媛",city:"愛南町",dojo:"菩提の道場"},
{n:41,name:"龍光寺",prefecture:"愛媛",city:"宇和島市",dojo:"菩提の道場"},
{n:42,name:"仏木寺",prefecture:"愛媛",city:"宇和島市",dojo:"菩提の道場"},
{n:43,name:"明石寺",prefecture:"愛媛",city:"西予市",dojo:"菩提の道場"},
{n:44,name:"大寶寺",prefecture:"愛媛",city:"久万高原町",dojo:"菩提の道場"},
{n:45,name:"岩屋寺",prefecture:"愛媛",city:"久万高原町",dojo:"菩提の道場"},
{n:46,name:"浄瑠璃寺",prefecture:"愛媛",city:"松山市",dojo:"菩提の道場"},
{n:47,name:"八坂寺",prefecture:"愛媛",city:"松山市",dojo:"菩提の道場"},
{n:48,name:"西林寺",prefecture:"愛媛",city:"松山市",dojo:"菩提の道場"},
{n:49,name:"浄土寺",prefecture:"愛媛",city:"松山市",dojo:"菩提の道場"},
{n:50,name:"繁多寺",prefecture:"愛媛",city:"松山市",dojo:"菩提の道場"},
{n:51,name:"石手寺",prefecture:"愛媛",city:"松山市",dojo:"菩提の道場"},
{n:52,name:"太山寺",prefecture:"愛媛",city:"松山市",dojo:"菩提の道場"},
{n:53,name:"円明寺",prefecture:"愛媛",city:"松山市",dojo:"菩提の道場"},
{n:54,name:"延命寺",prefecture:"愛媛",city:"今治市",dojo:"菩提の道場"},
{n:55,name:"南光坊",prefecture:"愛媛",city:"今治市",dojo:"菩提の道場"},
{n:56,name:"泰山寺",prefecture:"愛媛",city:"今治市",dojo:"菩提の道場"},
{n:57,name:"栄福寺",prefecture:"愛媛",city:"今治市",dojo:"菩提の道場"},
{n:58,name:"仙遊寺",prefecture:"愛媛",city:"今治市",dojo:"菩提の道場"},
{n:59,name:"国分寺",prefecture:"愛媛",city:"今治市",dojo:"菩提の道場"},
{n:60,name:"横峰寺",prefecture:"愛媛",city:"西条市",dojo:"菩提の道場"},
{n:61,name:"香園寺",prefecture:"愛媛",city:"西条市",dojo:"菩提の道場"},
{n:62,name:"宝寿寺",prefecture:"愛媛",city:"西条市",dojo:"菩提の道場"},
{n:63,name:"吉祥寺",prefecture:"愛媛",city:"西条市",dojo:"菩提の道場"},
{n:64,name:"前神寺",prefecture:"愛媛",city:"西条市",dojo:"菩提の道場"},
{n:65,name:"三角寺",prefecture:"愛媛",city:"四国中央市",dojo:"菩提の道場"},
{n:66,name:"雲辺寺",prefecture:"徳島",city:"三好市",dojo:"涅槃の道場"},
{n:67,name:"大興寺",prefecture:"香川",city:"三豊市",dojo:"涅槃の道場"},
{n:68,name:"神恵院",prefecture:"香川",city:"観音寺市",dojo:"涅槃の道場"},
{n:69,name:"観音寺",prefecture:"香川",city:"観音寺市",dojo:"涅槃の道場"},
{n:70,name:"本山寺",prefecture:"香川",city:"三豊市",dojo:"涅槃の道場"},
{n:71,name:"弥谷寺",prefecture:"香川",city:"三豊市",dojo:"涅槃の道場"},
{n:72,name:"曼荼羅寺",prefecture:"香川",city:"善通寺市",dojo:"涅槃の道場"},
{n:73,name:"出釈迦寺",prefecture:"香川",city:"善通寺市",dojo:"涅槃の道場"},
{n:74,name:"甲山寺",prefecture:"香川",city:"善通寺市",dojo:"涅槃の道場"},
{n:75,name:"善通寺",prefecture:"香川",city:"善通寺市",dojo:"涅槃の道場"},
{n:76,name:"金倉寺",prefecture:"香川",city:"善通寺市",dojo:"涅槃の道場"},
{n:77,name:"道隆寺",prefecture:"香川",city:"多度津町",dojo:"涅槃の道場"},
{n:78,name:"郷照寺",prefecture:"香川",city:"宇多津町",dojo:"涅槃の道場"},
{n:79,name:"天皇寺",prefecture:"香川",city:"坂出市",dojo:"涅槃の道場"},
{n:80,name:"国分寺",prefecture:"香川",city:"高松市",dojo:"涅槃の道場"},
{n:81,name:"白峯寺",prefecture:"香川",city:"坂出市",dojo:"涅槃の道場"},
{n:82,name:"根香寺",prefecture:"香川",city:"高松市",dojo:"涅槃の道場"},
{n:83,name:"一宮寺",prefecture:"香川",city:"高松市",dojo:"涅槃の道場"},
{n:84,name:"屋島寺",prefecture:"香川",city:"高松市",dojo:"涅槃の道場"},
{n:85,name:"八栗寺",prefecture:"香川",city:"高松市",dojo:"涅槃の道場"},
{n:86,name:"志度寺",prefecture:"香川",city:"さぬき市",dojo:"涅槃の道場"},
{n:87,name:"長尾寺",prefecture:"香川",city:"さぬき市",dojo:"涅槃の道場"},
{n:88,name:"大窪寺",prefecture:"香川",city:"さぬき市",dojo:"涅槃の道場"}
];

type ArtArea = { name:string; place:string; prefecture:string; season:"全会期"|"春会期"|"夏会期"|"秋会期"; note:string };
const artAreas:ArtArea[] = [
{name:"直島",place:"香川県直島町",prefecture:"香川",season:"全会期",note:"美術館や屋外作品が点在する、芸術祭を代表するアートの島。"},
{name:"豊島",place:"香川県土庄町",prefecture:"香川",season:"全会期",note:"棚田や海辺の集落と、自然・建築・アートが呼応する島。"},
{name:"女木島",place:"香川県高松市",prefecture:"香川",season:"全会期",note:"高松港から船で渡る、集落と海辺を歩いて巡る島。"},
{name:"男木島",place:"香川県高松市",prefecture:"香川",season:"全会期",note:"坂道や路地、港の風景と作品を楽しむ島。"},
{name:"小豆島",place:"香川県小豆島町・土庄町",prefecture:"香川",season:"全会期",note:"海岸線や集落、醤油・オリーブなどの地域文化に出会う大きな島。"},
{name:"大島",place:"香川県高松市",prefecture:"香川",season:"全会期",note:"ハンセン病療養所の歴史と、記憶を伝える作品に向き合う島。"},
{name:"犬島",place:"岡山県岡山市",prefecture:"岡山",season:"全会期",note:"精錬所の産業遺産と現代アートが共存する島。"},
{name:"高松港エリア",place:"香川県高松市",prefecture:"香川",season:"全会期",note:"島々への玄関口。港周辺の作品や案内拠点をめぐるエリア。"},
{name:"宇野港エリア",place:"岡山県玉野市",prefecture:"岡山",season:"全会期",note:"直島などへの玄関口となる港とまちのアートエリア。"},
{name:"瀬戸大橋エリア",place:"香川県坂出市周辺",prefecture:"香川",season:"春会期",note:"春会期の会場として発表された沿岸エリア。"},
{name:"志度・津田エリア",place:"香川県さぬき市",prefecture:"香川",season:"春会期",note:"海辺の景観と地域の文化資源を生かす春会期エリア。"},
{name:"引田エリア",place:"香川県東かがわ市",prefecture:"香川",season:"春会期",note:"歴史的な町並みや港の風景が残る春会期エリア。"},
{name:"本島",place:"香川県丸亀市",prefecture:"香川",season:"秋会期",note:"塩飽水軍や廻船で栄えた歴史を持つ塩飽諸島の島。"},
{name:"高見島",place:"香川県多度津町",prefecture:"香川",season:"秋会期",note:"斜面の集落や石垣、島の暮らしを感じる秋会期エリア。"},
{name:"粟島",place:"香川県三豊市",prefecture:"香川",season:"秋会期",note:"港や旧海員学校など、島の記憶と作品をたどる島。"},
{name:"伊吹島",place:"香川県観音寺市",prefecture:"香川",season:"秋会期",note:"いりこ漁で知られる島。独自の食文化や景観にも注目。"},
{name:"宇多津エリア",place:"香川県宇多津町",prefecture:"香川",season:"秋会期",note:"島だけでなく沿岸のまちも会場となる、秋会期のエリア。"}
];

type IslandScope = "有人島"|"無人島・岩礁"|"公的離島紹介"|"主な地理上の島";
type Island = { prefecture:string; city:string; name:string; scope:IslandScope; group?:string };
const islandRows:[string,string,string,IslandScope,string?][] = [
["徳島","鳴門市","大毛島","主な地理上の島","鳴門海峡・大鳴門橋周辺"],
["徳島","鳴門市","島田島","主な地理上の島","鳴門海峡周辺"],
["徳島","鳴門市","高島","主な地理上の島","鳴門市"],
["徳島","阿南市","小勝島","主な地理上の島","阿南市"],
["徳島","阿南市","伊島","公的離島紹介","国土交通省の離島紹介"],
["徳島","牟岐町","出羽島","公的離島紹介","国土交通省の離島紹介"],
["徳島","海陽町","竹ヶ島","主な地理上の島","海陽町の海辺"],
["徳島","鳴門市","大島","主な地理上の島","鳴門市"],
["香川","土庄町・小豆島町","小豆島","有人島","小豆島地域"],
["香川","土庄町","小豊島","有人島","小豆島地域"],
["香川","土庄町","豊島","有人島","小豆島地域・芸術祭会場"],
["香川","土庄町","沖之島","有人島","小豆島地域"],
["香川","直島町","直島","有人島","直島諸島・芸術祭会場"],
["香川","直島町","屏風島","有人島","直島諸島"],
["香川","直島町","向島","有人島","直島諸島"],
["香川","高松市","大島","有人島","芸術祭会場"],
["香川","高松市","男木島","有人島","芸術祭会場"],
["香川","高松市","女木島","有人島","芸術祭会場"],
["香川","坂出市","櫃石島","有人島","瀬戸大橋周辺"],
["香川","坂出市","岩黒島","有人島","瀬戸大橋周辺"],
["香川","坂出市","与島","有人島","瀬戸大橋周辺"],
["香川","坂出市","小与島","有人島","塩飽諸島"],
["香川","丸亀市","本島","有人島","塩飽諸島・芸術祭会場"],
["香川","丸亀市","牛島","有人島","塩飽諸島"],
["香川","丸亀市","広島","有人島","塩飽諸島"],
["香川","丸亀市","手島","有人島","塩飽諸島"],
["香川","丸亀市","小手島","有人島","塩飽諸島"],
["香川","多度津町","佐柳島","有人島","塩飽諸島"],
["香川","多度津町","高見島","有人島","塩飽諸島・芸術祭会場"],
["香川","三豊市","粟島","有人島","芸術祭会場"],
["香川","三豊市","志々島","有人島","三豊の島々"],
["香川","観音寺市","伊吹島","有人島","芸術祭会場"],
["香川","高松市","小槌島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","高松市","大槌島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","高松市","矢竹島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","高松市","弁天島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","高松市","兜島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","高松市","鎧島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","高松市","稲毛島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","高松市","高島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","丸亀市","上真島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","丸亀市","長島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","丸亀市","向島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","丸亀市","弁天島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","丸亀市","烏小島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","丸亀市","白石","無人島・岩礁","香川県公表の無人島一覧"],
["香川","丸亀市","羽節岩","無人島・岩礁","香川県公表の無人島一覧"],
["香川","丸亀市","下真島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","坂出市","小瀬居島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","坂出市","室木島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","坂出市","羽佐島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","坂出市","小裸島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","坂出市","三つ子島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","坂出市","歩渡島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","坂出市","大裸島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","坂出市","鍋島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","坂出市","二面島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","観音寺市","円上島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","観音寺市","股島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","観音寺市","小股島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","さぬき市","鷹島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","さぬき市","名古島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","さぬき市","猿子島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","東かがわ市","毛無島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","東かがわ市","通念島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","東かがわ市","松島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","東かがわ市","女郎島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","東かがわ市","一子島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","東かがわ市","双子島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","東かがわ市","丸亀島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","東かがわ市","女島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","東かがわ市","絹島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","三豊市","唐島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","三豊市","丸山島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","三豊市","三玉岩","無人島・岩礁","香川県公表の無人島一覧"],
["香川","三豊市","大蔦島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","三豊市","小蔦島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","土庄町","弁天島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","土庄町","大島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","土庄町小部","小島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","土庄町","葛島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","土庄町","千振島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","土庄町小海","小島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","土庄町","アアラ島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","土庄町","大余島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","土庄町","中余島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","土庄町","小豆島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","土庄町","中之島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","小豆島町福田","小島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","小豆島町","福部島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","小豆島町苗羽","弁天島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","小豆島町瀬戸","小島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","小豆島町","風ノ子島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","小豆島町","城ヶ島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","小豆島町室生","弁天島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","小豆島町","花寿波島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","直島町","尾鷹島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","直島町","柏島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","直島町","牛ヶ首島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","直島町","ハタゴ島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","直島町","家島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","直島町","局島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","直島町","六郎島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","直島町","杵島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","直島町","安野島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","直島町","喜兵衛島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","直島町","葛島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","直島町","京の上葛島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","直島町","下烏島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","直島町","松島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","直島町","上烏島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","直島町","荒神島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","直島町","寺島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","直島町","牛ノ子岩","無人島・岩礁","香川県公表の無人島一覧"],
["香川","直島町","俎石","無人島・岩礁","香川県公表の無人島一覧"],
["香川","直島町","帆掛石","無人島・岩礁","香川県公表の無人島一覧"],
["香川","直島町","井島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","直島町","丸山島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","直島町","中山島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","直島町","揚島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","多度津町","小島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","多度津町","二面島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","多度津町","亀笠島","無人島・岩礁","香川県公表の無人島一覧"],
["香川","多度津町","岩島","無人島・岩礁","香川県公表の無人島一覧"],
["愛媛","上島町","魚島","公的離島紹介","魚島群島"],
["愛媛","上島町","高井神島","公的離島紹介","魚島群島"],
["愛媛","上島町","弓削島","公的離島紹介","上島諸島"],
["愛媛","上島町","佐島","公的離島紹介","上島諸島"],
["愛媛","上島町","生名島","公的離島紹介","上島諸島"],
["愛媛","上島町","岩城島","公的離島紹介","上島諸島"],
["愛媛","上島町","赤穂根島","公的離島紹介","上島諸島"],
["愛媛","今治市","鵜島","公的離島紹介","越智諸島"],
["愛媛","今治市","津島","公的離島紹介","越智諸島"],
["愛媛","今治市","大下島","公的離島紹介","関前諸島"],
["愛媛","今治市","小大下島","公的離島紹介","関前諸島"],
["愛媛","今治市","来島","公的離島紹介","来島群島"],
["愛媛","今治市","小島","公的離島紹介","来島群島"],
["愛媛","今治市","馬島","公的離島紹介","来島群島"],
["愛媛","今治市","比岐島","公的離島紹介","来島群島"],
["愛媛","新居浜市","新居大島","公的離島紹介","新居大島"],
["愛媛","松山市","安居島","公的離島紹介","忽那諸島"],
["愛媛","松山市","興居島","公的離島紹介","忽那諸島"],
["愛媛","松山市","野忽那島","公的離島紹介","忽那諸島"],
["愛媛","松山市","睦月島","公的離島紹介","忽那諸島"],
["愛媛","松山市","中島","公的離島紹介","忽那諸島"],
["愛媛","松山市","怒和島","公的離島紹介","忽那諸島"],
["愛媛","松山市","津和地島","公的離島紹介","忽那諸島"],
["愛媛","松山市","二神島","公的離島紹介","忽那諸島"],
["愛媛","松山市","釣島","公的離島紹介","忽那諸島"],
["愛媛","大洲市","青島","公的離島紹介","青島"],
["愛媛","八幡浜市","大島","公的離島紹介","宇和海諸島"],
["愛媛","宇和島市","戸島","公的離島紹介","宇和海諸島"],
["愛媛","宇和島市","日振島","公的離島紹介","宇和海諸島"],
["愛媛","宇和島市","嘉島","公的離島紹介","宇和海諸島"],
["愛媛","宇和島市","竹ケ島","公的離島紹介","宇和海諸島"],
["高知","宿毛市","沖の島","公的離島紹介","宿毛市沖の島"],
["高知","宿毛市","鵜来島","公的離島紹介","宿毛市沖の島"],
["高知","宿毛市","大島","主な地理上の島","宿毛市周辺"],
["高知","大月町","柏島","主な地理上の島","橋で結ばれた島"]
];

function mapsUrl(query:string){return "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(query);}
function reviewHref(type:string,slug:string,name:string,area:string,locale:Locale){const prefix=locale==="ja"?"":"/"+locale;return prefix+"/reviews?type="+encodeURIComponent(type)+"&slug="+encodeURIComponent(slug)+"&name="+encodeURIComponent(name)+"&area="+encodeURIComponent(area);}
const prefectures = ["徳島","香川","愛媛","高知"];
const prefectureLabel = (value:string, locale:Locale) => {
 const names:Record<string,{en:string;ko:string}> = {
  徳島:{en:"Tokushima",ko:"도쿠시마"}, 香川:{en:"Kagawa",ko:"가가와"}, 愛媛:{en:"Ehime",ko:"에히메"}, 高知:{en:"Kochi",ko:"고치"}, 岡山:{en:"Okayama",ko:"오카야마"}
 };
 return locale==="ja" ? value : names[value]?.[locale] || value;
};

export function Shikoku88Guide({locale="ja"}:GuideProps){
 const t=copy[locale];
 const [prefecture,setPrefecture]=useState("all");
 const [query,setQuery]=useState("");
 const filtered=useMemo(()=>temples.filter(item=>
  (prefecture==="all"||item.prefecture===prefecture) &&
  (item.name+item.prefecture+item.city+item.n+item.dojo).toLowerCase().includes(query.trim().toLowerCase())
 ),[prefecture,query]);
 return <main className="special-guide-page pilgrimage-page">
  <section className="special-guide-hero" style={{backgroundImage:"linear-gradient(90deg,rgba(9,39,56,.82),rgba(9,39,56,.28)),url("+photoAssets.shikokuKarst.src+")"}}>
   <div className="special-guide-hero-inner">
    <span>{t.templesKicker}</span>
    <h1>{t.templesTitle}</h1>
    <p>{t.templesLead}</p>
    <a href="#temple-directory" className="special-guide-hero-link">EXPLORE THE 88 TEMPLES ↓</a>
   </div>
  </section>
  <div className="special-guide-content section-wrap">
   <div className="special-guide-eyebrow">THE FOUR PILGRIMAGE DOJO</div>
   <div className="pilgrimage-stage-grid">
    {t.pilgrimageStages.map((stage,index)=><article className="pilgrimage-stage-card" key={stage[0]}>
     <span>0{index+1} / {stage[2]}</span><small>{stage[0]}</small><h2>{stage[1]}</h2><strong>{stage[3]}</strong>
    </article>)}
   </div>
   <section id="temple-directory" className="special-directory-block">
    <div className="special-section-heading"><div><span className="special-guide-eyebrow">THE COMPLETE TEMPLE DIRECTORY</span><h2>88 temples, <em>one journey.</em></h2></div><div className="special-count"><b>{filtered.length.toString().padStart(2,"0")}</b><span>/ 88</span></div></div>
    <div className="special-filter-bar">
     <div className="special-filter-pills">
      <button className={prefecture==="all"?"active":""} onClick={()=>setPrefecture("all")}>{t.allPrefectures}</button>
      {prefectures.map(p=><button key={p} className={prefecture===p?"active":""} onClick={()=>setPrefecture(p)}>{prefectureLabel(p,locale)}</button>)}
     </div>
     <input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.searchTemple} aria-label={t.searchTemple}/>
    </div>
    <div className="temple-grid">
     {filtered.map(item=><article className="temple-card" key={item.n}>
      <div className="temple-number">{String(item.n).padStart(2,"0")}</div>
      <div className="temple-card-copy"><span>{prefectureLabel(item.prefecture,locale)} · {item.city}</span><h3>{item.name}</h3><small>{item.dojo}</small></div>
      <a href={mapsUrl(item.name+" "+item.city+" "+item.prefecture+"県")} target="_blank" rel="noreferrer" aria-label={item.name+" "+t.map}>{t.map} ↗</a>
      <a className="guide-review-link" href={reviewHref("temple","temple-"+String(item.n).padStart(2,"0"),item.name,item.prefecture+"県・"+item.city,locale)}>{t.reviewLink} ↗</a>
     </article>)}
    </div>
    {filtered.length===0&&<p className="special-empty">該当する札所がありません。検索語を変えてください。</p>}
   </section>
   <aside className="special-note"><b>VISITING NOTES</b><p>{t.templeNote}</p></aside>
   <div className="special-sources"><span>{t.sources}</span><a href="https://shikoku-tourism.com/feature/ohenro/ohenro" target="_blank" rel="noreferrer">ツーリズム四国・四国遍路特集 ↗</a><a href="https://88shikokuhenro.jp/" target="_blank" rel="noreferrer">四国八十八ヶ所霊場会 ↗</a></div>
  </div>
 </main>;
}

export function SetouchiTriennaleGuide({locale="ja"}:GuideProps){
 const t=copy[locale];
 const [season,setSeason]=useState("all");
 const filtered=useMemo(()=>artAreas.filter(area=>season==="all"||(season==="全会期"?area.season==="全会期":area.season===season)),[season]);
 const labels:Record<string,string>={all:t.all,"全会期":t.fullSeason,"春会期":t.spring,"夏会期":t.summer,"秋会期":t.autumn};
 return <main className="special-guide-page triennale-page">
  <section className="special-guide-hero triennale-hero" style={{backgroundImage:"linear-gradient(90deg,rgba(9,39,56,.78),rgba(9,39,56,.22)),url("+photoAssets.setouchi.src+")"}}>
   <div className="special-guide-hero-inner">
    <span>{t.triennaleKicker}</span>
    <h1>{t.triennaleTitle}</h1>
    <p>{t.triennaleLead}</p>
    <a href="#triennale-2028" className="special-guide-hero-link">DISCOVER 2028 ↘</a>
   </div>
  </section>
  <div className="special-guide-content section-wrap">
   <section id="triennale-2028" className="triennale-overview">
    <div className="triennale-overview-top"><span>{t.upcoming}</span><b>7TH EDITION</b></div>
    <h2>SETOUCHI TRIENNALE <em>2028</em></h2>
    <p className="triennale-lead">瀬戸内国際芸術祭2028は、春・夏・秋の3会期制。2026年8月に開催方針と会場エリアが公表されています。</p>
    <div className="triennale-session-grid">
     <article><span>SPRING / 春</span><strong>4.14 — 5.28</strong><small>45 DAYS</small></article>
     <article><span>SUMMER / 夏</span><strong>7.25 — 8.20</strong><small>27 DAYS</small></article>
     <article><span>AUTUMN / 秋</span><strong>9.29 — 11.12</strong><small>45 DAYS</small></article>
    </div>
    <div className="triennale-total"><strong>117</strong><span>DAYS IN TOTAL · 各会期に週1日の休業日を設定予定</span></div>
   </section>
   <section className="special-directory-block">
    <div className="special-section-heading"><div><span className="special-guide-eyebrow">17 ANNOUNCED VENUE AREAS</span><h2>Islands & <em>coastal towns.</em></h2></div><div className="special-count"><b>{filtered.length.toString().padStart(2,"0")}</b><span>/ 17</span></div></div>
    <div className="special-filter-bar art-filter-bar">
     <div className="special-filter-pills">
      {["all","全会期","春会期","夏会期","秋会期"].map(s=><button key={s} className={season===s?"active":""} onClick={()=>setSeason(s)}>{labels[s]}</button>)}
     </div>
    </div>
    <div className="art-area-grid">
     {filtered.map((area,index)=><article className="art-area-card" key={area.name}>
      <div className="art-area-number">{String(artAreas.indexOf(area)+1).padStart(2,"0")}</div>
      <div className="art-area-tag">{area.season==="全会期"?t.fullSeason:area.season==="春会期"?t.spring:area.season==="夏会期"?t.summer:t.autumn}</div>
      <h3>{area.name}</h3><span>{area.place}</span><p>{area.note}</p>
      <a href={mapsUrl(area.name+" "+area.place)} target="_blank" rel="noreferrer">{t.map} ↗</a>
      <a className="guide-review-link" href={reviewHref("artfest","area-"+String(artAreas.indexOf(area)+1).padStart(2,"0"),area.name,area.place,locale)}>{t.reviewLink} ↗</a>
     </article>)}
    </div>
   </section>
   <aside className="special-note triennale-note"><b>{t.status}</b><p>{t.scheduleNote}</p></aside>
   <div className="special-sources"><span>{t.sources}</span><a href="https://setouchi-artfest.jp/" target="_blank" rel="noreferrer">瀬戸内国際芸術祭 公式サイト ↗</a><a href="https://www.city.tamano.lg.jp/site/setouchitriennaleuno/58151.html" target="_blank" rel="noreferrer">2028開催概要・会場一覧（玉野市） ↗</a><a href="https://www.city.sanuki.lg.jp/soshiki/kankosuishin/gyomu/1/setouchikokusaigeijyutusai2028/7475.html" target="_blank" rel="noreferrer">志度・津田エリアの会期情報（さぬき市） ↗</a></div>
  </div>
 </main>;
}

export function ShikokuIslandGuide({locale="ja"}:GuideProps){
 const t=copy[locale];
 const [prefecture,setPrefecture]=useState("all");
 const [scope,setScope]=useState("all");
 const [query,setQuery]=useState("");
 const filtered=useMemo(()=>islandRows.filter(item=>
  (prefecture==="all"||item[0]===prefecture)&&
  (scope==="all"||item[3]===scope)&&
  (item[0]+item[1]+item[2]+(item[4]||"")).toLowerCase().includes(query.trim().toLowerCase())
 ),[prefecture,scope,query]);
 const categoryLabels:Record<string,string>={all:t.all,"有人島":locale==="ja"?"有人島":locale==="en"?"Inhabited":"유인도","無人島・岩礁":locale==="ja"?"無人島・岩礁":locale==="en"?"Uninhabited islets & rocks":"무인도·암초","公的離島紹介":locale==="ja"?"公的離島紹介":locale==="en"?"Official remote-island directory":"공식 외딴섬 목록","主な地理上の島":locale==="ja"?"主な地理上の島":locale==="en"?"Other major islands":"주요 지리 섬"};
 return <main className="special-guide-page islands-page">
  <section className="special-guide-hero islands-hero" style={{backgroundImage:"linear-gradient(90deg,rgba(9,39,56,.78),rgba(9,39,56,.20)),url("+photoAssets.setouchi.src+")"}}>
   <div className="special-guide-hero-inner">
    <span>{t.islandKicker}</span><h1>{t.islandTitle}</h1><p>{t.islandLead}</p>
    <a href="#island-directory" className="special-guide-hero-link">EXPLORE THE ISLANDS ↓</a>
   </div>
  </section>
  <div className="special-guide-content section-wrap">
   <div className="island-feature-row">
    <div><span className="special-guide-eyebrow">FOUR PREFECTURES / MANY ISLAND STORIES</span><h2>Find your <em>island pace.</em></h2><p>橋で渡る島、船で訪ねる島、集落の暮らしが続く島。名前を知ることから、島旅を始めよう。</p></div>
    <img src={photoAssets.ehime.src} alt="瀬戸内海に島々と橋が連なるしまなみ海道" loading="lazy"/>
   </div>
   <section id="island-directory" className="special-directory-block">
    <div className="special-section-heading"><div><span className="special-guide-eyebrow">THE ISLAND DIRECTORY</span><h2>One sea, <em>many islands.</em></h2></div><div className="special-count"><b>{filtered.length.toString().padStart(3,"0")}</b><span> / {islandRows.length}</span></div></div>
    <div className="special-filter-bar island-filter-bar">
     <div className="special-filter-pills">
      <button className={prefecture==="all"?"active":""} onClick={()=>setPrefecture("all")}>{t.all}</button>
      {prefectures.map(p=><button key={p} className={prefecture===p?"active":""} onClick={()=>setPrefecture(p)}>{prefectureLabel(p,locale)}</button>)}
     </div>
     <div className="special-filter-pills special-filter-pills-secondary">
      {["all","有人島","無人島・岩礁","公的離島紹介","主な地理上の島"].map(s=><button key={s} className={scope===s?"active":""} onClick={()=>setScope(s)}>{categoryLabels[s]}</button>)}
     </div>
     <input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.searchIsland} aria-label={t.searchIsland}/>
    </div>
    <div className="island-results-label"><span>{filtered.length} {t.islandCount}</span><span>ISLANDS / ISLETS / REMOTE ISLANDS</span></div>
    <div className="island-grid">
     {filtered.map((item,index)=><article className="island-card" key={item[0]+"-"+item[1]+"-"+item[2]+"-"+index}>
      <div className="island-card-top"><span>{prefectureLabel(item[0],locale)}</span><small>{item[3]==="有人島"?"INHABITED":item[3]==="無人島・岩礁"?"UNINHABITED / ROCK":item[3]==="公的離島紹介"?"REMOTE ISLAND":"GEOGRAPHIC ISLAND"}</small></div>
      <h3>{item[2]}</h3><p>{item[1]}</p>
      {item[4]&&<span className="island-group">{item[4]}</span>}
      <a href={mapsUrl(item[2]+" "+item[1]+" "+item[0]+"県")} target="_blank" rel="noreferrer">{t.islandMap} ↗</a>
      <a className="guide-review-link" href={reviewHref("island","island-"+String(islandRows.indexOf(item)+1).padStart(3,"0"),item[2],item[0]+"県・"+item[1],locale)}>{t.reviewLink} ↗</a>
     </article>)}
    </div>
    {filtered.length===0&&<p className="special-empty">該当する島がありません。条件を変えて検索してください。</p>}
   </section>
   <aside className="special-note"><b>{t.islandScope}</b><p>{t.islandScopeText}</p><p>{t.ferryNote}</p></aside>
   <div className="special-sources"><span>{t.sources}</span><a href="https://www.pref.kagawa.lg.jp/chiiki/seto-island/island.html" target="_blank" rel="noreferrer">香川県・有人島／無人島一覧 ↗</a><a href="https://www.mlit.go.jp/kokudoseisaku/chirit/ritousyoukai.html" target="_blank" rel="noreferrer">国土交通省・離島紹介 ↗</a><a href="https://www.gsi.go.jp/sikoku/menseki.html" target="_blank" rel="noreferrer">国土地理院・四国地方の主な島の面積 ↗</a></div>
  </div>
 </main>;
}
