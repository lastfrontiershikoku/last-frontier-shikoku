import PlaceCard from '../../components/PlaceCard';
import { places } from '../../data/places';
export default function PlacesPage(){return <main className="listing-page"><div className="section-wrap"><div className="section-label">THE FIELD GUIDE — SHIKOKU</div><h1 className="page-title">Discover <em>Shikoku.</em></h1><p className="page-lead">四国の観光・グルメ・温泉・カフェ。旅の目的地になる場所を集めたフィールドガイド。</p><div className="place-grid">{places.map(p=><PlaceCard key={p.slug} place={p}/>)}</div></div></main>}
