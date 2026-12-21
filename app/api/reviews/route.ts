import {createHash} from "node:crypto";
import {NextResponse} from "next/server";
import {getSupabaseAdmin,REVIEW_PHOTO_BUCKET} from "../../../lib/supabaseAdmin";
import {isReviewSpotType,reviewCriteria} from "../../../data/reviewCriteria";

export const runtime="nodejs";
export const dynamic="force-dynamic";
const slugPattern=/^[a-z0-9][a-z0-9-]{0,95}$/;
const uuidPattern=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function validText(value:unknown,max:number){return typeof value==="string"&&value.trim().length>0&&value.trim().length<=max;}
function sameOrigin(request:Request){
 const origin=request.headers.get("origin");
 if(!origin)return false;
 try{return new URL(origin).host===new URL(request.url).host;}catch{return false;}
}
function ipFingerprint(request:Request){
 const forwarded=request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()||request.headers.get("x-real-ip")||"unknown";
 const salt=process.env.REVIEW_RATE_LIMIT_SALT||process.env.SUPABASE_SERVICE_ROLE_KEY||"review-rate-limit";
 return createHash("sha256").update(salt+":"+forwarded).digest("hex");
}

export async function GET(request:Request){
 const admin=getSupabaseAdmin();
 if(!admin)return NextResponse.json({configured:false,reviews:[]});
 const url=new URL(request.url);
 const type=url.searchParams.get("type")||"";
 const slug=url.searchParams.get("slug")||"";
 if(!isReviewSpotType(type)||!slugPattern.test(slug))return NextResponse.json({error:"invalid-target"}, {status:400});
 const {data:reviews,error}=await admin.from("community_reviews")
  .select("id,spot_type,display_name,title,body,ratings,overall_score,visit_month,travel_style,stay_length,budget_band,recommended,tip,caution,created_at")
  .eq("spot_type",type).eq("spot_slug",slug).eq("status","approved")
  .order("created_at",{ascending:false}).limit(50);
 if(error)return NextResponse.json({configured:false,reviews:[],error:"review-storage-not-ready"}, {status:503});
 const ids=(reviews||[]).map(review=>review.id);
 let photosByReview:Record<string,unknown[]>={};
 if(ids.length){
  const {data:photos}=await admin.from("community_review_photos")
   .select("id,review_id,storage_path,tag,caption,sort_order")
   .in("review_id",ids).order("sort_order",{ascending:true});
  const paths=(photos||[]).map(photo=>photo.storage_path);
  const signed=paths.length?await admin.storage.from(REVIEW_PHOTO_BUCKET).createSignedUrls(paths,60*60*12):{data:[]};
  const urlByPath:Record<string,string>={};
  (signed.data||[]).forEach((item:any)=>{if(item.path&&item.signedUrl)urlByPath[item.path]=item.signedUrl;});
  (photos||[]).forEach(photo=>{
   const row={id:photo.id,url:urlByPath[photo.storage_path]||"",tag:photo.tag,caption:photo.caption,sort_order:photo.sort_order};
   (photosByReview[photo.review_id] ||= []).push(row);
  });
 }
 const result=(reviews||[]).map(review=>({...review,photos:photosByReview[review.id]||[]}));
 return NextResponse.json({configured:true,reviews:result},{headers:{"Cache-Control":"no-store"}});
}

