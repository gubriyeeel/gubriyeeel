import { ImageResponse } from "next/og";

export const alt = "Gabriel Sufrir, frontend engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The card that shows when the site is shared on LinkedIn, Slack or chat apps.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background:
            "radial-gradient(circle at 85% 10%, rgba(41,121,214,0.35), transparent 45%), #0a0a0b",
          color: "#f5f5f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#8e8e96" }}>
          gubriyeeel.vercel.app
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3 }}>
            Gabriel Sufrir
          </div>
          <div style={{ fontSize: 40, color: "#c9c9cf" }}>
            Frontend engineer · React, Next.js, TypeScript
          </div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 26 }}>
          {["7+ years shipping", "~3M students reached", "92% faster pages"].map(
            (item) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  padding: "12px 24px",
                  borderRadius: 999,
                  background: "#1f1f23",
                  color: "#e4e4e7",
                }}
              >
                {item}
              </div>
            ),
          )}
        </div>
      </div>
    ),
    size,
  );
}
