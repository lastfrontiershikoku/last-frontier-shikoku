import type { Locale } from "./messages";
import type { Restaurant } from "./restaurants";
import type { Onsen } from "./onsen";

type VenueCopy={title:string;summary:string;category:string;signatures:string[]};
const venueCopy:Record<string,Partial<Record<Locale,VenueCopy>>>={
 "yamadaya":{
  en:{title:"UDON HONJIN YAMADAYA",summary:"A long-established Sanuki udon restaurant in Takamatsu, set within a traditional Japanese residence and garden. The setting is part of the experience, alongside the noodles.",category:"Sanuki udon",signatures:["Kama-bukkake udon","Zaru-bukkake udon","Udon set with tempura and anago sushi"]},
  ko:{title:"우동 혼진 야마다야",summary:"다카마쓰의 유서 깊은 사누키 우동 전문점입니다. 전통 가옥과 정원을 함께 즐길 수 있어 식사뿐 아니라 공간 자체도 여행의 일부가 됩니다.",category:"사누키 우동",signatures:["가마 붓카케 우동","자루 붓카케 우동","튀김과 붕장어 초밥을 곁들인 우동 정식"]}
 },
 "awa-no-irodori-bizan":{
  en:{title:"AWA NO IRODORI BIZAN",summary:"A Japanese dining restaurant near Tokushima Station, featuring seasonal ingredients and regional specialities from Tokushima in a relaxed setting.",category:"Tokushima regional cuisine",signatures:["Awa-Odori chicken","Naruto sea bream","Seasonal Tokushima set menus"]},
  ko:{title:"아와노 이로도리 비잔",summary:"도쿠시마역 가까이에 있는 일본 요리점입니다. 아와오도리 닭고기와 나루토 도미 등 도쿠시마 식재료를 계절 메뉴로 선보입니다.",category:"도쿠시마 향토 요리",signatures:["아와오도리 닭고기","나루토 도미","도쿠시마 제철 가이세키"]}
 },
 "ikkou-akitamachi":{
  en:{title:"IKKOU AKITAMACHI",summary:"A Tokushima chicken restaurant known for bone-in Awa-Odori, the prefecture's branded chicken. Its menu also features local beef and seasonal vegetables.",category:"Awa-Odori chicken",signatures:["Charcoal-grilled bone-in Awa-Odori","Awa-Odori chicken dishes","Tokushima seasonal vegetables"]},
  ko:{title:"잇코 아키타마치 본점",summary:"도쿠시마의 브랜드 닭고기인 아와오도리 뼈째 구운 닭요리로 알려진 닭요리 전문점입니다. 지역 소고기와 제철 채소 메뉴도 있습니다.",category:"아와오도리 닭요리",signatures:["뼈째 구운 아와오도리","아와오도리 닭요리","도쿠시마 제철 채소"]}
 },
 "toritotai-naruto":{
  en:{title:"TORITOTAI NARUTO",summary:"A ramen shop in Naruto combining chicken paitan broth with sea bream, reflecting the coastal ingredients of Tokushima.",category:"Chicken and sea-bream ramen",signatures:["Chicken paitan ramen","Sea-bream-based ramen","Seasonal noodle dishes"]},
  ko:{title:"토리토타이 나루토점",summary:"나루토에 있는 라멘 전문점으로, 닭 백탕 육수와 도미를 조합한 메뉴가 특징입니다. 도쿠시마 해안 지역의 식재료를 반영합니다.",category:"닭 백탕·도미 라멘",signatures:["닭 백탕 라멘","도미 육수 라멘","제철 면 요리"]}
 },
 "ikkaku-marugame":{
  en:{title:"HONETSUKIDORI IKKAKU",summary:"A Marugame institution specialising in honetsukidori: chicken roasted on the bone and seasoned boldly.",category:"Marugame bone-in chicken",signatures:["Honetsukidori","Young chicken","Chicken rice and side dishes"]},
  ko:{title:"호네쓰키도리 잇카쿠",summary:"마루가메를 대표하는 닭요리 전문점입니다. 뼈째 구운 닭고기에 진한 양념을 더한 호네쓰키도리가 유명합니다.",category:"마루가메 뼈째 구운 닭요리",signatures:["호네쓰키도리","영계 구이","닭고기 밥과 사이드 메뉴"]}
 },
 "moriya-symbol-tower":{
  en:{title:"HONKAKU TEUCHI MORIYA",summary:"A central Takamatsu outpost of a Sanuki udon shop known for hand-cut noodles. A convenient stop around the station and waterfront district.",category:"Sanuki udon",signatures:["Hand-cut Sanuki udon","Tempura toppings","Seasonal udon bowls"]},
  ko:{title:"혼카쿠 데우치 모리야",summary:"다카마쓰역과 항구 지역에서 들르기 좋은 사누키 우동 전문점입니다. 손으로 썰어 만든 면과 튀김 토핑을 즐길 수 있습니다.",category:"사누키 우동",signatures:["수타 사누키 우동","튀김 토핑","계절 우동"]}
 },
 "taiya-mitsuhama":{
  en:{title:"TAI MESHI SENMON TAIYA",summary:"A specialist restaurant in Mitsuhama, Matsuyama, devoted to Ehime's sea-bream rice tradition. Check the daily service and reservation conditions before visiting.",category:"Ehime sea-bream rice",signatures:["Mitsuhama-style tai meshi","Sea-bream dishes","Seasonal fish specialties"]},
  ko:{title:"도미밥 전문점 타이야",summary:"마쓰야마 미쓰하마에 있는 도미밥 전문점입니다. 에히메의 도미 요리 전통을 맛볼 수 있으며, 방문 전 당일 영업과 예약 조건을 확인하세요.",category:"에히메 도미밥",signatures:["미쓰하마식 도미밥","도미 요리","제철 생선 요리"]}
 },
 "kadoya-uwajima":{
  en:{title:"KADOYA UWAJIMA",summary:"A restaurant serving Uwajima's local cuisine, including the distinctive raw sea-bream rice style. The exact menu varies by location and season.",category:"Uwajima regional cuisine",signatures:["Uwajima tai meshi","Satsuma-style rice dishes","Local seafood"]},
  ko:{title:"가도야 우와지마",summary:"우와지마 향토 요리를 선보이는 식당입니다. 생도미와 양념을 밥에 비벼 먹는 우와지마식 도미밥 등 지역 해산물 요리를 맛볼 수 있습니다.",category:"우와지마 향토 요리",signatures:["우와지마 도미밥","사쓰마식 밥 요리","지역 해산물"]}
 },
 "goshiki-matsuyama":{
  en:{title:"GOSHIKI",summary:"A Matsuyama restaurant serving regional dishes from Ehime. A useful introduction to local specialities in a central city location.",category:"Matsuyama regional cuisine",signatures:["Ehime local dishes","Seafood and rice dishes","Seasonal set menus"]},
  ko:{title:"고시키",summary:"마쓰야마 중심부에서 에히메의 향토 요리를 선보이는 식당입니다. 해산물과 밥 요리 등 지역 특색을 한자리에서 살펴보기 좋습니다.",category:"마쓰야마 향토 요리",signatures:["에히메 향토 요리","해산물·밥 요리","계절 정식"]}
 },
 "hozumi-tei-uwajima":{
  en:{title:"HOZUMITEI",summary:"A traditional Japanese restaurant in Uwajima featuring local seafood and regional home-style dishes. Confirm the current menu before your visit.",category:"Uwajima seafood cuisine",signatures:["Uwajima tai meshi","Local seafood dishes","Seasonal Japanese cooking"]},
  ko:{title:"호즈미테이",summary:"우와지마에 있는 일본 요리점으로 지역 해산물과 향토 요리를 제공합니다. 메뉴는 계절과 입고 상황에 따라 달라질 수 있습니다.",category:"우와지마 해산물 요리",signatures:["우와지마 도미밥","지역 해산물 요리","제철 일본 요리"]}
 },
 "myojinmaru-hirome":{
  en:{title:"MYOJINMARU HIROME MARKET",summary:"A straw-fire bonito counter inside Kochi's Hirome Market. Try katsuo tataki with local condiments.",category:"Straw-seared bonito",signatures:["Katsuo tataki","Salt-seasoned bonito","Bonito rice bowls"]},
  ko:{title:"묘진마루 히로메 시장점",summary:"고치 히로메 시장 안에 있는 가다랑어 짚불구이 전문점입니다. 짚불로 겉을 구운 가다랑어 타타키를 현지 양념과 함께 맛보세요.",category:"가다랑어 짚불 타타키",signatures:["가다랑어 타타키","소금 간 가다랑어","가다랑어 덮밥"]}
 },
 "tsukasa-kochi-honten":{
  en:{title:"TOSA RYORI TSUKASA",summary:"A long-established Kochi restaurant for Tosa cuisine, bringing together local seafood and regional dishes in a traditional dining setting.",category:"Tosa cuisine",signatures:["Katsuo tataki","Tosa regional set meals","Seasonal seafood"]},
  ko:{title:"도사 요리 쓰카사 고치 본점",summary:"고치의 전통 도사 요리를 선보이는 노포입니다. 가다랑어 타타키와 지역 해산물, 향토 정식을 즐길 수 있습니다.",category:"도사 향토 요리",signatures:["가다랑어 타타키","도사 향토 정식","제철 해산물"]}
 },
 "katsuo-bune-tataki-dojo":{
  en:{title:"KATSUOBUNE TATAKI DOJO",summary:"A hands-on bonito-searing experience in Kochi. Learn about the straw-fire technique and enjoy the food experience on site; check operating conditions.",category:"Bonito cooking experience",signatures:["Straw-fire seared bonito","Katsuo tataki set","Hands-on cooking experience"]},
  ko:{title:"가쓰오부네 타타키 도장",summary:"고치에서 가다랑어 타타키를 직접 만들어 보는 체험형 시설입니다. 짚불구이 조리법을 경험할 수 있으며 운영 조건을 사전에 확인하세요.",category:"가다랑어 조리 체험",signatures:["짚불 가다랑어 타타키","가다랑어 타타키 정식","직접 만드는 조리 체험"]}
 },
 "sakurajaya-tokushima":{
  en:{title:"SAKURAJAYA",summary:"A relaxed Tokushima cafe serving lunch, rice dishes, curry, pasta, coffee and seasonal sweets.",category:"Cafe and casual dining",signatures:["Awa-beef curry","Vegetable rice bowls","Seasonal parfaits"]},
  ko:{title:"사쿠라자야",summary:"도쿠시마 시내의 카페로 런치와 덮밥, 카레, 파스타, 커피, 계절 디저트를 즐길 수 있습니다.",category:"카페·캐주얼 다이닝",signatures:["아와 소고기 카레","채소 덮밥","계절 파르페"]}
 },
 "umie-takamatsu":{
  en:{title:"UMIE",summary:"A waterfront cafe in Takamatsu's renovated Kitahama warehouse district near the port. Coffee, cakes and the harbour-side atmosphere make it a classic city stop.",category:"Harbour-side cafe",signatures:["House coffee blend","Cheesecake","Setouchi scones"]},
  ko:{title:"우미에",summary:"다카마쓰항 근처 기타하마 창고 거리의 바닷가 카페입니다. 리노베이션한 창고 공간에서 커피와 케이크를 즐기며 항구 풍경을 느낄 수 있습니다.",category:"항구 전망 카페",signatures:["하우스 블렌드 커피","치즈케이크","세토우치 스콘"]}
 },
 "wakakusa-coffee":{
  en:{title:"WAKAKUSA COFFEE",summary:"A Matsuyama cafe with morning menus, handmade curry, baked curry and house-made desserts. Opening days can vary, so check its official social updates.",category:"Cafe and coffee",signatures:["Morning set","Handmade curry","House-made pudding"]},
  ko:{title:"와카쿠사 커피",summary:"마쓰야마의 카페로 모닝 세트와 수제 카레, 구운 카레, 직접 만든 디저트를 제공합니다. 휴무일이 바뀔 수 있으므로 공식 SNS를 확인하세요.",category:"카페·커피",signatures:["모닝 세트","수제 카레","수제 푸딩"]}
 },
 "tosacoya-kochi":{
  en:{title:"TOSACOYA",summary:"A Kochi cafe highlighting local ingredients and casual sweets. Check current service information and menus through the official channels.",category:"Kochi cafe",signatures:["Local ingredient dishes","Cafe sweets","Takeaway items"]},
  ko:{title:"도사코야",summary:"고치의 식재료를 살린 메뉴와 디저트를 선보이는 카페입니다. 운영 시간과 메뉴는 공식 채널에서 최신 정보를 확인하세요.",category:"고치 카페",signatures:["지역 식재료 메뉴","카페 디저트","테이크아웃"]}
 },
 "salon-de-the-tutu":{
  en:{title:"SALON DE THE TUTU",summary:"A Matsuyama tea salon and cafe for breakfast, lunch and afternoon sweets. Check its official menu for seasonal tea and dessert offerings.",category:"Tea salon and cafe",signatures:["Afternoon tea","Seasonal sweets","Cafe lunch"]},
  ko:{title:"살롱 드 테 튜튜",summary:"마쓰야마의 티 살롱 겸 카페입니다. 아침 식사와 점심, 애프터눈 티와 계절 디저트를 즐길 수 있습니다.",category:"티 살롱·카페",signatures:["애프터눈 티","계절 디저트","카페 런치"]}
 },
 "oboke-mannaka-restaurant":{
  en:{title:"RESTAURANT OBOKEKYO MANNAKA",summary:"A restaurant beside the Oboke Gorge sightseeing boat pier. Enjoy Iya soba and local river-fish dishes while looking out over the Yoshino River valley.",category:"Iya soba and river fish",signatures:["Iya soba","Salt-grilled river fish","Local set meals"]},
  ko:{title:"레스토랑 오보케쿄 만나카",summary:"오보케 협곡 유람선 선착장 옆에 있는 식당입니다. 요시노강 계곡을 바라보며 이야 소바와 지역 민물고기 요리를 맛볼 수 있습니다.",category:"이야 소바·민물고기",signatures:["이야 소바","민물고기 소금구이","지역 정식"]}
 },
 "hidekura-nibankan":{
  en:{title:"COFFEE HIDEKURA NIBANKAN",summary:"A cafe near Sako Station, roasting specialty coffee in-house and serving hand-dripped brews alongside meals and house-made sweets.",category:"Specialty coffee cafe",signatures:["House-roasted specialty coffee","Hand-drip coffee","Cafe meals and sweets"]},
  ko:{title:"커피 히데쿠라 니반칸",summary:"사코역 근처의 카페로 스페셜티 원두를 직접 로스팅하고 핸드드립 커피를 제공합니다. 식사 메뉴와 수제 디저트도 즐길 수 있습니다.",category:"스페셜티 커피 카페",signatures:["자가 로스팅 스페셜티 커피","핸드드립 커피","카페 식사·디저트"]}
 },
 "jakoya-takamatsu":{
  en:{title:"JAKOYA SEAFOOD DINING",summary:"A seafood diner inside Genpei-no-Sato Mure roadside station. Its menu centres on Setouchi fish, sashimi, rice bowls and daily seafood dishes.",category:"Setouchi seafood diner",signatures:["Marinated yellowtail rice bowl","Sashimi set","Daily fish dishes"]},
  ko:{title:"해산식당 자코야",summary:"겐페이노사토 무레 휴게소 안의 해산물 식당입니다. 세토우치 생선으로 만든 회, 덮밥과 일일 생선 요리를 중심으로 구성됩니다.",category:"세토우치 해산물 식당",signatures:["방어 간장절임 덮밥","회 정식","오늘의 생선 요리"]}
 },
 "tako-no-makura":{
  en:{title:"TAKO NO MAKURA",summary:"A small renovated farmhouse cafe on Shodoshima. Enjoy hand-roasted coffee and homemade treats; its seasonal opening pattern changes through the year.",category:"Island farmhouse cafe",signatures:["Hand-roasted coffee","Homemade cakes and baked treats","Summer shaved ice"]},
  ko:{title:"타코노마쿠라",summary:"쇼도시마 바닷가의 오래된 민가를 개조한 작은 카페입니다. 직접 볶은 커피와 수제 간식을 즐길 수 있으며 계절에 따라 영업 형태가 달라집니다.",category:"섬마을 민가 카페",signatures:["직접 볶은 커피","수제 케이크·구움과자","여름 빙수"]}
 },
 "taimeshi-maki-matsuyama":{
  en:{title:"TAIMESHI MAKI MATSUYAMA",summary:"A sea-bream rice specialist a short walk from Matsuyama-shi Station. The supply can sell out, so check the day's service before travelling.",category:"Ehime sea-bream rice",signatures:["Tai meshi","Seasonal sea-bream dishes"]},
  ko:{title:"도미밥 마키 마쓰야마점",summary:"마쓰야마시역에서 가까운 도미밥 전문점입니다. 준비한 도미가 소진되면 영업이 끝날 수 있으므로 방문 전 당일 운영 상황을 확인하세요.",category:"에히메 도미밥",signatures:["도미밥","계절 도미 요리"]}
 },
 "cafe-bc-matsuyama":{
  en:{title:"CAFÉ BC",summary:"A coffee shop near Matsuyama's Okaido arcade, serving morning sets and pasta lunch. Check its social channels for irregular closing days.",category:"Coffee shop",signatures:["Morning set","Pasta lunch","Coffee"]},
  ko:{title:"카페 BC",summary:"마쓰야마 오카이도 상점가 근처의 카페입니다. 모닝 세트와 파스타 런치를 제공하며, 비정기 휴무일은 공식 SNS에서 확인하세요.",category:"커피숍",signatures:["모닝 세트","파스타 런치","커피"]}
 },
 "nishimura-shouten-kochi":{
  en:{title:"ICHIBA RESTAURANT NISHIMURA SHOTEN",summary:"A market-style restaurant in Kochi focused on fresh fish sourced from local ports. The broad set-meal menu includes sashimi, bonito tataki and seafood bowls.",category:"Kochi seafood and set meals",signatures:["Sashimi set","Katsuo tataki set","Seafood rice bowl"]},
  ko:{title:"시장 레스토랑 니시무라 상점",summary:"고치의 지역 항구에서 들여온 신선한 생선을 중심으로 하는 식당입니다. 회 정식, 가다랑어 타타키, 해산물 덮밥 등 다양한 정식 메뉴를 제공합니다.",category:"고치 해산물·정식",signatures:["회 정식","가다랑어 타타키 정식","해산물 덮밥"]}
 },
 "mephistopheles-kochi":{
  en:{title:"MEPHISTOPHELES",summary:"A cafe in Kochi's Obiyamachi shopping arcade, open from morning until evening. It is a convenient pause during a central-city walk; table reservations are not accepted.",category:"City cafe",signatures:["Coffee","Cafe meals","Sweets"]},
  ko:{title:"메피스토펠레스",summary:"고치 오비야마치 상점가에 있는 카페입니다. 아침부터 밤까지 영업해 시내 산책 중 쉬어 가기 좋으며, 좌석 예약은 받지 않습니다.",category:"도심 카페",signatures:["커피","카페 식사","디저트"]}
 }
};

