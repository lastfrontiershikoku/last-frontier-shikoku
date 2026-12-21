import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "THE LAST FRONTIER SHIKOKU — Discover the four prefectures of Shikoku, Japan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{
        width: "100%", height: "100%", display: "flex", flexDirection: "column",
        justifyContent: "space-between", padding: "66px 78px", color: "#f7f5ed",
        background: "linear-gradient(125deg, #102a30 0%, #274a46 58%, #7c8064 100%)",
        fontFamily: "Arial, sans-serif"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 58, height: 58, border: "1px solid #d7dfcd", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 25, letterSpacing: 2 }}>LF</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 17, letterSpacing: 3, lineHeight: 1.5 }}>
            <span>THE LAST FRONTIER</span>
            <span style={{ fontSize: 11, letterSpacing: 5, color: "#c5d2c3" }}>SHIKOKU, JAPAN</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ color: "#d9c99f", fontSize: 16, letterSpacing: 5 }}>A JOURNEY THROUGH JAPAN'S UNDISCOVERED HEART</div>
          <div style={{ fontSize: 70, lineHeight: 1.05, letterSpacing: -2, fontWeight: 500 }}>Discover<br />the other side<br />of Japan.</div>
          <div style={{ fontSize: 24, color: "#e1e7dc", letterSpacing: 2 }}>FOOD · ONSEN · NATURE · CULTURE</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid rgba(255,255,255,.35)", paddingTop: 18, fontSize: 13, letterSpacing: 3, color: "#d4dfd2" }}>
          <span>TOKUSHIMA · KAGAWA · EHIME · KOCHI</span>
          <span>34° N — 133° E</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
