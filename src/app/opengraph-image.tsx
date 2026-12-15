import { ImageResponse } from "next/og";

export const alt = "DigitalBoost Studio — We build what's next.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0E1116",
          backgroundImage: "radial-gradient(circle at 85% 15%, rgba(212,255,58,0.28), transparent 45%)",
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="88" height="60" viewBox="40 90 320 220">
            <path d="M120 140 L64 200 L120 260" fill="none" stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M280 140 L336 200 L280 260" fill="none" stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M200 290 L200 118" fill="none" stroke="#D4FF3A" strokeWidth="30" strokeLinecap="round" />
            <path d="M148 168 L200 112 L252 168" fill="none" stroke="#D4FF3A" strokeWidth="30" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div style={{ display: "flex", fontSize: 40, fontWeight: 700, letterSpacing: -1.5 }}>
            Digital<span style={{ color: "#D4FF3A" }}>Boost</span>
            <span style={{ marginLeft: 14, fontSize: 18, letterSpacing: 8, color: "#9AA3B2", alignSelf: "center" }}>STUDIO</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 46, color: "#9AA3B2", letterSpacing: -1.5 }}>We don&apos;t just build websites.</div>
          <div style={{ display: "flex", fontSize: 96, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
            We build digital <span style={{ color: "#D4FF3A", marginLeft: 22 }}>experiences.</span>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#9AA3B2" }}>
          <span>Websites · Landing pages · UI/UX · Redesign</span>
          <span style={{ color: "#fff" }}>We build what&apos;s next.</span>
        </div>
      </div>
    ),
    size,
  );
}
