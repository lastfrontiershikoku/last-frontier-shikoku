import type { Metadata } from "next";
import SiteFooter from "../components/SiteFooter";
import "./globals.css";
import SiteHeader from "../components/SiteHeader";
import { SITE_NAME, SITE_URL } from "../lib/site";

const siteDescription = "Discover the four prefectures of Shikoku, Japan. Explore local food, restaurants, cafes, onsen, nature, culture and 95 municipalities across Tokushima, Kagawa, Ehime and Kochi.";
const googleVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "THE LAST FRONTIER SHIKOKU | The Japan You Haven’t Discovered",
  description: siteDescription,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  keywords: [
    "四国旅行", "四国観光", "徳島", "香川", "愛媛", "高知",
    "四国グルメ", "四国温泉", "四国自然", "四国文化",
    "Shikoku travel", "Shikoku tourism", "Shikoku food", "Shikoku onsen",
    "Tokushima", "Kagawa", "Ehime", "Kochi"
  ],
  verification: googleVerification ? { google: googleVerification } : undefined,
  referrer: "origin-when-cross-origin",
  formatDetection: { telephone: false, address: false, email: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "THE LAST FRONTIER SHIKOKU | The Japan You Haven’t Discovered",
    description: siteDescription,
    locale: "ja_JP",
    alternateLocale: ["en_US", "ko_KR"]
  },
  twitter: {
    card: "summary_large_image",
    title: "THE LAST FRONTIER SHIKOKU",
    description: siteDescription
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
