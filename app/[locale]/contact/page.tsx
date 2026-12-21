import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalPage, { getLegalMetadata } from "../../../components/LegalPages";
import { isLocale } from "../../../data/messages";
import type { Locale } from "../../../data/messages";
export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  return isLocale(params.locale) ? getLegalMetadata("contact", params.locale as Locale) : {};
}
export default function InternationalContactPage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  return <LegalPage kind="contact" locale={params.locale as Locale} />;
}
