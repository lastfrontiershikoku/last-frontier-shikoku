"use client";
import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { criterionLabel, isReviewSpotType, reviewCriteria, type ReviewSpotType } from "../data/reviewCriteria";

type Locale="ja"|"en"|"ko";
type ReviewPhoto={id:string;url:string;tag:string;caption:string;sort_order:number};
type Review={id:string;spot_type:ReviewSpotType;display_name:string;title:string;body:string;ratings:Record<string,number>;overall_score:number;visit_month:string|null;travel_style:string;stay_length:string;budget_band:string;recommended:boolean;tip:string|null;caution:string|null;created_at:string;photos:ReviewPhoto[]};
const labels={
 ja:{title:"旅人のリアルな記録",lead:"点数だけでは伝わらない、訪問した人の体験を集めています。",write:"この場所の口コミを投稿",count:"件の口コミ",empty:"まだ口コミはありません。最初の体験を共有してください。",loading:"口コミを読み込み中…",pending:"投稿を受け付けました。内容を確認してから公開します。",disabled:"口コミ投稿は現在準備中です。運営側の保存基盤設定が完了すると利用できます。",visit:"訪問時期",travel:"旅のスタイル",stay:"滞在時間",budget:"予算の目安",recommended:"人におすすめしたい",yes:"おすすめ",no:"今回はおすすめしない",photos:"現地写真",photoHelp:"写真は最大20枚。JPEG・PNG・WebPを選ぶと、位置情報などのメタデータを除いてWebPに変換します。",addPhotos:"写真を選択",name:"表示名",namePlaceholder:"例：旅する人",titleField:"口コミタイトル",body:"体験の詳細",bodyPlaceholder:"実際に訪問したときの様子、良かった点、気になった点を教えてください。",tip:"訪問者へのアドバイス",tipPlaceholder:"例：午前中は比較的ゆっくり見学できました。",caution:"事前に知っておきたいこと",cautionPlaceholder:"例：現金のみの場所がありました。",rating:"テーマ別評価",ratingHelp:"実際に体験した項目を3つ以上、1〜5で評価してください。",send:"口コミを送信",sending:"写真と口コミを保存中…",terms:"自分で撮影した写真、または掲載許可を得た写真を投稿します。内容の確認・公開ルールに同意します。",selectOne:"評価を選択",photoTags:["風景・眺め","料理・飲み物","施設・設備","作品・展示","道・移動","その他"],travelStyles:["ひとり旅","家族","友人・グループ","カップル","お遍路","サイクリング","アート巡り"],stayOptions:["30分未満","30分〜1時間","1〜2時間","半日","1日","宿泊"],budgetOptions:["無料","〜1,000円","1,001〜3,000円","3,001〜5,000円","5,001〜10,000円","10,001円以上","宿泊・交通込みで不明"],ratingNames:["物足りない","やや不満","ふつう","満足","とても満足"],reviews:"みんなの体験",score:"平均評価",recommendRate:"おすすめ率",photosCount:"写真",reviewedOn:"訪問",tipLabel:"旅人メモ",cautionLabel:"注意点",more:"続きを読む",remove:"削除",uploading:"写真をアップロード中",failed:"写真を処理できませんでした。JPEG・PNG・WebPの画像をお試しください。",tooLarge:"写真は1枚あたり2MB以下に圧縮してください。",minBody:"体験の具体性を高めるため、本文は30文字以上で入力してください。",minRatings:"テーマ別評価を3項目以上入力してください。",required:"表示名・タイトル・本文・訪問時期を入力してください。",formError:"送信できませんでした。入力内容を確認して再度お試しください。",rateError:"投稿回数が多いため、時間をおいてからお試しください。",dateUnknown:"訪問時期未入力",sort:"新着順",tooMany:"写真は一度に20枚まで投稿できます。"},
 en:{title:"Real stories from travellers",lead:"Beyond star ratings: practical details and first-hand experiences from people who have been there.",write:"Write a review",count:"reviews",empty:"No reviews yet. Be the first to share your experience.",loading:"Loading reviews…",pending:"Your review has been received. It will be published after moderation.",disabled:"Community reviews are being prepared. They will be available once the site storage is configured.",visit:"Visit month",travel:"Travel style",stay:"Time spent",budget:"Budget guide",recommended:"Would recommend",yes:"Recommended",no:"Not recommended",photos:"Visit photos",photoHelp:"Up to 20 images. JPEG, PNG and WebP are converted to WebP with location metadata removed.",addPhotos:"Choose photos",name:"Display name",namePlaceholder:"e.g. Island traveller",titleField:"Review title",body:"Your experience",bodyPlaceholder:"Tell us what the visit was like, what stood out and what could be better.",tip:"A tip for future visitors",tipPlaceholder:"e.g. Arriving in the morning made the visit calmer.",caution:"What to know before visiting",cautionPlaceholder:"e.g. One area only accepted cash.",rating:"Experience scores",ratingHelp:"Rate at least three aspects you actually experienced, from 1 to 5.",send:"Submit review",sending:"Saving your photos and review…",terms:"I am uploading my own photos or images I have permission to publish. I agree to the review and moderation rules.",selectOne:"Select a score",photoTags:["Scenery","Food & drink","Facilities","Artworks","Routes & transport","Other"],travelStyles:["Solo","Family","Friends / group","Couple","Pilgrimage","Cycling","Art trip"],stayOptions:["Under 30 min","30–60 min","1–2 hours","Half day","Full day","Overnight"],budgetOptions:["Free","Up to ¥1,000","¥1,001–3,000","¥3,001–5,000","¥5,001–10,000","Over ¥10,000","Not sure / includes travel or stay"],ratingNames:["Poor","Below average","Average","Good","Excellent"],reviews:"Traveller reviews",score:"Average score",recommendRate:"Would recommend",photosCount:"photos",reviewedOn:"Visited",tipLabel:"Traveller tip",cautionLabel:"A heads-up",more:"Read more",remove:"Remove",uploading:"Uploading photo",failed:"Could not process this image. Try a JPEG, PNG or WebP file.",tooLarge:"Please use images that compress to 2MB or less.",minBody:"Please write at least 30 characters so other travellers can understand the experience.",minRatings:"Please rate at least three experience criteria.",required:"Enter a display name, title, review and visit month.",formError:"Unable to submit. Check your entries and try again.",rateError:"Too many submissions. Please try again later.",dateUnknown:"Visit month not supplied",sort:"Newest first",tooMany:"A review can include up to 20 photos."},
 ko:{title:"여행자의 실제 방문 기록",lead:"별점만으로 알 수 없는 현장 경험과 실용적인 정보를 모읍니다.",write:"방문 후기 작성",count:"개 후기",empty:"아직 후기가 없습니다. 첫 경험을 공유해 주세요.",loading:"후기를 불러오는 중…",pending:"후기가 접수되었습니다. 확인 후 공개됩니다.",disabled:"후기 기능을 준비 중입니다. 저장 공간 설정이 완료되면 사용할 수 있습니다.",visit:"방문 시기",travel:"여행 스타일",stay:"체류 시간",budget:"예산 가이드",recommended:"다른 사람에게 추천",yes:"추천",no:"비추천",photos:"현장 사진",photoHelp:"최대 20장. JPEG·PNG·WebP를 위치 정보 등 메타데이터를 제거한 WebP로 변환합니다.",addPhotos:"사진 선택",name:"표시 이름",namePlaceholder:"예: 섬 여행자",titleField:"후기 제목",body:"방문 경험",bodyPlaceholder:"방문 당시의 모습, 좋았던 점, 아쉬웠던 점을 알려 주세요.",tip:"다음 방문자를 위한 팁",tipPlaceholder:"예: 오전에 방문하니 비교적 한산했습니다.",caution:"방문 전 알아둘 점",cautionPlaceholder:"예: 현금만 가능한 곳이 있었습니다.",rating:"주제별 평가",ratingHelp:"직접 경험한 항목을 3개 이상, 1~5점으로 평가해 주세요.",send:"후기 등록",sending:"사진과 후기를 저장 중…",terms:"직접 촬영했거나 게시 권한을 얻은 사진을 올립니다. 후기 및 검토 정책에 동의합니다.",selectOne:"평가 선택",photoTags:["풍경·전망","음식·음료","시설·설비","작품·전시","길·이동","기타"],travelStyles:["혼자 여행","가족","친구·그룹","커플","순례","사이클링","예술 여행"],stayOptions:["30분 미만","30분~1시간","1~2시간","반나절","하루","숙박"],budgetOptions:["무료","1,000엔 이하","1,001~3,000엔","3,001~5,000엔","5,001~10,000엔","10,000엔 이상","숙박·교통 포함으로 불명"],ratingNames:["아쉬움","다소 불만","보통","만족","매우 만족"],reviews:"여행자 후기",score:"평균 평가",recommendRate:"추천 비율",photosCount:"장 사진",reviewedOn:"방문",tipLabel:"여행자 팁",cautionLabel:"주의 사항",more:"더 보기",remove:"삭제",uploading:"사진 업로드 중",failed:"이미지를 처리할 수 없습니다. JPEG·PNG·WebP 파일을 사용해 주세요.",tooLarge:"1장당 2MB 이하로 압축되는 사진을 사용해 주세요.",minBody:"구체적인 경험을 위해 본문을 30자 이상 입력해 주세요.",minRatings:"주제별 평가를 3개 이상 입력해 주세요.",required:"표시 이름, 제목, 본문, 방문 시기를 입력해 주세요.",formError:"등록할 수 없습니다. 입력 내용을 확인한 뒤 다시 시도해 주세요.",rateError:"등록 횟수가 많습니다. 잠시 후 다시 시도해 주세요.",dateUnknown:"방문 시기 미입력",sort:"최신순",tooMany:"후기당 사진은 최대 20장까지 등록할 수 있습니다."}
} as const;
function localeFromPath(path:string):Locale{const first=path.split("/").filter(Boolean)[0];return first==="en"||first==="ko"?first:"ja";}
const sidebarNotes:Record<Locale,{kicker:string;heading:string;items:[string,string][]}>={
 ja:{kicker:"THE LAST FRONTIER REVIEW STANDARD",heading:"点数ではなく、旅に役立つ記録へ。",items:[["現地目線の評価","カテゴリごとに評価項目を変え、体験した項目だけを採点。"],["訪問コンテクスト","訪問月、旅のスタイル、滞在時間、予算感をセットで記録。"],["写真に情報を付加","最大20枚。写真ごとに対象タグと短い説明を添えられます。"],["公開前チェック","投稿は確認後に公開。宣伝・虚偽・権利侵害を防ぎます。"]]},
 en:{kicker:"THE LAST FRONTIER REVIEW STANDARD",heading:"Make every review useful for a journey.",items:[["Experience-based scores","Criteria change by category; rate only the things you experienced."],["Visit context","Record the month, travel style, time spent and budget range."],["Informative photo sets","Add up to 20 images, each with a subject tag and caption."],["Moderated publication","Submissions are checked before publication to limit spam and rights violations."]]},
 ko:{kicker:"THE LAST FRONTIER REVIEW STANDARD",heading:"별점보다 여행에 도움이 되는 기록.",items:[["현장 경험 중심 평가","카테고리별 평가 항목을 바꾸고 실제 경험한 항목만 평가합니다."],["방문 맥락","방문 월, 여행 스타일, 체류 시간, 예산을 함께 기록합니다."],["정보가 있는 사진 묶음","최대 20장, 사진마다 주제 태그와 설명을 추가할 수 있습니다."],["공개 전 검토","홍보·허위 정보·저작권 침해를 줄이기 위해 확인 후 공개합니다."]]}
};
function reviewUrl(type:ReviewSpotType,slug:string,name:string,area:string){return "/reviews?type="+encodeURIComponent(type)+"&slug="+encodeURIComponent(slug)+"&name="+encodeURIComponent(name)+"&area="+encodeURIComponent(area);}
function scoreText(score:number){return score.toFixed(1);}
function ReviewCards({reviews,locale}:{reviews:Review[];locale:Locale}){
 const t=labels[locale];
 if(!reviews.length)return <p className="review-empty">{t.empty}</p>;
 return <div className="review-card-list">{reviews.map(review=><article className="community-review-card" key={review.id}>
  <div className="community-review-top"><div><strong>{review.display_name}</strong><span>{review.visit_month||t.dateUnknown}</span></div><b>{scoreText(Number(review.overall_score)||0)} <i>★</i></b></div>
  <h3>{review.title}</h3><p className="community-review-body">{review.body}</p>
  <div className="community-review-score-grid">{Object.entries(review.ratings||{}).map(([key,value])=>{const item=reviewCriteria[review.spot_type]?.find(c=>c.key===key);return item?<span key={key}>{criterionLabel(item,locale)} <b>{value}/5</b></span>:null;})}</div>
  {review.photos?.length>0&&<div className="community-review-photos">{review.photos.map(photo=><figure key={photo.id}><img src={photo.url} alt={photo.caption||photo.tag} loading="lazy"/><figcaption><span>{photo.tag}</span>{photo.caption&&<small>{photo.caption}</small>}</figcaption></figure>)}</div>}
  <div className="community-review-meta"><span>{review.travel_style}</span><span>{review.stay_length}</span><span>{review.budget_band}</span><b>{review.recommended?t.yes:t.no}</b></div>
  {review.tip&&<p className="community-review-tip"><b>{t.tipLabel}</b>{review.tip}</p>}
  {review.caution&&<p className="community-review-caution"><b>{t.cautionLabel}</b>{review.caution}</p>}
 </article>)}</div>;
}
export function ReviewSection({spotType,spotSlug,spotName,area=""}:{spotType:ReviewSpotType;spotSlug:string;spotName:string;area?:string}){
 const locale=localeFromPath(usePathname()||"/"),t=labels[locale];
 const prefix=locale==="ja"?"":"/"+locale;
 const [reviews,setReviews]=useState<Review[]>([]);
 const [configured,setConfigured]=useState<boolean|null>(null);
 const [loading,setLoading]=useState(true);
 useEffect(()=>{let active=true;fetch("/api/reviews?type="+encodeURIComponent(spotType)+"&slug="+encodeURIComponent(spotSlug),{cache:"no-store"}).then(async r=>{const data=await r.json();if(active){setConfigured(data.configured!==false&&r.ok);setReviews(data.reviews||[]);}}).catch(()=>{if(active)setConfigured(false);}).finally(()=>{if(active)setLoading(false);});return()=>{active=false;}},[spotType,spotSlug]);
 const average=reviews.length?reviews.reduce((sum,item)=>sum+(Number(item.overall_score)||0),0)/reviews.length:0;
 const recommended=reviews.length?Math.round(100*reviews.filter(item=>item.recommended).length/reviews.length):0;
 return <section className="review-section">
  <div className="review-section-heading"><div><span className="section-label">COMMUNITY FIELD NOTES</span><h2>{t.title}</h2><p>{t.lead}</p></div><Link href={prefix+reviewUrl(spotType,spotSlug,spotName,area)} className="review-write-link">{t.write} ↗</Link></div>
  <div className="review-summary-row"><div><strong>{reviews.length?scoreText(average):"—"}</strong><span>{t.score}</span></div><div><strong>{reviews.length}</strong><span>{t.count}</span></div><div><strong>{reviews.length?recommended+"%":"—"}</strong><span>{t.recommendRate}</span></div></div>
  {loading?<p className="review-empty">{t.loading}</p>:configured===false?<p className="review-setup-note">{t.disabled}</p>:<ReviewCards reviews={reviews.slice(0,4)} locale={locale}/>}
  {reviews.length>4&&<Link href={prefix+reviewUrl(spotType,spotSlug,spotName,area)} className="review-all-link">{t.more} · {reviews.length} {t.count} ↗</Link>}
 </section>;
}
type PhotoDraft={file:File;preview:string;tag:string;caption:string};
async function compressPhoto(source:File):Promise<File>{
 if(source.size>15*1024*1024)throw new Error("too-large");
 if(!["image/jpeg","image/png","image/webp"].includes(source.type))throw new Error("format");
 if(typeof createImageBitmap==="undefined")throw new Error("format");
 const bitmap=await createImageBitmap(source);
 try{
  let maxEdge=2000;
  for(let pass=0;pass<3;pass++){
   const scale=Math.min(1,maxEdge/Math.max(bitmap.width,bitmap.height));
   const canvas=document.createElement("canvas");canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
   const context=canvas.getContext("2d");if(!context)throw new Error("format");context.drawImage(bitmap,0,0,canvas.width,canvas.height);
   const quality=pass===0?0.86:pass===1?0.76:0.66;
   const blob=await new Promise<Blob|null>(resolve=>canvas.toBlob(resolve,"image/webp",quality));
   if(blob&&blob.size<=2*1024*1024)return new File([blob],source.name.replace(/\.[^.]+$/,"")+".webp",{type:"image/webp",lastModified:Date.now()});
   maxEdge=Math.round(maxEdge*0.82);
  }
  throw new Error("too-large");
 }finally{bitmap.close();}
}
export function ReviewPageClient({spotType,spotSlug,spotName,area=""}:{spotType:string;spotSlug:string;spotName:string;area?:string}){
 const locale=localeFromPath(usePathname()||"/");
 const prefix=locale==="ja"?"":"/"+locale;
 const t=labels[locale];
 const sidebar=sidebarNotes[locale];
 const validType=isReviewSpotType(spotType);
 const type=validType?spotType:"place";
 const criteria=reviewCriteria[type];
 const [reviews,setReviews]=useState<Review[]>([]);
 const [configured,setConfigured]=useState<boolean|null>(null);
 const [loading,setLoading]=useState(true);
 const [name,setName]=useState("");
 const [title,setTitle]=useState("");
 const [body,setBody]=useState("");
 const [month,setMonth]=useState("");
 const [travel,setTravel]=useState<string>(t.travelStyles[0]);
 const [stay,setStay]=useState<string>(t.stayOptions[2]);
 const [budget,setBudget]=useState<string>(t.budgetOptions[1]);
 const [ratings,setRatings]=useState<Record<string,number>>({});
 const [recommended,setRecommended]=useState(true);
 const [tip,setTip]=useState("");
 const [caution,setCaution]=useState("");
 const [photos,setPhotos]=useState<PhotoDraft[]>([]);
 const [consent,setConsent]=useState(false);
 const [honeypot,setHoneypot]=useState("");
 const [submitting,setSubmitting]=useState(false);
 const [status,setStatus]=useState("");
 const [error,setError]=useState("");
 const inputRef=useRef<HTMLInputElement>(null);
 const photoUrlsRef=useRef<string[]>([]);
 useEffect(()=>{let active=true;if(!validType||!spotSlug){setConfigured(false);setLoading(false);return;}fetch("/api/reviews?type="+encodeURIComponent(type)+"&slug="+encodeURIComponent(spotSlug),{cache:"no-store"}).then(async r=>{const data=await r.json();if(active){setConfigured(data.configured!==false&&r.ok);setReviews(data.reviews||[]);}}).catch(()=>{if(active)setConfigured(false);}).finally(()=>{if(active)setLoading(false);});return()=>{active=false;}},[type,spotSlug,validType]);
 useEffect(()=>()=>{photoUrlsRef.current.forEach(url=>URL.revokeObjectURL(url));},[]);
 const average=useMemo(()=>{const vals=Object.values(ratings);return vals.length?vals.reduce((a,b)=>a+b,0)/vals.length:0;},[ratings]);
 async function addFiles(event:ChangeEvent<HTMLInputElement>){
  const selected=Array.from(event.target.files||[]);event.target.value="";
  if(!selected.length)return;
  if(photos.length+selected.length>20){setError("20");return;}
  setError("");
  const next:PhotoDraft[]=[];
  for(const source of selected){
   try{const file=await compressPhoto(source);const preview=URL.createObjectURL(file);photoUrlsRef.current.push(preview);next.push({file,preview,tag:t.photoTags[0],caption:""});}
   catch(e){setError(e instanceof Error&&e.message==="too-large"?t.tooLarge:t.failed);next.forEach(photo=>URL.revokeObjectURL(photo.preview));return;}
  }
  setPhotos(current=>[...current,...next]);
 }
 function updatePhoto(index:number,field:"caption"|"tag",value:string){setPhotos(current=>current.map((photo,i)=>i===index?{...photo,[field]:value}:photo));}
 function removePhoto(index:number){setPhotos(current=>{const found=current[index];if(found){URL.revokeObjectURL(found.preview);photoUrlsRef.current=photoUrlsRef.current.filter(url=>url!==found.preview);}return current.filter((_,i)=>i!==index);});}
 async function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();setError("");setStatus("");
  if(!name.trim()||!title.trim()||!month||body.trim().length<30){setError(body.trim().length<30?t.minBody:t.required);return;}
  if(Object.keys(ratings).length<3){setError(t.minRatings);return;}
  if(!consent){setError(t.terms);return;}
  if(!validType||!spotSlug){setError(t.formError);return;}
  setSubmitting(true);
  try{
   const submissionId=crypto.randomUUID();
   const imagePaths:string[]=[];
   for(let i=0;i<photos.length;i++){
    const form=new FormData();form.set("submissionId",submissionId);form.set("file",photos[i].file);
    const upload=await fetch("/api/reviews/photos",{method:"POST",body:form});
    const result=await upload.json();
    if(!upload.ok)throw new Error(result.error==="rate-limit"?t.rateError:t.formError);
    imagePaths.push(result.path);
   }
   const payload={spotType:type,spotSlug,spotName,area,submissionId,displayName:name.trim(),title:title.trim(),body:body.trim(),visitMonth:month,travelStyle:travel,stayLength:stay,budgetBand:budget,ratings, recommended,tip:tip.trim(),caution:caution.trim(),photos:photos.map((photo,index)=>({path:imagePaths[index],tag:photo.tag,caption:photo.caption.trim()})),honeypot};
   const response=await fetch("/api/reviews",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
   const result=await response.json();
   if(!response.ok){if(result.error==="rate-limit")throw new Error(t.rateError);throw new Error(t.formError);}
   setStatus(t.pending);setName("");setTitle("");setBody("");setMonth("");setRatings({});setTip("");setCaution("");setPhotos(current=>{current.forEach(p=>URL.revokeObjectURL(p.preview));return [];});setConsent(false);
  }catch(e){setError(e instanceof Error?e.message:t.formError);}
  finally{setSubmitting(false);}
 }
 return <main className="listing-page review-page">
  <div className="section-wrap">
   <div className="section-label">COMMUNITY FIELD NOTES / SHIKOKU</div>
   <div className="review-page-header"><div><p className="review-breadcrumb"><Link href={prefix+"/"}>HOME</Link> / COMMUNITY REVIEW</p><h1>{spotName}</h1><p>{area} · {t.title}</p></div><div className="review-page-score"><strong>{reviews.length?scoreText(average):"—"}</strong><span>{reviews.length} {t.count}</span></div></div>
   <div className="review-page-intro"><span>FIELD NOTE 01</span><div><h2>{t.lead}</h2><p>{locale==="ja"?"味だけ、景色だけではなく、その場所で過ごした時間を記録する口コミです。":locale==="en"?"A review is a record of the time you spent there, not just a rating.":"별점뿐 아니라 그곳에서 보낸 시간을 기록하는 후기입니다."}</p></div></div>
   <div className="review-page-grid">
    <section className="review-form-panel">
     <span className="section-label">WRITE YOUR FIELD NOTE</span><h2>{t.write}</h2>
     {configured===false?<p className="review-setup-note">{t.disabled}</p>:loading?<p className="review-empty">{t.loading}</p>:<form className="community-review-form" onSubmit={submit}>
      <div className="review-form-two"><label>{t.name}<input value={name} onChange={e=>setName(e.target.value)} maxLength={24} required placeholder={t.namePlaceholder}/></label><label>{t.visit}<input type="month" value={month} onChange={e=>setMonth(e.target.value)} required/></label></div>
      <label>{t.titleField}<input value={title} onChange={e=>setTitle(e.target.value)} maxLength={80} required/></label>
      <div className="review-rating-header"><div><h3>{t.rating}</h3><p>{t.ratingHelp}</p></div><strong>{average?scoreText(average):"—"} / 5</strong></div>
      <div className="review-criterion-list">{criteria.map(item=><div className="review-criterion" key={item.key}><div><b>{criterionLabel(item,locale)}</b><small>{locale==="ja"?item.description:""}</small></div><div className="review-rating-options">{[1,2,3,4,5].map(value=><button type="button" key={value} className={ratings[item.key]===value?"selected":""} aria-label={criterionLabel(item,locale)+" "+value} onClick={()=>setRatings(current=>({...current,[item.key]:value}))}>{value}</button>)}</div><small className="review-rating-name">{ratings[item.key]?t.ratingNames[ratings[item.key]-1]:t.selectOne}</small></div>)}</div>
      <label>{t.body}<textarea rows={6} value={body} onChange={e=>setBody(e.target.value)} minLength={30} maxLength={2400} required placeholder={t.bodyPlaceholder}/><small>{body.length}/2400</small></label>
      <div className="review-form-three"><label>{t.travel}<select value={travel} onChange={e=>setTravel(e.target.value)}>{t.travelStyles.map(x=><option key={x}>{x}</option>)}</select></label><label>{t.stay}<select value={stay} onChange={e=>setStay(e.target.value)}>{t.stayOptions.map(x=><option key={x}>{x}</option>)}</select></label><label>{t.budget}<select value={budget} onChange={e=>setBudget(e.target.value)}>{t.budgetOptions.map(x=><option key={x}>{x}</option>)}</select></label></div>
      <div className="review-tips-grid"><label>{t.tip}<textarea rows={3} value={tip} onChange={e=>setTip(e.target.value)} maxLength={240} placeholder={t.tipPlaceholder}/></label><label>{t.caution}<textarea rows={3} value={caution} onChange={e=>setCaution(e.target.value)} maxLength={240} placeholder={t.cautionPlaceholder}/></label></div>
      <div className="review-recommend-toggle"><span>{t.recommended}</span><button type="button" className={recommended?"active":""} onClick={()=>setRecommended(true)}>{t.yes}</button><button type="button" className={!recommended?"active":""} onClick={()=>setRecommended(false)}>{t.no}</button></div>
      <div className="review-photo-upload"><div><h3>{t.photos} <b>{photos.length}/20</b></h3><p>{t.photoHelp}</p></div><button type="button" className="review-photo-select" onClick={()=>inputRef.current?.click()} disabled={photos.length>=20}>{t.addPhotos} +</button><input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" multiple hidden onChange={addFiles}/></div>
      {photos.length>0&&<div className="review-photo-drafts">{photos.map((photo,index)=><div className="review-photo-draft" key={photo.preview}><img src={photo.preview} alt="Preview"/><button type="button" onClick={()=>removePhoto(index)}>{t.remove} ×</button><select value={photo.tag} onChange={e=>updatePhoto(index,"tag",e.target.value)}>{t.photoTags.map(tag=><option key={tag}>{tag}</option>)}</select><input value={photo.caption} onChange={e=>updatePhoto(index,"caption",e.target.value)} maxLength={80} placeholder={locale==="ja"?"写真の説明（任意）":locale==="en"?"Photo caption (optional)":"사진 설명 (선택)"}/></div>)}</div>}
      <label className="review-honeypot" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={honeypot} onChange={e=>setHoneypot(e.target.value)}/></label>
      <label className="review-consent"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/><span>{t.terms}</span></label>
      {error&&<p className="review-error" role="alert">{error==="20"?t.tooMany:error}</p>}
      {status&&<p className="review-success" role="status">{status}</p>}
      <button type="submit" className="review-submit" disabled={submitting}>{submitting?t.sending:t.send} ↗</button>
     </form>}
    </section>
    <aside className="review-sidebar">
     <span className="section-label">{sidebar.kicker}</span><h2>{sidebar.heading}</h2>
     <ol>{sidebar.items.map(item=><li key={item[0]}><b>{item[0]}</b><span>{item[1]}</span></li>)}</ol>
     <div className="review-rating-legend"><b>1 — 5</b><span>{t.ratingNames.join(" → ")}</span></div>
    </aside>
   </div>
   <section className="review-page-list"><div className="section-label">COMMUNITY FIELD NOTES</div><h2>{t.reviews}</h2>{loading?<p className="review-empty">{t.loading}</p>:<ReviewCards reviews={reviews} locale={locale}/>}</section>
   <div className="review-back"><Link href={prefix+"/places"}>← BACK TO FIELD GUIDE</Link></div>
  </div>
 </main>;
}
