import type { Metadata } from "next";
import SiteFooter from "../components/SiteFooter";
import "./globals.css";
import SiteHeader from "../components/SiteHeader";

export const metadata: Metadata = {
  title: "THE LAST FRONTIER SHIKOKU | The Japan You Haven’t Discovered",
  description: "Discover the four prefectures of Shikoku, Japan. Local food, onsen, nature and journeys beyond the ordinary."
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