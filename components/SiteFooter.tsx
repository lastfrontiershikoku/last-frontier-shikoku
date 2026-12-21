"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
export default function SiteFooter(){
 const pathname=usePathname()||"/";
 const first=pathname.split("/")[1];
 const locale=first==="en"||first==="ko"?first:"ja";
 const path=(value:string)=>locale==="ja"?value:"/"+locale+value;
 const labels=locale==="ja"?{about:"ABOUT",contact:"CONTACT",privacy:"PRIVACY POLICY"}:locale==="ko"?{about:"사이트 소개",contact:"문의",privacy:"개인정보 처리방침"}:{about:"ABOUT",contact:"CONTACT",privacy:"PRIVACY POLICY"};
 return <footer className="footer">
  <div className="footer-brand">THE LAST FRONTIER <span>SHIKOKU</span></div>
  <p>THE JAPAN YOU HAVEN’T DISCOVERED.</p>
  <div className="footer-directory-links">
   <Link href={path("/regions")}>REGIONS ↗</Link>
   <Link href={path("/categories")}>CATEGORIES ↗</Link>
   <Link href={path("/shikoku-88")}>PILGRIMAGE 88 ↗</Link>
   <Link href={path("/setouchi-triennale")}>SETOUCHI TRIENNALE ↗</Link>
   <Link href={path("/islands")}>ISLANDS ↗</Link>
   <Link href={path("/about")}>{labels.about} ↗</Link>
   <Link href={path("/contact")}>{labels.contact} ↗</Link>
   <Link href={path("/privacy-policy")}>{labels.privacy} ↗</Link>
  </div>
  <div className="footer-bottom">
   <span>© 2026 THE LAST FRONTIER SHIKOKU</span>
   <span>AN INDEPENDENT TRAVEL & CULTURE JOURNAL</span>
   <Link href={path("/photo-credits")}>PHOTO CREDITS & USAGE NOTES ↗</Link>
  </div>
 </footer>;
}
