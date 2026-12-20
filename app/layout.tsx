import type { Metadata } from "next";
import Link from "next/link";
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
        <footer className="footer">
          <div className="footer-brand">THE LAST FRONTIER <span>SHIKOKU</span></div>
          <p>THE JAPAN YOU HAVEN’T DISCOVERED.</p>
          <div className="footer-bottom">
            <span>© 2026 THE LAST FRONTIER SHIKOKU</span>
            <span>AN INDEPENDENT TRAVEL & CULTURE JOURNAL</span>
            <Link href="/photo-credits">PHOTO CREDITS & USAGE NOTES ↗</Link>
          </div>
        </footer>
      </body>
    </html>
  );
}