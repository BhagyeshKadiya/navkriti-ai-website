import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { businessConfig } from "@/lib/business-config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const logoBuffer = readFileSync(
    join(process.cwd(), "public/images/navkriti-logo.png")
  );
  const logoSrc = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F8FAFC",
          color: "#0F172A",
          padding: "68px 72px",
          fontFamily: "sans-serif",
          borderTop: "8px solid #C2410C",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- Satori ImageResponse requires standard img */}
          <img
            src={logoSrc}
            alt={businessConfig.name}
            width={248}
            height={75}
            style={{ objectFit: "contain" }}
          />
          <span
            style={{
              fontSize: "18px",
              fontWeight: 600,
              color: "#1E1B4B",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            {businessConfig.tagline}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "19px",
              fontWeight: 600,
              color: "#C2410C",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            AI Solutions · Custom Software · Business Consulting
          </div>
          <div
            style={{
              fontSize: "52px",
              fontWeight: 700,
              lineHeight: 1.14,
              color: "#111827",
              maxWidth: "980px",
            }}
          >
            AI Solutions &amp; Custom Software Built Around Your Business
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "20px",
            color: "#475569",
            borderTop: "1px solid #E2E8F0",
            paddingTop: "24px",
          }}
        >
          <span>{businessConfig.address.formattedAddress}</span>
          <span style={{ fontWeight: 600, color: "#1E1B4B" }}>
            {businessConfig.contact.phoneDisplay}
          </span>
        </div>
      </div>
    ),
    size
  );
}
