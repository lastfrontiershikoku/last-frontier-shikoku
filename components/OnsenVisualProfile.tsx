import type { Onsen } from "../data/onsen";
import type { Locale } from "../data/messages";
const copy={
 ja:{label:"ONSEN FIELD PROFILE",title:"湯の個性をビジュアルで整理",spring:"泉質",style:"入浴スタイル",day:"日帰り入浴",setting:"ロケーション",note:"泉質や利用条件は施設公式案内の表記を掲載。共通の評価点や効能を独自に付与していません。"},
 en:{label:"ONSEN FIELD PROFILE",title:"A visual profile of the hot spring",spring:"SPRING QUALITY",style:"BATHING STYLE",day:"DAY BATHING",setting:"SETTING",note:"Spring descriptions and access conditions follow official facility information. No therapeutic claims or invented ratings are applied."},
 ko:{label:"온천 프로필",title:"온천의 특징을 시각적으로 정리",spring:"온천 성분",style:"목욕 방식",day:"당일 입욕",setting:"위치·환경",note:"온천 성분과 이용 조건은 시설 공식 안내를 따릅니다. 임의의 효능이나 평점을 부여하지 않습니다."}
} as const;
export default function OnsenVisualProfile({onsen,locale="ja"}:{onsen:Onsen;locale?:Locale|"ja"}){
 const c=copy[locale];
 const day=onsen.dayUseAvailable??/日帰り入浴可|日帰り入浴施設/.test(onsen.dayUse);
 const values=[{label:c.spring,value:onsen.springQuality,icon:"◉"},{label:c.style,value:onsen.bathingStyle,icon:"≋"},{label:c.day,value:day?(locale==="en"?"Available (check daily hours)":locale==="ko"?"가능 (당일 운영시간 확인)":"利用可（当日の受付確認）"):(locale==="en"?"Not listed / varies":locale==="ko"?"안내 확인 필요":"施設へ要確認"),icon:"◷"},{label:c.setting,value:onsen.onsenType+" · "+onsen.area,icon:"⌖"}];
 return <section className="onsen-visual-profile">
  <div className="onsen-visual-heading"><span className="section-label">{c.label}</span><h3>{c.title}</h3></div>
  <div className="onsen-profile-grid">{values.map((item,index)=><article className={"onsen-profile-cell onsen-profile-cell-"+index} key={item.label}><span className="onsen-profile-icon" aria-hidden="true">{item.icon}</span><span>{item.label}</span><strong>{item.value}</strong></article>)}</div>
  <div className="onsen-highlight-track">{onsen.highlights.slice(0,3).map((item,index)=><div key={item}><b>0{index+1}</b><span>{item}</span></div>)}</div>
  <p className="onsen-visual-note">{c.note}</p>
 </section>;
}
