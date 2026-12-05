import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          backgroundColor: "#0B1530",
          color: "#ffffff",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 44 }}>
          <svg width="180" height="180" viewBox="0 0 512 512" aria-hidden="true">
            <defs>
              <linearGradient id="ray" x1="8%" y1="18%" x2="92%" y2="90%">
                <stop offset="0%" stopColor="#66DDFE" />
                <stop offset="45%" stopColor="#418AF7" />
                <stop offset="100%" stopColor="#9384FD" />
              </linearGradient>
              <linearGradient id="mid" x1="10%" y1="0%" x2="90%" y2="100%">
                <stop stopColor="#172D5D" />
                <stop offset="100%" stopColor="#0B1530" />
              </linearGradient>
            </defs>
            <rect x="0" y="0" width="512" height="512" rx="116" fill="url(#mid)" />
            <circle cx="256" cy="256" r="181" fill="#3B82F6" opacity=".045" />
            <circle cx="256" cy="256" r="160" stroke="#FFFFFF" opacity=".06" strokeWidth="2" fill="none" />
            <circle cx="256" cy="256" r="123" stroke="url(#ray)" strokeWidth="49" fill="none" />
            <path fill="#FFFFFF" d="M256 187 C268 228 284 244 325 256 C284 268 268 284 256 325 C244 284 228 268 187 256 C228 244 244 228 256 187 Z" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <span style={{ fontSize: 104, fontWeight: 800, lineHeight: 1, letterSpacing: "0.01em" }}>
              {siteConfig.name}
            </span>
            <span style={{ fontSize: 36, color: "#DCE4F0" }}>
              {siteConfig.studioDescriptor}
            </span>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 56,
            paddingTop: 26,
            borderTop: "1px solid #7690B5",
            color: "#DCE4F0",
            fontSize: 26,
          }}
        >
          <span>{siteConfig.founder}, founder</span>
          <span style={{ fontSize: 22 }}>Samnuan · GolfMigo</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
