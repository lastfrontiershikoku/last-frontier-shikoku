import {notFound} from "next/navigation";
import type {ReactNode} from "react";
import {isLocale} from "../../data/messages";
export function generateStaticParams(){return [{locale:"en"},{locale:"ko"}];}
export const dynamicParams=false;
export default function InternationalLayout({children,params}:{children:ReactNode;params:{locale:string}}){
 if(!isLocale(params.locale))notFound();
 return <div className={"locale-layout locale-"+params.locale} lang={params.locale}>{children}</div>;
}