function genericVenue(restaurant:Restaurant,locale:Locale):VenueCopy{
 const cafe=restaurant.venueType==="cafe";
 if(locale==="en")return {title:restaurant.englishName||restaurant.name,summary:"Explore "+restaurant.name+" in "+restaurant.prefecture+", Shikoku. This "+(cafe?"cafe":"restaurant")+" focuses on regional food and local character. The original menu and official visitor details are shown below.",category:cafe?"Cafe":"Regional restaurant",signatures:restaurant.signatureDishes};
 return {title:restaurant.name,summary:"시코쿠 "+restaurant.prefecture+"에 있는 "+restaurant.name+"을 소개합니다. "+(cafe?"카페":"식당")+"의 지역 메뉴와 방문 정보를 정리했습니다. 아래에서 공식 메뉴와 원문 정보를 확인할 수 있습니다.",category:cafe?"카페":"향토 식당",signatures:restaurant.signatureDishes};
}
export function getVenueCopy(restaurant:Restaurant,locale:Locale):VenueCopy{return venueCopy[restaurant.slug]?.[locale]||genericVenue(restaurant,locale);}

type OnsenCopy={title:string;subtitle:string;summary:string;profile:string;experience:string};
const onsenCopy:Record<string,Record<Locale,OnsenCopy>>={
 "iya-onsen":{
  en:{title:"IYA ONSEN",subtitle:"Descend by cable car to a secluded riverside bath",summary:"At the edge of Iya Gorge, a private cable car carries bathers down the steep slope to an open-air bath beside the Iya River. The journey through the valley is part of the experience.",profile:"Alkaline simple sulfur hot spring (officially listed).",experience:"A dramatic gorge setting, a cable-car descent and an outdoor bath beside the river."},
  ko:{title:"이야 온천",subtitle:"케이블카를 타고 계곡 아래 강가 노천탕으로",summary:"이야 계곡 절벽 위에서 전용 케이블카를 타고 계곡 아래로 내려가면 이야강 곁 노천탕이 나타납니다. 깊은 산속 풍경과 이동 과정 자체가 온천 여행의 일부입니다.",profile:"알칼리성 단순 유황온천(공식 표기).",experience:"깊은 계곡, 케이블카 하강, 강가 노천탕을 함께 즐기는 온천입니다."}
 },
 "oboke-onsen":{
  en:{title:"OBOKE ONSEN",subtitle:"Soak above the Yoshino River gorge",summary:"A riverside hot-spring stay in the Oboke and Koboke gorge area. The bath offers a view of the river landscape and works well with a scenic drive through western Tokushima.",profile:"Simple alkaline spring (as listed in the facility information).",experience:"River and gorge scenery, with day bathing listed by the facility."},
  ko:{title:"오보케 온천",subtitle:"요시노강 협곡을 바라보며 즐기는 온천",summary:"도쿠시마 서부의 오보케·고보케 협곡 지역에 자리한 온천입니다. 강과 협곡의 풍경을 바라보며 목욕할 수 있어 주변 드라이브와 함께 여행하기 좋습니다.",profile:"단순 알칼리성 온천(시설 안내 표기).",experience:"강과 협곡 전망, 당일 입욕 정보를 확인할 수 있는 온천입니다."}
 },
 "dogo-onsen":{
  en:{title:"DOGO ONSEN",subtitle:"A historic bathhouse town to explore on foot",summary:"One of Japan's best-known historic hot-spring towns, centred on the Dogo Onsen Honkan. Public bathhouses, shopping streets and small shrines make the district a destination beyond the bath itself.",profile:"The spring profile and bathing arrangements differ by facility and public bathhouse.",experience:"Historic bathhouses, a walkable town centre and a classic post-bath street stroll."},
  ko:{title:"도고 온천",subtitle:"역사 깊은 온천 마을을 걸으며 즐기기",summary:"도고 온천 본관을 중심으로 형성된 일본의 대표적인 역사 온천지입니다. 공중목욕탕과 상점가, 작은 신사를 걸어서 둘러볼 수 있어 목욕뿐 아니라 마을 산책도 즐겁습니다.",profile:"온천의 성분과 목욕 방식은 시설·공중목욕탕마다 다릅니다.",experience:"역사적인 목욕탕, 걷기 좋은 거리, 온천 후 산책을 즐길 수 있습니다."}
 },
 "konpira-onsenkyo":{
  en:{title:"KONPIRA ONSENKYO",subtitle:"Pair a shrine pilgrimage with an overnight soak",summary:"This hot-spring district spreads through the approach to Kotohira-gu Shrine. Individual inns operate their own baths, so access, spring quality and day-use conditions vary by property.",profile:"Several spring sources are used across the district; there is no single shared bathing specification.",experience:"A temple-town stay with shrine steps, local food and inn-based bathing."},
  ko:{title:"곤피라 온천향",subtitle:"신사 참배와 온천 숙박을 함께",summary:"고토히라구 신사 참배길 주변에 자리한 온천 지역입니다. 각 료칸과 호텔이 개별 온천탕을 운영하므로 온천 성분과 당일 입욕 조건은 숙소마다 다릅니다.",profile:"여러 원천이 사용되며 온천향 전체에 공통된 목욕 조건은 없습니다.",experience:"참배길과 향토 음식, 료칸 온천을 함께 즐기는 온천 마을입니다."}
 },
 "shionoe-onsenkyo":{
  en:{title:"SHIONOE ONSENKYO",subtitle:"A quiet mountain retreat near Takamatsu",summary:"Known as the inner retreat of Takamatsu, Shionoe is a cluster of hot-spring accommodation and bathing facilities in a green valley. Hours and day-use access differ from one property to another.",profile:"Spring quality varies by source and facility; check each operator's display.",experience:"A rural setting, seasonal mountain scenery and several independent bathing facilities."},
  ko:{title:"시오노에 온천향",subtitle:"다카마쓰 근교의 조용한 산골 온천",summary:"다카마쓰의 안쪽 휴양지로 불리는 시오노에는 푸른 계곡에 온천 숙박시설과 목욕시설이 모여 있는 지역입니다. 영업시간과 당일 입욕 가능 여부는 시설마다 다릅니다.",profile:"원천과 시설별로 온천 성분이 다르므로 각 운영자의 안내를 확인하세요.",experience:"전원 풍경과 계절별 산 풍경, 여러 온천시설을 즐길 수 있습니다."}
 },
 "ashizuri-onsenkyo":{
  en:{title:"ASHIZURI ONSENKYO",subtitle:"Ocean horizons at the edge of Shikoku",summary:"At the southern tip of Kochi, Ashizuri combines coastal hot-spring stays with the Pacific views around Cape Ashizuri. Individual facilities set their own bathing hours and terms.",profile:"Spring type and bathing conditions vary by facility.",experience:"Pacific Ocean scenery, dramatic cliffs and hot-spring stays in a remote coastal setting."},
  ko:{title:"아시즈리 온천향",subtitle:"시코쿠 남쪽 끝에서 바라보는 태평양",summary:"고치현 최남단의 아시즈리는 아시즈리곶 주변의 태평양 풍경과 해안 온천 숙박을 함께 즐기는 곳입니다. 입욕 시간과 이용 조건은 시설마다 다릅니다.",profile:"온천 성분과 목욕 조건은 각 시설별로 확인해야 합니다.",experience:"태평양 전망, 절벽 풍경, 한적한 해안 온천 숙박을 즐길 수 있습니다."}
 }
};
const onsenTypeText:Record<string,{en:string;ko:string}>={
 "渓谷・秘湯":{en:"Gorge and secluded hot spring",ko:"계곡·비탕"},
 "渓谷・リバービュー":{en:"River and gorge views",ko:"강·협곡 전망"},
 "山あい・清流":{en:"Mountain valley and clear streams",ko:"산골·맑은 계곡물"},
 "山あい・源泉かけ流し":{en:"Mountain setting and flowing spring water",ko:"산골·원천 그대로"},
 "歴史ある温泉街":{en:"Historic hot-spring town",ko:"역사 온천 마을"},
 "温泉街・門前町":{en:"Hot-spring town and shrine approach",ko:"온천 마을·신사 참배길"},
 "海辺・リゾート":{en:"Seaside resort",ko:"바닷가 리조트"}
};
export function getOnsenCopy(onsen:Onsen,locale:Locale):OnsenCopy{
 const fixed=onsenCopy[onsen.slug]?.[locale];
 if(fixed)return fixed;
 const category=onsenTypeText[onsen.onsenType];
 const area=onsen.area;
 const name=onsen.englishName||onsen.name;
 return locale==="en"
 ?{title:name,subtitle:"A hot-spring stop in "+area,summary:"Explore "+name+", in "+onsen.prefecture+" Prefecture, Shikoku. This entry brings together the facility's location, bathing style and official visitor information. Check the operator's latest notice for opening conditions before travelling.",profile:"See the Japanese source details and the official facility page for the published spring-quality description.",experience:category?.en||"A Shikoku hot-spring experience"}
 :{title:onsen.name,subtitle:area+"에 자리한 온천",summary:"시코쿠 "+onsen.prefecture+"현의 "+onsen.name+"을 소개합니다. 위치와 목욕 방식, 방문 정보를 정리했습니다. 방문 전에는 운영자의 최신 공지에서 영업 여부와 이용 조건을 확인하세요.",profile:"온천 성분의 공식 표기는 일본어 원문과 시설 공식 홈페이지에서 확인할 수 있습니다.",experience:category?.ko||"시코쿠의 온천 체험"};
}
export function getPrefectureName(value:string,locale:Locale):string{
 const names:Record<string,{en:string;ko:string}>={"徳島":{en:"Tokushima",ko:"도쿠시마"},"香川":{en:"Kagawa",ko:"가가와"},"愛媛":{en:"Ehime",ko:"에히메"},"高知":{en:"Kochi",ko:"고치"}};
 return names[value]?.[locale]||value;
}
export function localizedMenuCategory(value:string,locale:Locale):string{
 const en:Record<string,string>={"温かい":"Hot noodles","冷たい":"Cold noodles","定食":"Set meal","ランチ":"Lunch","モーニング":"Breakfast","スイーツ":"Sweets","ドリンク":"Drinks","コーヒー":"Coffee","ケーキ":"Cake","焼き菓子":"Baked treats","海鮮丼":"Seafood rice bowl","魚料理":"Fish dishes","郷土料理":"Local speciality","川魚":"River fish","丼・ごはん":"Rice dishes","食事":"Meals","夏季限定":"Seasonal"};
 const ko:Record<string,string>={"温かい":"따뜻한 면","冷たい":"차가운 면","定食":"정식","ランチ":"점심","モーニング":"아침 메뉴","スイーツ":"디저트","ドリンク":"음료","コーヒー":"커피","ケーキ":"케이크","焼き菓子":"구움과자","海鮮丼":"해산물 덮밥","魚料理":"생선 요리","郷土料理":"향토 요리","川魚":"민물고기","丼・ごはん":"덮밥·밥 요리","食事":"식사","夏季限定":"여름 한정"};
 return (locale==="en"?en:ko)[value]||value;
}
