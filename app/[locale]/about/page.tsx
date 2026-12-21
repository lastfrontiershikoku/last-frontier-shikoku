import type {Metadata} from "next";
import {notFound} from "next/navigation";
import LegalPage,{getLegalMetadata} from "../../../components/LegalPages";
import {isLocale} from "../../../data/messages";
import type {Locale} from "../../../data/messages";
type Props={params:Promise<{locale:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{const {locale}=await params;return isLocale(locale)?getLegalMetadata("about",locale as Locale):{};}
export default async function InternationalAboutPage({params}:Props){const {locale}=await params;if(!isLocale(locale))notFound();return <LegalPage kind="about" locale={locale as Locale}/>;}
