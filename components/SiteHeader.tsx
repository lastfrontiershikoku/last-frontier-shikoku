"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useState} from "react";
import LocaleSwitcher from "./LocaleSwitcher";
import {getMessages,isLocale} from "../data/messages";
export default function SiteHeader(){
 const [open,setOpen]=useState(false);
 const pathname=usePathname()||"/";
 const first=pathname.split("/")[1];
 const locale=isLocale(first)?first:null;
 const prefix=locale?"/"+locale:"";
 const labels=locale?getMessages(locale).nav:{regions:"REGIONS",food:"FOOD",onsen:"ONSEN",categories:"CATEGORIES",journal:"JOURNAL",plan:"PLAN YOUR TRIP"};
 return <header className="site-header">
  <Link href={prefix+"/"} className="brand" aria-label="The Last Frontier Shikoku home"><span className="brand-mark">LF</span><span className="brand-words">THE LAST FRONTIER<small>SHIKOKU, JAPAN</small></span></Link>
  <nav className={open?"nav nav-open":"nav"}>
   <Link href={prefix+"/regions"} onClick={()=>setOpen(false)}>{labels.regions}</Link>
   <Link href={prefix+"/food"} onClick={()=>setOpen(false)}>{labels.food}</Link>
   <Link href={prefix+"/onsen"} onClick={()=>setOpen(false)}>{labels.onsen}</Link>
   <Link href={prefix+"/categories"} onClick={()=>setOpen(false)}>{labels.categories}</Link>
   <Link href={prefix+"/themes"} onClick={()=>setOpen(false)}>{labels.journal}</Link>
   <Link href={prefix+"/plan"} onClick={()=>setOpen(false)}>{labels.plan}</Link>
  </nav>
  <div className="header-actions"><LocaleSwitcher/><button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?"CLOSE":"MENU"}</button></div>
 </header>;
}