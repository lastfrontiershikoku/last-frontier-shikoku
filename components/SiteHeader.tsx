"use client";
import Link from "next/link";
import { useState } from "react";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <Link href="/" className="brand" aria-label="The Last Frontier Shikoku home"><span className="brand-mark">LF</span><span className="brand-words">THE LAST FRONTIER<small>SHIKOKU, JAPAN</small></span></Link>
    <nav className={open ? "nav nav-open" : "nav"}>
      <Link href="/#explore" onClick={() => setOpen(false)}>EXPLORE</Link>
      <Link href="/food" onClick={() => setOpen(false)}>FOOD</Link>
      <Link href="/#onsen" onClick={() => setOpen(false)}>ONSEN</Link>
      <Link href="/#journal" onClick={() => setOpen(false)}>JOURNAL</Link>
      <Link href="/#plan" onClick={() => setOpen(false)}>PLAN YOUR TRIP</Link>
    </nav>
    <div className="header-actions"><Link href="/?lang=en" className="lang">EN / JP</Link><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? "CLOSE" : "MENU"}</button></div>
  </header>;
}