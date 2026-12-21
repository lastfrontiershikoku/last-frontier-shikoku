import type { Metadata } from "next";
import LegalPage, { getLegalMetadata } from "../../components/LegalPages";
export const metadata: Metadata = getLegalMetadata("contact", "ja");
export default function ContactPage() { return <LegalPage kind="contact" />; }