export async function POST(request:Request){
 if(!sameOrigin(request))return NextResponse.json({error:"origin-denied"},{status:403});
 const admin=getSupabaseAdmin();
 if(!admin)return NextResponse.json({error:"not-configured"},{status:503});
 let payload:any;
 try{payload=await request.json();}catch{return NextResponse.json({error:"invalid-json"},{status:400});}
 // Silent honeypot: bots that fill the hidden website field receive a success-shaped response.
 if(typeof payload?.honeypot==="string"&&payload.honeypot.trim())return NextResponse.json({ok:true});
 const type=payload?.spotType,slug=payload?.spotSlug,submissionId=payload?.submissionId;
 if(!isReviewSpotType(type)||typeof slug!=="string"||!slugPattern.test(slug)||!uuidPattern.test(submissionId||""))
  return NextResponse.json({error:"invalid-target"},{status:400});
 if(!validText(payload.displayName,24)||!validText(payload.title,80)||!validText(payload.body,2400)||payload.body.trim().length<30)
  return NextResponse.json({error:"invalid-review"},{status:400});
 if(!/^\d{4}-\d{2}$/.test(payload.visitMonth||""))
  return NextResponse.json({error:"invalid-visit-month"},{status:400});
 const criteria=reviewCriteria[type];
 const allowed=new Set(criteria.map(item=>item.key));
 const ratings:Record<string,number>={};
 for(const [key,value] of Object.entries(payload.ratings||{})){
  if(allowed.has(key)&&Number.isInteger(value)&&Number(value)>=1&&Number(value)<=5)ratings[key]=Number(value);
 }
 if(Object.keys(ratings).length<3)return NextResponse.json({error:"insufficient-ratings"},{status:400});
 const overall=Object.values(ratings).reduce((a,b)=>a+b,0)/Object.keys(ratings).length;
 const photos=Array.isArray(payload.photos)?payload.photos:[];
 if(photos.length>20)return NextResponse.json({error:"too-many-photos"},{status:400});
 const paths:string[]=[];
 for(const photo of photos){
  const path=photo?.path;
  const pathParts=typeof path==="string"?path.split("/"):[];
  if(pathParts.length!==2||pathParts[0]!==submissionId||!uuidPattern.test(pathParts[1].replace(/\.webp$/i,""))||!pathParts[1].toLowerCase().endsWith(".webp"))
   return NextResponse.json({error:"invalid-photo-path"},{status:400});
  if(paths.includes(path))return NextResponse.json({error:"duplicate-photo"},{status:400});
  paths.push(path);
 }
 if(paths.length){
  const {data:objects,error:listError}=await admin.storage.from(REVIEW_PHOTO_BUCKET).list(submissionId,{limit:25});
  const found=new Set((objects||[]).map((item:any)=>submissionId+"/"+item.name));
  if(listError||paths.some(path=>!found.has(path)))return NextResponse.json({error:"photo-not-found"},{status:400});
 }
 const {data:allowedToPost,error:rateError}=await admin.rpc("consume_community_review_rate_limit",{p_fingerprint:ipFingerprint(request)});
 if(rateError)return NextResponse.json({error:"rate-limit-unavailable"},{status:503});
 if(allowedToPost!==true)return NextResponse.json({error:"rate-limit"},{status:429});
 const record={
  spot_type:type,spot_slug:slug,spot_name:String(payload.spotName||"").slice(0,120),
  area:String(payload.area||"").slice(0,120),display_name:payload.displayName.trim(),
  title:payload.title.trim(),body:payload.body.trim(),visit_month:payload.visitMonth,
  travel_style:String(payload.travelStyle||"").slice(0,40),stay_length:String(payload.stayLength||"").slice(0,40),
  budget_band:String(payload.budgetBand||"").slice(0,60),ratings,overall_score:Number(overall.toFixed(2)),
  recommended:payload.recommended===true,tip:typeof payload.tip==="string"?payload.tip.trim().slice(0,240):null,
  caution:typeof payload.caution==="string"?payload.caution.trim().slice(0,240):null,
  status:"pending",submission_id:submissionId
 };
 const {data:review,error:insertError}=await admin.from("community_reviews").insert(record).select("id").single();
 if(insertError)return NextResponse.json({error:"review-save-failed"},{status:500});
 if(photos.length){
  const photoRows=photos.map((photo:any,index:number)=>({review_id:review.id,storage_path:photo.path,tag:String(photo.tag||"").slice(0,32),caption:String(photo.caption||"").slice(0,80),sort_order:index}));
  const {error:photoError}=await admin.from("community_review_photos").insert(photoRows);
  if(photoError){
   await admin.from("community_reviews").delete().eq("id",review.id);
   await admin.storage.from(REVIEW_PHOTO_BUCKET).remove(paths);
   return NextResponse.json({error:"photo-save-failed"},{status:500});
  }
 }
 return NextResponse.json({ok:true,status:"pending"},{status:201});
}
