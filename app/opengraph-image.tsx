/* eslint-disable @next/next/no-img-element */
import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";

export const alt = "WAM Builders & Realtors — DHA Phase 2 Islamabad";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logoPath = path.join(
    process.cwd(),
    "public",
    "brand",
    "wam-logo-full.png"
  );
  const logoBuffer = fs.readFileSync(logoPath);
  const logoSrc = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#0A0A0A",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          border: "2px solid #262626",
        }}
      >
        <img
          src={logoSrc}
          alt="WAM Builders & Realtors"
          width={340}
          height={418}
          style={{ objectFit: "contain" }}
        />
      </div>
    ),
    { ...size }
  );
}
