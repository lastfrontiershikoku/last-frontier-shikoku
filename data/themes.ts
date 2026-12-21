export type ThemeLocaleContent={title:string;subtitle:string;excerpt:string;sections:{heading:string;body:string}[]};
export type ThemeArticle={
 slug:string;category:"FOOD"|"CAFE"|"ONSEN";title:string;subtitle:string;excerpt:string;prefecture:string;
 sections:{heading:string;body:string}[];relatedVenues:string[];relatedOnsens:string[];
 translations:{en:ThemeLocaleContent;ko:ThemeLocaleContent};
};
export const themes:ThemeArticle[]=[
 {
  slug:"sanuki-udon-guide",category:"FOOD",prefecture:"香川",title:"讃岐うどんを知る。麺・出汁・天ぷらから巡る香川の一杯",
  subtitle:"THE SANUKI UDON FIELD GUIDE",excerpt:"麺の太さやコシ、いりこ出汁、天ぷらの組み合わせ。店ごとの違いを楽しむための讃岐うどん入門。",
  sections:[
   {heading:"まずは麺の表情を知る",body:"讃岐うどんの魅力は、ただ強いコシだけではありません。太さ、角の立ち方、表面のなめらかさ、噛んだときの弾力は店によって異なります。冷たい麺は締まった食感を感じやすく、温かい麺は小麦の香りと出汁との一体感を楽しめます。"},
   {heading:"出汁と食べ方を選ぶ",body:"いりこを中心に、昆布や節類などを組み合わせた出汁は、店ごとに濃さや香りが違います。かけ、ぶっかけ、ざる、釜揚げ、釜玉など、麺とつゆの組み合わせを変えると一杯の印象も変わります。"},
   {heading:"天ぷらとサイドメニュー",body:"ちくわ天、えび天、とり天、野菜天などの揚げ物は、うどんに食感とボリュームを添える存在。おでんやおにぎり、いなり寿司を置く店もあり、セルフ式の店では好みの品を自分で組み合わせる楽しみがあります。"}
  ],
  relatedVenues:["yamadaya","moriya-symbol-tower"],relatedOnsens:["konpira-onsenkyo","shionoe-onsenkyo"],
  translations:{
   en:{title:"A field guide to Sanuki udon: noodles, broth and tempura",subtitle:"THE SANUKI UDON FIELD GUIDE",excerpt:"Learn how noodle texture, niboshi-rich broth and tempura toppings shape a bowl of Kagawa's signature udon.",sections:[
    {heading:"Start with the noodles",body:"Sanuki udon is about more than a famously firm bite. Thickness, square edges, surface smoothness and bounce vary from shop to shop. Chilled noodles tend to emphasise springiness, while hot bowls bring out wheat aroma and the way noodles meet the broth."},
    {heading:"Choose a broth and serving style",body:"Many broths draw on dried sardines (niboshi), kombu and dried fish, but aroma and intensity differ by shop. Try kake, bukkake, zaru, kamaage or kama-tama to see how temperature and seasoning change the same noodle."},
    {heading:"Tempura and the side-dish counter",body:"Chikuwa, prawn, chicken and seasonal vegetable tempura add texture and substance. Some shops also offer oden, rice balls and inari sushi. At self-service counters, choosing your own combination is part of the local routine."}
   ]},
   ko:{title:"사누키 우동 가이드: 면과 국물, 튀김으로 즐기는 가가와",subtitle:"THE SANUKI UDON FIELD GUIDE",excerpt:"면의 탄력과 멸치 육수, 튀김 토핑이 가가와 대표 우동 한 그릇을 어떻게 완성하는지 알아봅니다.",sections:[
    {heading:"먼저 면의 특징을 살펴보기",body:"사누키 우동의 매력은 단순히 쫄깃한 식감만이 아닙니다. 면의 굵기와 네모난 단면, 표면의 매끄러움과 탄력은 가게마다 다릅니다. 차가운 면은 탄력을 더 또렷하게 느끼기 좋고, 따뜻한 우동은 밀의 향과 국물의 조화를 즐기기 좋습니다."},
    {heading:"국물과 먹는 방법 고르기",body:"멸치(니보시)를 중심으로 다시마와 말린 생선 등을 조합한 국물은 가게마다 향과 진하기가 다릅니다. 가케, 붓카케, 자루, 가마아게, 가마타마 등 다양한 방식으로 온도와 간의 차이를 비교해 보세요."},
    {heading:"튀김과 곁들임 메뉴",body:"치쿠와, 새우, 닭고기, 제철 채소 튀김은 우동에 식감과 든든함을 더합니다. 오뎅과 주먹밥, 이나리 초밥을 함께 파는 가게도 있습니다. 셀프서비스 매장에서는 원하는 조합을 직접 고르는 재미가 있습니다."}
   ]}
  }
 },
 {
  slug:"tosa-bonito-guide",category:"FOOD",prefecture:"高知",title:"土佐のカツオ文化。藁焼きたたきと旬の魚を味わう",
  subtitle:"TOSA BONITO & SEAFOOD",excerpt:"高知の食卓を象徴するカツオ。藁焼きの香ばしさ、塩・薬味、季節による味わいの違いを紹介。",
  sections:[
   {heading:"藁焼きが生む香り",body:"カツオのたたきは、表面を強火で焼き、中心にほどよく生の部分を残す料理。高知では藁の炎で一気に表面を焼く藁焼きがよく知られ、藁の香りをまとった厚切りの身を楽しみます。"},
   {heading:"塩か、たれか。薬味の組み合わせ",body:"塩で素材の味を引き立てる食べ方もあれば、ぽん酢や醤油だれで食べる店もあります。にんにく、ねぎ、みょうが、玉ねぎ、すだちなど、薬味の組み合わせも店や地域で異なります。"},
   {heading:"旬と漁の状況を意識する",body:"カツオは季節や漁の状況によって脂のりや味わいが変わります。春の初鰹、秋の戻り鰹という呼び分けが知られていますが、提供状況は年や仕入れによって異なるため、当日のおすすめを尋ねるのも楽しみです。"}
  ],
  relatedVenues:["myojinmaru-hirome","tsukasa-kochi-honten","nishimura-shouten-kochi","katsuo-bune-tataki-dojo"],relatedOnsens:["ashizuri-onsenkyo"],
  translations:{
   en:{title:"Tosa bonito culture: straw-seared katsuo tataki and seasonal fish",subtitle:"TOSA BONITO & SEAFOOD",excerpt:"Discover Kochi's signature bonito: the aroma of straw fire, salt and condiments, and the changing flavours of the season.",sections:[
    {heading:"The aroma of straw fire",body:"Katsuo tataki is seared over intense heat, leaving the centre lightly rare. In Kochi, straw-fire searing is especially well known: the outside is briefly kissed by a high flame, adding a distinctive smoky aroma to thick slices of bonito."},
    {heading:"Salt, ponzu and local condiments",body:"Some shops serve tataki simply with salt; others use ponzu or a soy-based sauce. Garlic, spring onion, myoga ginger, onion and citrus are common accompaniments, with combinations varying by shop and region."},
    {heading:"Seasonality matters",body:"Bonito changes with the season and fishing conditions. Spring katsuo and autumn returning bonito are familiar seasonal names, but availability and fat content vary each year. Asking what is best on the day is part of the experience."}
   ]},
   ko:{title:"도사 가다랑어 문화: 짚불 타타키와 제철 생선",subtitle:"TOSA BONITO & SEAFOOD",excerpt:"고치의 대표 음식 가다랑어를 알아봅니다. 짚불 향과 소금·양념, 계절에 따라 달라지는 맛을 소개합니다.",sections:[
    {heading:"짚불이 만드는 향",body:"가다랑어 타타키는 겉면을 강한 불로 빠르게 익히고 속은 살짝 레어로 남기는 요리입니다. 고치에서는 볏짚을 태운 강한 불로 표면을 구워 특유의 훈연 향을 더하는 방식이 유명합니다."},
    {heading:"소금, 폰즈와 곁들임",body:"소금으로 재료의 맛을 살리는 가게도 있고 폰즈나 간장 양념을 곁들이는 곳도 있습니다. 마늘, 파, 묘가, 양파, 감귤류 등 곁들임 재료도 가게와 지역에 따라 달라집니다."},
    {heading:"제철과 어획 상황",body:"가다랑어는 계절과 어획 상황에 따라 지방의 양과 풍미가 달라집니다. 봄 가다랑어와 가을 돌아온 가다랑어라는 표현이 잘 알려져 있지만, 실제 제공 상황은 해마다 다릅니다. 당일 추천 메뉴를 물어보는 것도 즐거움입니다."}
   ]}
  }
 },
 {
  slug:"shikoku-cafes",category:"CAFE",prefecture:"四国4県",title:"四国のカフェ時間。港町・島・城下町でひと休み",
  subtitle:"CAFÉ CULTURE ACROSS SHIKOKU",excerpt:"瀬戸内の港町カフェ、小豆島の古民家喫茶、松山の喫茶店、高知の街なかカフェ。旅の途中に立ち寄りたい場所を紹介。",
  sections:[
   {heading:"瀬戸内の港町で、景色とコーヒー",body:"高松の北浜エリアや小豆島には、港や海を感じながら過ごせるカフェがあります。アートや古い倉庫、島の暮らしと結びついた空間も多く、コーヒーだけでなく店のある場所そのものが旅の目的になります。"},
   {heading:"喫茶店で土地の日常に触れる",body:"松山や徳島、高知の市街地には、モーニングやランチ、手づくりの甘味を楽しめる喫茶店が点在します。観光地を巡る合間に、地元の人が過ごす時間の流れに少し身を置いてみるのもおすすめです。"},
   {heading:"営業日と季節メニューを確認",body:"小規模店や島のカフェは、営業日が週ごと・月ごとに変わることがあります。季節限定のかき氷や焼き菓子などを目当てにする場合は、公式サイトやSNSで直近の営業予定を確認しましょう。"}
  ],
  relatedVenues:["umie-takamatsu","tako-no-makura","wakakusa-coffee","cafe-bc-matsuyama","mephistopheles-kochi","hidekura-nibankan"],relatedOnsens:[],
  translations:{
   en:{title:"Cafe time in Shikoku: harbour towns, islands and castle cities",subtitle:"CAFÉ CULTURE ACROSS SHIKOKU",excerpt:"From port-side coffee in Takamatsu to farmhouse cafes on Shodoshima and local kissaten in the cities, find a slower moment on the road.",sections:[
    {heading:"Coffee with a harbour view",body:"Takamatsu's Kitahama district and Shodoshima have cafes shaped by the sea and port life. Renovated warehouses, island homes and art spaces make the setting part of the destination, not just a place to order coffee."},
    {heading:"Everyday life in a local kissaten",body:"Across Matsuyama, Tokushima and Kochi, traditional cafes serve morning sets, lunch and house-made sweets. A quiet stop between sightseeing visits offers a glimpse of the rhythm of everyday life."},
    {heading:"Check opening days and seasonal menus",body:"Small independent cafes and island businesses may change their opening days week by week or month by month. Check the latest official website or social media post before setting out, especially for seasonal shaved ice and baked treats."}
   ]},
   ko:{title:"시코쿠의 카페 시간: 항구 마을과 섬, 성곽 도시에서 쉬어가기",subtitle:"CAFÉ CULTURE ACROSS SHIKOKU",excerpt:"다카마쓰의 항구 카페부터 쇼도시마의 민가 카페, 도시의 오래된 찻집까지 여행 중 잠시 쉬어 갈 곳을 소개합니다.",sections:[
    {heading:"항구 풍경과 함께 즐기는 커피",body:"다카마쓰 기타하마 지역과 쇼도시마에는 바다와 항구의 분위기를 담은 카페가 있습니다. 오래된 창고를 고친 공간이나 섬의 민가, 예술 공간이 카페와 어우러져 커피뿐 아니라 장소 자체가 여행의 목적지가 됩니다."},
    {heading:"현지 찻집에서 일상의 리듬 느끼기",body:"마쓰야마와 도쿠시마, 고치 도심에는 모닝 세트와 점심, 수제 디저트를 즐길 수 있는 찻집이 있습니다. 관광 중간에 잠시 들러 지역 주민들의 일상적인 시간을 느껴보는 것도 좋습니다."},
    {heading:"영업일과 계절 메뉴 확인하기",body:"작은 개인 카페나 섬의 카페는 주별·월별로 영업일이 달라질 수 있습니다. 빙수나 구움과자 등 계절 메뉴를 기대한다면 방문 전 공식 홈페이지와 SNS에서 최신 영업 일정을 확인하세요."}
   ]}
  }
 },
 {
  slug:"ehime-taimeshi",category:"FOOD",prefecture:"愛媛",title:"愛媛の鯛めし、二つの楽しみ方。松山と宇和島の郷土料理",
  subtitle:"EHIME TAI MESHI",excerpt:"焼いた鯛とご飯を炊き込む松山の鯛めし、生の鯛をたれや卵と味わう宇和島鯛めし。地域で異なる郷土料理を知る。",
  sections:[
   {heading:"松山鯛めし",body:"松山周辺で知られる鯛めしは、鯛を米と一緒に炊き込む料理。鯛の旨味がご飯に移り、炊き上がりに身をほぐして混ぜながら味わいます。"},
   {heading:"宇和島鯛めし",body:"宇和島の鯛めしは、鯛の刺身を醤油や出汁、卵などを合わせたたれにくぐらせ、ご飯にかけて食べるスタイル。炊き込み式とは異なる、魚の食感とたれの風味が魅力です。"},
   {heading:"注文前にスタイルを確認",body:"同じ「鯛めし」という名前でも、店や地域で調理法が異なります。旅先で注文するときは、炊き込み式か刺身のせかを確認すると、食べたい一皿に出会いやすくなります。"}
  ],
  relatedVenues:["taiya-mitsuhama","kadoya-uwajima","hozumi-tei-uwajima","taimeshi-maki-matsuyama"],relatedOnsens:["dogo-onsen"],
  translations:{
   en:{title:"Ehime tai meshi: two regional styles from Matsuyama and Uwajima",subtitle:"EHIME TAI MESHI",excerpt:"Matsuyama's sea bream cooked with rice and Uwajima's raw sea-bream rice bowl are two distinct local dishes sharing the same name.",sections:[
    {heading:"Matsuyama-style tai meshi",body:"Around Matsuyama, tai meshi commonly means sea bream cooked together with rice. As the fish steams, its savoury flavour infuses the grains; the fish is then flaked and mixed through the rice."},
    {heading:"Uwajima-style tai meshi",body:"In Uwajima, slices of raw sea bream are dipped in a sauce often made with soy, stock and egg, then served over rice. The result is quite different from the cooked-rice style, with the texture of fresh fish and a savoury dressing."},
    {heading:"Ask which style is served",body:"The name tai meshi covers different preparations depending on the area and restaurant. Before ordering, check whether the shop serves rice cooked with sea bream or a bowl topped with raw fish."}
   ]},
   ko:{title:"에히메 도미밥의 두 가지 방식: 마쓰야마와 우와지마",subtitle:"EHIME TAI MESHI",excerpt:"도미와 쌀을 함께 짓는 마쓰야마식과 생도미를 양념장에 찍어 밥에 올리는 우와지마식은 이름은 같지만 다른 향토 음식입니다.",sections:[
    {heading:"마쓰야마식 도미밥",body:"마쓰야마 주변의 도미밥은 도미를 쌀과 함께 지어내는 방식으로 알려져 있습니다. 생선의 감칠맛이 밥알에 스며들며, 익은 도미 살을 풀어 밥과 함께 먹습니다."},
    {heading:"우와지마식 도미밥",body:"우와지마식은 생도미를 간장과 육수, 달걀 등을 섞은 양념장에 적셔 밥 위에 얹어 먹습니다. 밥과 함께 익히는 방식과 달리 신선한 생선의 식감과 양념의 풍미가 특징입니다."},
    {heading:"주문 전 조리 방식 확인",body:"같은 도미밥이라는 이름이라도 지역과 가게에 따라 조리법이 다릅니다. 주문할 때 도미를 넣고 지은 밥인지, 생도미를 올린 덮밥인지 확인하면 원하는 스타일을 고르기 쉽습니다."}
   ]}
  }
 },
 {
  slug:"mountain-onsen-journey",category:"ONSEN",prefecture:"徳島・香川・高知",title:"山と渓谷の温泉へ。四国の秘湯・山里の湯を訪ねる",
  subtitle:"MOUNTAIN & GORGE ONSEN",excerpt:"祖谷渓や大歩危、塩江、清流沿いの湯。山道の先にある温泉を旅の目的地にする。",
  sections:[
   {heading:"渓谷の景色を湯船から",body:"祖谷や大歩危の温泉は、川と岩肌、深い森がつくる渓谷の景色が大きな魅力。移動にも時間がかかるため、周辺の展望地や郷土料理と組み合わせて一日を組み立てるのがおすすめです。"},
   {heading:"山里の温泉は営業条件を確認",body:"山間部の温泉は、冬季の道路状況や公共交通の本数、季節営業に注意が必要です。日帰り入浴の時間、最終受付、休館日、送迎の有無を訪問先ごとに確認しましょう。"},
   {heading:"源泉の使い方を知る",body:"源泉かけ流し、加水、加温、循環ろ過など、湯の使い方は施設によって異なります。掲示や公式情報に明記されている内容を確認し、温泉郷全体に共通するものと誤解しないようにしましょう。"}
  ],
  relatedVenues:["oboke-mannaka-restaurant"],relatedOnsens:["iya-onsen","oboke-onsen","shionoe-onsenkyo","kamiyama-onsen","tsukigatani-onsen"],
  translations:{
   en:{title:"Mountain and gorge hot springs: a journey to Shikoku's remote baths",subtitle:"MOUNTAIN & GORGE ONSEN",excerpt:"From Iya Gorge and Oboke to Shionoe and clear mountain streams, make a hot spring at the end of a mountain road the reason for your trip.",sections:[
    {heading:"Take in the gorge from the bath",body:"The hot springs around Iya and Oboke are defined by river valleys, rock faces and deep forest. Reaching them can take time, so consider combining a bath with local viewpoints, a gorge cruise or regional food."},
    {heading:"Check access and seasonal operations",body:"Mountain facilities may be affected by winter road conditions, infrequent public transport or seasonal opening hours. Check day-bathing times, last entry, closing days and shuttle services with each operator."},
    {heading:"Understand how the spring water is used",body:"Facilities differ in whether they use flowing source water, add water or heat, or circulate and filter it. Refer to the posted facility details and avoid assuming one hot-spring district has a single shared specification."}
   ]},
   ko:{title:"산과 계곡의 온천으로: 시코쿠의 비탕과 산골 온천 여행",subtitle:"MOUNTAIN & GORGE ONSEN",excerpt:"이야 계곡과 오보케, 시오노에, 맑은 계류 주변의 온천까지. 산길 끝의 온천을 여행의 목적지로 삼아보세요.",sections:[
    {heading:"온천에서 바라보는 협곡 풍경",body:"이야와 오보케 주변 온천의 매력은 강과 바위 절벽, 깊은 숲이 만드는 협곡 풍경입니다. 이동 시간이 긴 편이므로 전망대나 협곡 유람, 향토 음식과 함께 하루 일정을 구성하면 좋습니다."},
    {heading:"산골 온천의 교통과 계절 영업 확인",body:"산간 지역 온천은 겨울철 도로 상황, 대중교통 운행 횟수, 계절별 영업시간에 영향을 받을 수 있습니다. 당일 입욕 시간과 최종 접수, 휴관일, 송영 여부를 각 시설에 확인하세요."},
    {heading:"온천수 이용 방식 알아보기",body:"원천 그대로 흘려보내는 방식인지, 물을 더하거나 데우는지, 순환 여과하는지는 시설마다 다릅니다. 현장 게시와 공식 안내를 확인하고 온천 지역 전체에 동일한 조건이 적용된다고 생각하지 않도록 주의하세요."}
   ]}
  }
 },
 {
  slug:"historic-and-seaside-onsen",category:"ONSEN",prefecture:"愛媛・高知",title:"歴史の湯と海辺の湯。道後から足摺まで温泉を旅する",
  subtitle:"HISTORY & COASTAL ONSEN",excerpt:"道後温泉の街歩き、太平洋を望む足摺の湯。湯の個性と土地の景色をつなぐ温泉旅。",
  sections:[
   {heading:"道後は浴場と街を一緒に楽しむ",body:"道後温泉は本館だけで完結する旅先ではありません。飛鳥乃湯泉や椿の湯、商店街、路面電車、周辺の史跡を歩きながら、施設ごとに異なる入浴スタイルを楽しめます。"},
   {heading:"足摺では海の景色も目的に",body:"高知県南西部の足摺エリアは、太平洋を望む岬や海岸の風景と温泉を組み合わせられる場所。移動距離が長いため、宿泊を含めて余裕のある旅程を組みたいエリアです。"},
   {heading:"入浴条件は施設ごとに異なる",body:"同じ温泉地でも浴場ごとに営業時間・料金・利用できる設備が異なります。特に日帰り入浴は受付時間や清掃日が変わることがあるため、訪問当日の公式案内を確認してください。"}
  ],
  relatedVenues:["tsukasa-kochi-honten"],relatedOnsens:["dogo-onsen","ashizuri-onsenkyo"],
  translations:{
   en:{title:"Historic and seaside hot springs: from Dogo to the Pacific coast",subtitle:"HISTORY & COASTAL ONSEN",excerpt:"Pair the streets of Dogo Onsen with the Pacific views around Ashizuri. Follow the character of the water and the landscape around it.",sections:[
    {heading:"Explore Dogo beyond the main bathhouse",body:"Dogo is more than a visit to the Honkan. Walk between Asuka-no-Yu, Tsubaki-no-Yu, the shopping arcade, tram stops and nearby historic sites to experience the district's different bathing styles."},
    {heading:"Make the Pacific part of an Ashizuri stay",body:"In southwestern Kochi, the Ashizuri area pairs hot-spring accommodation with capes and coastal scenery facing the Pacific. Distances are long, so allow time for an overnight stay and a relaxed itinerary."},
    {heading:"Bathing conditions differ by facility",body:"Even within one destination, opening hours, admission fees and available baths can differ. Day-use entry may be affected by reception windows and cleaning days; check the official notice on the day."}
   ]},
   ko:{title:"역사의 온천과 바닷가 온천: 도고에서 아시즈리까지",subtitle:"HISTORY & COASTAL ONSEN",excerpt:"도고 온천 마을 산책과 태평양을 바라보는 아시즈리 온천을 이어 보세요. 온천의 개성과 주변 풍경을 함께 즐기는 여행입니다.",sections:[
    {heading:"도고는 본관뿐 아니라 마을 전체를 즐기기",body:"도고 온천은 본관만 방문하고 끝내기 아쉬운 곳입니다. 아스카노유와 쓰바키노유, 상점가와 노면전차, 주변 역사 명소를 걸으며 시설마다 다른 목욕 방식을 경험해 보세요."},
    {heading:"아시즈리에서는 태평양 풍경도 목적지로",body:"고치현 남서부의 아시즈리 지역은 태평양을 바라보는 곶과 해안 풍경, 온천 숙박을 함께 즐길 수 있습니다. 이동 거리가 길기 때문에 숙박을 포함해 여유롭게 일정을 잡는 것이 좋습니다."},
    {heading:"입욕 조건은 시설별로 확인",body:"같은 온천 지역이라도 시설마다 영업시간과 요금, 이용할 수 있는 욕탕이 다릅니다. 당일 입욕은 접수 시간이나 청소일에 따라 달라질 수 있으므로 방문 당일 공식 공지를 확인하세요."}
   ]}
  }
 }
];
