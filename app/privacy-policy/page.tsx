import type { Metadata } from "next";
import LegalPage, { getLegalMetadata } from "../../components/LegalPages";
export const metadata: Metadata = getLegalMetadata("privacy-policy", "ja");
export default function PrivacyPolicyPage() { return <LegalPage kind="privacy-policy" />; }
