import {createHash,randomUUID} from "node:crypto";
import {NextResponse} from "next/server";
import {getSupabaseAdmin,REVIEW_PHOTO_BUCKET} from "../../../../lib/supabaseAdmin";

export const runtime="nodejs";
export const dynamic="force-dynamic";
const uuidPattern=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function ipFingerprint(request:Request){
 const forwarded=request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()||request.headers.get("x-real-ip")||"unknown";
 const salt=process.env.REVIEW_RATE_LIMIT_SALT||process.env.SUPABASE_SERVICE_ROLE_KEY||"review-rate-limit";
 return createHash("sha256").update(salt+":"+forwarded).digest("hex");
}
function sameOrigin(request:Request){
 const origin=request.headers.get("origin");
 if(!origin)return false;
 try{return new URL(origin).host===new URL(request.url).host;}catch{return false;}
}
export async function POST(request:Request){
 if(!sameOrigin(request))return NextResponse.json({error:"origin-denied"},{status:403});
 const admin=getSupabaseAdmin();
 if(!admin)return NextResponse.json({error:"not-configured"},{status:503});
 const length=Number(request.headers.get("content-length")||0);
 if(length>3*1024*1024)return NextResponse.json({error:"file-too-large"},{status:413});
 let form:FormData;
 try{form=await request.formData();}catch{return NextResponse.json({error:"invalid-form"},{status:400});}
 const submissionId=String(form.get("submissionId")||"");
 const file=form.get("file");
 if(!uuidPattern.test(submissionId)||!(file instanceof File))return NextResponse.json({error:"invalid-upload"},{status:400});
 if(file.type!=="image/webp"||file.size<100||file.size>2*1024*1024)return NextResponse.json({error:"invalid-image"},{status:400});
 const bytes=Buffer.from(await file.arrayBuffer());
 const isWebp=bytes.length>12&&bytes.toString("ascii",0,4)==="RIFF"&&bytes.toString("ascii",8,12)==="WEBP";
 if(!isWebp)return NextResponse.json({error:"invalid-image-content"},{status:400});
 const {data:allowedToUpload,error:rateError}=await admin.rpc("consume_community_photo_upload_rate_limit",{p_fingerprint:ipFingerprint(request)});
 if(rateError)return NextResponse.json({error:"upload-rate-limit-unavailable"},{status:503});
 if(allowedToUpload!==true)return NextResponse.json({error:"rate-limit"},{status:429});
 const {data:existing,error:listError}=await admin.storage.from(REVIEW_PHOTO_BUCKET).list(submissionId,{limit:21});
 if(listError)return NextResponse.json({error:"photo-list-failed"},{status:503});
 if((existing||[]).length>=20)return NextResponse.json({error:"too-many-photos"},{status:429});
 const path=submissionId+"/"+randomUUID()+".webp";
 const {error}=await admin.storage.from(REVIEW_PHOTO_BUCKET).upload(path,bytes,{contentType:"image/webp",cacheControl:"31536000",upsert:false});
 if(error)return NextResponse.json({error:"image-upload-failed"},{status:500});
 return NextResponse.json({path},{status:201});
}
