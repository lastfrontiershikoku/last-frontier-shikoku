import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalPage, { getLegalMetadata } from "../../../components/LegalPages";
import { isLocale } from "../../../data/messages";
import type { Locale } from "../../../data/messages";
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const {locale}=await params;
  return isLocale(locale) ? getLegalMetadata("privacy-policy", locale as Locale) : {};
}
export default async function InternationalPrivacyPolicyPage({ params }: { params: Promise<{ locale: string }> }) {
  const {locale}=await params;
  if (!isLocale(locale)) notFound();
  return <LegalPage kind="privacy-policy" locale={locale as Locale} />;
}
