import type { Metadata } from "next";
import LegalPage, { getLegalMetadata } from "../../components/LegalPages";
export const metadata: Metadata = getLegalMetadata("about", "ja");
export default function AboutPage() { return <LegalPage kind="about" />; }
