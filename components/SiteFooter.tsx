"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
export default function SiteFooter(){
 const pathname=usePathname()||"/";
 const first=pathname.split("/")[1];
 const locale=first==="en"||first==="ko"?first:"ja";
 const photoPath=locale==="ja"?"/photo-credits":"/"+locale+"/photo-credits";
 return <footer className="footer">
  <div className="footer-brand">THE LAST FRONTIER <span>SHIKOKU</span></div>
  <p>THE JAPAN YOU HAVEN’T DISCOVERED.</p>
  <div className="footer-directory-links"><Link href={locale==="ja"?"/regions":"/"+locale+"/regions"}>REGIONS ↗</Link><Link href={locale==="ja"?"/categories":"/"+locale+"/categories"}>CATEGORIES ↗</Link></div>
  <div className="footer-bottom">
   <span>© 2026 THE LAST FRONTIER SHIKOKU</span>
   <span>AN INDEPENDENT TRAVEL & CULTURE JOURNAL</span>
   <Link href={photoPath}>PHOTO CREDITS & USAGE NOTES ↗</Link>
  </div>
 </footer>;
}