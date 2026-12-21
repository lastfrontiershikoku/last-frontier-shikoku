import {notFound} from "next/navigation";
import type {ReactNode} from "react";
import {isLocale} from "../../data/messages";
export function generateStaticParams(){return [{locale:"en"},{locale:"ko"}];}
export const dynamicParams=false;
export default async function InternationalLayout({children,params}:{children:ReactNode;params:Promise<{locale:string}>}){
 const {locale}=await params;
 if(!isLocale(locale))notFound();
 return <div className={"locale-layout locale-"+locale} lang={locale}>{children}</div>;
}
