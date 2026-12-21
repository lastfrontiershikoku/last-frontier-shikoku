import Link from "next/link";
import {notFound} from "next/navigation";
import InteractiveShikokuMap from "./InteractiveShikokuMap";
import {prefectureProfiles,municipalities,getPrefecture,getMunicipalityDescription} from "../data/regions";
import {restaurants} from "../data/restaurants";
import {onsens} from "../data/onsen";
import {places} from "../data/places";
import {themes} from "../data/themes";
import type {Locale} from "../data/messages";
import {getCategoryArticles} from "../data/categories";

const prefixFor=(locale?:Locale)=>locale?"/"+locale:"";
const regionalTranslations:Record<string,{taglineEn:string;taglineKo:string;landscapeEn:string;cultureEn:string;foodEn:string;tipEn:string;landscapeKo:string;cultureKo:string;foodKo:string;tipKo:string}>={
 tokushima:{taglineEn:"Whirlpools, deep valleys and Awa culture.",taglineKo:"소용돌이와 깊은 계곡, 아와의 문화.",landscapeEn:"From the Naruto whirlpools and Yoshino River to the Iya gorges and the Tsurugi mountain range.",cultureEn:"Awa Odori, indigo dyeing and traditional puppet theatre are part of Tokushima's cultural heritage.",foodEn:"Tokushima ramen, Awa-odori chicken, Naruto wakame and sudachi citrus.",tipEn:"Allow extra time for the mountain roads and limited public transport around Iya and Oboke.",landscapeKo:"나루토 소용돌이와 요시노강부터 이야 계곡과 쓰루기 산맥까지 다양한 풍경이 펼쳐집니다.",cultureKo:"아와오도리와 쪽 염색, 전통 인형극 등 지역 문화가 이어집니다.",foodKo:"도쿠시마 라멘, 아와오도리 닭고기, 나루토 미역, 스다치 감귤을 맛보세요.",tipKo:"이야와 오보케의 산길 및 대중교통 운행 간격을 고려해 이동 시간을 넉넉히 잡으세요."},
 kagawa:{taglineEn:"Sanuki udon and Setouchi islands.",taglineKo:"사누키 우동과 세토 내해의 섬들.",landscapeEn:"Setouchi islands, the Sanuki Plain and coastal viewpoints around Yashima and Goshikidai.",cultureEn:"Visit Kotohira Shrine, explore contemporary art on the islands and discover traditional Marugame fans.",foodEn:"Sanuki udon, bone-in chicken, olives and seafood from the Seto Inland Sea.",tipEn:"Check ferry timetables for island visits and shop hours for udon restaurants, which may close when noodles sell out.",landscapeKo:"세토 내해의 섬들과 사누키 평야, 야시마와 고시키다이의 해안 풍경을 만나보세요.",cultureKo:"고토히라 신사와 섬의 현대 미술, 마루가메 부채 전통을 살펴보세요.",foodKo:"사누키 우동과 뼈 있는 닭고기 요리, 올리브, 세토 내해 해산물이 대표적입니다.",tipKo:"섬을 방문할 때는 페리 시간표를, 우동집은 면 소진 시 조기 마감 여부를 확인하세요."},
 ehime:{taglineEn:"Historic bath towns, island roads and citrus.",taglineKo:"역사 깊은 온천 마을과 섬길, 감귤의 고장.",landscapeEn:"The islands of the Seto Inland Sea, the Ishizuchi mountains and the ria coast of the Uwakai Sea.",cultureEn:"Dogo Onsen, Matsuyama Castle and the historic streets of Ozu and Uchiko offer a rich sense of Iyo history.",foodEn:"Tai meshi, jakoten, citrus and Imabari yakibuta tamago meshi.",tipEn:"Ehime stretches from east to west; allow time when combining Shimanami Kaido, Matsuyama and the southern Nanyo area.",landscapeKo:"세토 내해의 섬과 이시즈치 산지, 우와카이의 리아스식 해안을 둘러보세요.",cultureKo:"도고 온천과 마쓰야마성, 오즈와 우치코의 역사적인 거리를 통해 이요의 역사를 만나보세요.",foodKo:"도미밥, 자코텐, 감귤, 이마바리 야키부타 타마고메시가 대표 음식입니다.",tipKo:"에히메는 동서로 길게 뻗어 있어 시마나미 해도와 마쓰야마, 난요 지역을 함께 방문한다면 이동 시간을 넉넉히 잡으세요."},
 kochi:{taglineEn:"The Pacific, clear rivers and bold local food.",taglineKo:"태평양과 맑은 강, 풍성한 향토 음식.",landscapeEn:"The Pacific coastline, Cape Ashizuri and Muroto, plus the Shimanto and Niyodo rivers.",cultureEn:"Yosakoi Festival, Kochi's Sunday Market and the historic Kochi Castle are highlights of Tosa culture.",foodEn:"Seared bonito tataki, sawachi platters, Tosashimizu mackerel and yuzu citrus.",tipEn:"Kochi is a large prefecture with long travel distances; plan transport carefully for coastal and mountain areas.",landscapeKo:"태평양 해안과 아시즈리·무로토 곶, 시만토강과 니요도강을 따라 자연을 즐겨보세요.",cultureKo:"요사코이 축제와 고치 일요시장, 고치성이 도사의 문화를 보여줍니다.",foodKo:"가다랑어 타타키와 사와치 요리, 도사시미즈 고등어, 유자가 유명합니다.",tipKo:"고치현은 이동 거리가 긴 편입니다. 해안과 산간 지역으로 이동할 때 교통편을 꼼꼼히 계획하세요."}
};
const copy=(locale:Locale|undefined,jp:string,en:string,ko:string)=>locale==="en"?en:locale==="ko"?ko:jp;
function PrefectureCard({prefecture,locale}:{prefecture:typeof prefectureProfiles[number];locale?:Locale}){
 const p=prefixFor(locale);
 return <Link href={p+"/regions/"+prefecture.slug} className={"region-prefecture-card "+prefecture.slug}>
  <span>{prefecture.englishName} / PREFECTURE</span><h3>{prefecture.name}</h3><p>{locale==="en"?regionalTranslations[prefecture.slug].taglineEn:locale==="ko"?regionalTranslations[prefecture.slug].taglineKo:prefecture.tagline}</p><b>{copy(locale,"県のガイドを読む","EXPLORE PREFECTURE","현 가이드 보기")} ↗</b>
 </Link>;
}
export function RegionDirectory({locale}:{locale?:Locale}){
 return <main className="listing-page region-index-page"><div className="section-wrap">
  <span className="section-label">EXPLORE / REGIONAL GUIDE</span><h1 className="page-title">{copy(locale,"四国を、地域から知る。","Explore <em>Shikoku.</em>","지역으로 만나는 시코쿠.")}</h1>
  <p className="page-lead">{copy(locale,"四国4県・95市町村を地図から探し、土地ごとの食、温泉、自然、文化を紹介する地域ガイド。","Explore four prefectures and 95 municipalities through local food, hot springs, nature and culture.","시코쿠 4개 현과 95개 시정촌을 지도에서 찾아 음식, 온천, 자연과 문화를 만나보세요.")}</p>
  <InteractiveShikokuMap locale={locale||"ja"} articles={getCategoryArticles()}/>
  <section className="regional-prefecture-grid"><div className="section-label">FOUR PREFECTURES / 四国四県</div><div>{prefectureProfiles.map(item=><PrefectureCard key={item.slug} prefecture={item} locale={locale}/>)}</div></section>
 </div></main>;
}
export function PrefecturePage({slug,locale}:{slug:string;locale?:Locale}){
 const p=getPrefecture(slug);if(!p)notFound();
 const municipal=municipalities.filter(m=>m.prefectureSlug===p.slug);
 const relatedRestaurants=restaurants.filter(x=>x.prefecture.replace("県","")===p.name.replace("県",""));
 const relatedOnsens=onsens.filter(x=>x.prefecture.replace("県","")===p.name.replace("県",""));
 const relatedPlaces=places.filter(x=>x.area.includes(p.name.replace("県","")));
 const relatedThemes=themes.filter(x=>x.prefecture.includes(p.name.replace("県","")));
 const prefix=prefixFor(locale);
 return <main className="listing-page region-prefecture-page"><header className={"region-hero "+p.slug}><div className="section-wrap"><Link href={prefix+"/regions"} className="back-link">← {copy(locale,"四国の地域ガイド","ALL REGIONS","전체 지역")}</Link><span className="section-label">{p.englishName} / PREFECTURE</span><h1>{p.name}<em>{p.englishName}</em></h1><p>{locale==="en"?regionalTranslations[p.slug].taglineEn:locale==="ko"?regionalTranslations[p.slug].taglineKo:p.description}</p><div className="region-hero-count"><span>{municipal.length.toString().padStart(2,"0")}</span> MUNICIPALITIES</div></div></header>
 <div className="section-wrap region-page-body">
  <div className="region-story-grid"><section><span className="section-label">01 / THE LANDSCAPE</span><h2>{copy(locale,"土地の表情","LANDSCAPE","풍경")}</h2><p>{locale==="en"?regionalTranslations[p.slug].landscapeEn:locale==="ko"?regionalTranslations[p.slug].landscapeKo:p.landscape}</p></section><section><span className="section-label">02 / CULTURE & FOOD</span><h2>{copy(locale,"文化と食","CULTURE & FOOD","문화와 음식")}</h2><p>{locale==="en"?regionalTranslations[p.slug].cultureEn+" "+regionalTranslations[p.slug].foodEn:locale==="ko"?regionalTranslations[p.slug].cultureKo+" "+regionalTranslations[p.slug].foodKo:p.culture+" "+p.food}</p></section><section><span className="section-label">03 / TRAVEL NOTES</span><h2>{copy(locale,"旅のヒント","TRAVEL NOTES","여행 팁")}</h2><p>{locale==="en"?regionalTranslations[p.slug].tipEn:locale==="ko"?regionalTranslations[p.slug].tipKo:p.travelTip}</p></section></div>
  <InteractiveShikokuMap locale={locale||"ja"} selectedPrefecture={p.slug} articles={getCategoryArticles()}/>
  <section className="municipality-listing"><div className="section-heading"><div><span className="section-label">ALL MUNICIPALITIES / {p.englishName}</span><h2>{copy(locale,"市町村から探す","Explore local areas.","시정촌별로 찾기")}</h2></div><p>{municipal.length} MUNICIPALITIES</p></div><div className="municipality-grid">{municipal.map(m=><Link href={prefix+"/regions/"+p.slug+"/"+m.code} key={m.code}><span>{m.code}</span><strong>{m.name}</strong><b>↗</b></Link>)}</div></section>
  <section className="region-content-summary"><span className="section-label">FIELD GUIDE / ARTICLES</span><h2>{copy(locale,"この県の記事","Stories from this prefecture","이 현의 기사")}</h2><p>{copy(locale,"食、温泉、観光スポット、特集記事を県別にまとめています。","Browse local food, hot springs, places and editorial features.","음식, 온천, 관광지, 특집 기사를 현별로 모았습니다.")}</p><div className="region-summary-stats"><Link href={prefix+"/categories/food"}><strong>{relatedRestaurants.length}</strong><span>FOOD & CAFÉS</span></Link><Link href={prefix+"/categories/onsen"}><strong>{relatedOnsens.length}</strong><span>ONSEN</span></Link><Link href={prefix+"/categories/nature"}><strong>{relatedPlaces.length}</strong><span>PLACES</span></Link><Link href={prefix+"/categories/culture"}><strong>{relatedThemes.length}</strong><span>FEATURES</span></Link></div><Link href={prefix+"/categories"} className="outline-link">{copy(locale,"カテゴリーから記事を探す","BROWSE ALL CATEGORIES","카테고리별 기사 보기")} ↗</Link></section>
 </div></main>;
}
export function MunicipalityPage({prefectureSlug,code,locale}:{prefectureSlug:string;code:string;locale?:Locale}){
 const p=getPrefecture(prefectureSlug);const m=municipalities.find(item=>item.code===code&&item.prefectureSlug===prefectureSlug);if(!p||!m)notFound();
 const intro=getMunicipalityDescription(m.name,p.name);
 const localRestaurants=restaurants.filter(x=>x.prefecture.replace("県","")===p.name.replace("県","")&&(x.area.includes(m.name)||x.address.includes(m.name)));
 const localOnsens=onsens.filter(x=>x.prefecture.replace("県","")===p.name.replace("県","")&&(x.area.includes(m.name)||x.address.includes(m.name)));
 const prefix=prefixFor(locale);
 const localLinks=[
  ...localRestaurants.map(x=>({id:"r-"+x.slug,title:x.name,href:"/food/"+x.slug,kind:"FOOD",description:x.description})),
  ...localOnsens.map(x=>({id:"o-"+x.slug,title:x.name,href:"/onsen/"+x.slug,kind:"ONSEN",description:x.description}))
 ];
 return <main className="listing-page municipality-page"><header className={"municipality-hero "+p.slug}><div className="section-wrap"><div className="restaurant-breadcrumb"><Link href={prefix+"/regions"}>REGIONS</Link><span>/</span><Link href={prefix+"/regions/"+p.slug}>{p.englishName}</Link><span>/</span><span>{m.name}</span></div><span className="section-label">{p.englishName} / MUNICIPAL GUIDE</span><h1>{m.name}</h1><p>{locale==="en"?"A local guide to "+m.name+", "+p.englishName+". Discover the area through the places and stories listed below.":locale==="ko"?p.name+" "+m.name+"의 지역 가이드입니다. 아래의 장소와 이야기를 통해 지역을 살펴보세요.":intro}</p><span className="municipality-code">LOCAL GOVERNMENT CODE / {m.code}</span></div></header>
 <div className="section-wrap region-page-body">
  <section className="municipality-intro"><span className="section-label">01 / ABOUT THIS AREA</span><h2>{copy(locale,"このまちを知る","About the area","지역 소개")}</h2><p>{locale==="en"?"This municipality is part of "+p.englishName+". Browse the published local guides below and explore the wider prefecture through the map.":locale==="ko"?p.name+"의 일부 지역으로, 아래에 등록된 가이드를 통해 지역을 살펴보고 지도로 주변 시정촌도 찾아보세요.":intro}</p><p className="municipality-context">{copy(locale,"市町村ごとの紹介は、自治体名や地域情報の確認に基づいて掲載しています。スポット・飲食店・温泉などの掲載情報がある場合は、このページから各記事へ移動できます。","Municipality names and current municipal structure are checked against current regional references. Links below connect to published place, restaurant and onsen guides where available.","시정촌 이름과 현재 행정 구역을 기준으로 구성했습니다. 아래 링크에서 등록된 관광지와 음식점, 온천 가이드를 확인할 수 있습니다.")}</p></section>
  <InteractiveShikokuMap locale={locale||"ja"} selectedPrefecture={p.slug} selectedMunicipalityCode={m.code} articles={getCategoryArticles()}/>
  <section className="municipality-local-links"><span className="section-label">02 / LOCAL STORIES</span><h2>{copy(locale,"この地域の掲載記事","Published local guides","지역에 등록된 가이드")}</h2>{localLinks.length>0?<div className="municipality-article-grid">{localLinks.map(x=><Link key={x.id} href={prefix+x.href}><span>{x.kind}</span><h3>{x.title}</h3><p>{x.description}</p><b>READ GUIDE ↗</b></Link>)}</div>:<div className="regional-empty"><p>{copy(locale,"この市町村の個別記事は現在準備中です。県別・カテゴリ別のガイドから、周辺エリアの情報をご覧ください。","A dedicated guide for this municipality is not published yet. Browse the prefecture and category directories for nearby information.","이 시정촌의 개별 가이드는 준비 중입니다. 현별·카테고리별 가이드에서 주변 정보를 확인해 주세요.")}</p><Link className="outline-link" href={prefix+"/categories"}>{copy(locale,"カテゴリーから探す","BROWSE CATEGORIES","카테고리 보기")} ↗</Link></div>}</section>
  <section className="municipality-nearby"><span className="section-label">03 / CONTINUE EXPLORING</span><div><Link href={prefix+"/regions/"+p.slug}>← {p.name} {copy(locale,"の全市町村","ALL MUNICIPALITIES","전체 시정촌")}</Link><Link href={prefix+"/categories"}>{copy(locale,"カテゴリーから記事を探す","BROWSE CATEGORIES","카테고리별 기사 보기")} ↗</Link></div></section>
 </div></main>;
}
