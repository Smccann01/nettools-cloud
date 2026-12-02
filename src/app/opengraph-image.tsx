import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/site";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#08111f",
          color: "#f4f4f5",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "space-between",
          padding: 72,
          width: "100%",
        }}
      >
        <div
          style={{
            border: "1px solid rgba(255,255,255,0.14)",
            color: "#60a5fa",
            display: "flex",
            fontSize: 28,
            fontWeight: 700,
            padding: "14px 18px",
            width: 260,
          }}
        >
          {siteConfig.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <h1 style={{ fontSize: 74, lineHeight: 1.04, margin: 0, maxWidth: 960 }}>
            Free Windows tools. Zero price tag.
          </h1>
          <p style={{ color: "#a1a1aa", fontSize: 30, lineHeight: 1.4, marginTop: 30 }}>
            Five free Windows apps. No account. No checkout.
          </p>
        </div>
      </div>
    ),
    size,
  );
}
