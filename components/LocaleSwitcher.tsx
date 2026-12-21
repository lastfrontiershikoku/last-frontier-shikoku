"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect} from "react";
function getLocalePath(pathname:string,target:"ja"|"en"|"ko"){
 const stripped=pathname.replace(/^\/(en|ko)(?=\/|$)/,"")||"/";
 return target==="ja"?(stripped.startsWith("/")?stripped:"/"+stripped):"/"+target+(stripped==="/"? "":stripped);
}
export default function LocaleSwitcher(){
 const pathname=usePathname()||"/";
 const current=pathname.split("/")[1];
 useEffect(()=>{document.documentElement.lang=current==="en"?"en":current==="ko"?"ko":"ja";},[current]);
 return <div className="locale-switcher" aria-label="Language">
  <Link href={getLocalePath(pathname,"ja")} aria-current={!["en","ko"].includes(current)?"page":undefined}>日本語</Link>
  <span aria-hidden="true">/</span>
  <Link href={getLocalePath(pathname,"en")} aria-current={current==="en"?"page":undefined}>EN</Link>
  <span aria-hidden="true">/</span>
  <Link href={getLocalePath(pathname,"ko")} aria-current={current==="ko"?"page":undefined}>한국어</Link>
 </div>;
}
