import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {isLocale} from "../../../data/messages";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
 const {locale}=await params;
 if(!isLocale(locale))return {};
 return {title:locale==="en"?"Photo Credits & Usage Notes | THE LAST FRONTIER SHIKOKU":"사진 출처·이용 안내 | THE LAST FRONTIER SHIKOKU"};
}
export default async function InternationalPhotoCredits({params}:{params:Promise<{locale:string}>}){
 const {locale}=await params;
 if(!isLocale(locale))notFound();
 const en=locale==="en";
 return <main className="listing-page"><div className="section-wrap"><span className="section-label">EDITORIAL POLICY</span><h1 className="page-title">{en?"Photo credits & usage notes":"사진 출처 및 이용 안내"}</h1><p className="page-lead">{en?"Images are published only when the source and usage conditions are confirmed. When permission or licensing is unclear, the image is intentionally omitted. Official source links and credits are shown where applicable.":"이미지는 출처와 이용 조건을 확인한 경우에만 게재합니다. 사용 허가나 라이선스가 확인되지 않은 사진은 의도적으로 게시하지 않습니다. 가능한 경우 공식 출처 링크와 크레딧을 함께 표시합니다."}</p><p className="page-lead">{en?"Original vector illustrations throughout the site were created for this guide. They are editorial artwork, not photographs of specific restaurants, baths or facilities.":"사이트에 사용된 오리지널 벡터 일러스트는 이 가이드를 위해 제작한 편집용 그림입니다. 특정 레스토랑이나 온천 시설의 실제 사진이 아닙니다."}</p><div className="source-panel"><p>{en?"Restaurant and hot spring information is based on official operator, municipal and tourism-association sources. Opening hours, prices and transport conditions may change; check directly with the relevant operator before visiting.":"레스토랑과 온천 정보는 운영자와 지방자치단체, 관광협회의 공식 자료를 바탕으로 정리합니다. 영업시간과 요금, 교통 조건은 변경될 수 있으므로 방문 전 해당 시설에 직접 확인해 주세요."}</p></div></div></main>;
}
