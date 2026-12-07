import { ImageResponse } from "next/og";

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
          justifyContent: "space-between",
          backgroundColor: "#0F172A",
          color: "#FFFFFF",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: "28px",
            fontWeight: 700,
          }}
        >
          <span
            style={{
              backgroundColor: "#1E1B4B",
              padding: "10px 16px",
              borderRadius: "6px",
              border: "1px solid #334155",
            }}
          >
            NA
          </span>
          <span>Navkriti.AI</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "20px",
              color: "#F97316",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Enterprise AI Consulting &amp; Custom Software Engineering
          </div>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 700,
              lineHeight: 1.12,
              maxWidth: "960px",
            }}
          >
            Production-grade AI systems engineered for real enterprise leverage.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "20px",
            color: "#94A3B8",
            borderTop: "1px solid #1E293B",
            paddingTop: "24px",
          }}
        >
          <span>Agentic AI · Private RAG · Visualizers · Next.js Engineering</span>
          <span>navkriti.ai</span>
        </div>
      </div>
    ),
    size
  );
}
