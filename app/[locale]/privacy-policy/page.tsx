import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalPage, { getLegalMetadata } from "../../../components/LegalPages";
import { isLocale } from "../../../data/messages";
import type { Locale } from "../../../data/messages";
export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  return isLocale(params.locale) ? getLegalMetadata("privacy-policy", params.locale as Locale) : {};
}
export default function InternationalPrivacyPolicyPage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  return <LegalPage kind="privacy-policy" locale={params.locale as Locale} />;
}
