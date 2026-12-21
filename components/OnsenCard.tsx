import Link from "next/link";
import type {Onsen} from "../data/onsen";
import { OnsenIllustration } from "./EditorialIllustrations";
export default function OnsenCard({onsen}:{onsen:Onsen}){
 return <Link href={"/onsen/"+onsen.slug} className="onsen-card">
  <div className={onsen.image?"onsen-card-image":"onsen-card-image onsen-card-image-illustrated"} style={onsen.image?{backgroundImage:"url('"+onsen.image+"')"}:undefined}>
   {!onsen.image&&<OnsenIllustration subject={[onsen.onsenType,onsen.area,onsen.name].join(" ")} />}
   <span className="onsen-card-area">{onsen.prefecture} / {onsen.area}</span>
   {onsen.image?<span className="onsen-photo-credit">{onsen.imageCredit}</span>:<span className="onsen-card-illustration-label">ONSEN LANDSCAPE ILLUSTRATION</span>}
   <span className="onsen-card-type">{onsen.onsenType}</span>
  </div>
  <div className="onsen-card-copy">
   <span className="eyebrow">{onsen.englishName}</span>
   <h2>{onsen.name}</h2>
   <p className="onsen-card-subtitle">{onsen.subtitle}</p>
   <p>{onsen.description}</p>
   <div className="onsen-card-quality"><span>SPRING TYPE</span><strong>{onsen.springQuality}</strong></div>
   <div className="onsen-card-tags">{onsen.tags.slice(0,4).map(tag=><span key={tag}>{tag}</span>)}</div>
   <div className="onsen-card-foot"><span className="onsen-card-kind">{onsen.entryKind||(["konpira-onsenkyo","shionoe-onsenkyo","ashizuri-onsenkyo","dogo-onsen","nibukawa-onsen"].includes(onsen.slug)?"温泉郷":"温泉施設")}</span><span className="read-more">DISCOVER <b>↗</b></span></div>
  </div>
 </Link>;
}