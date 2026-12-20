import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";

export const runtime = "nodejs";
export const alt = "Sreephaneesha Kanugovi — AI & Full-Stack Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const avatarPath = path.join(process.cwd(), "public", "images", "anime-avatar.jpg");
  const avatarBase64 = fs.readFileSync(avatarPath).toString("base64");
  const avatarSrc = `data:image/jpeg;base64,${avatarBase64}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#faf9f6",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "64px 72px",
          border: "1px solid #e5e2db",
          position: "relative",
        }}
      >
        {/* Top oxblood accent rule */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 8,
            background: "#7e1f2f",
          }}
        />

        {/* Left copy */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            maxWidth: 680,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                background: "#1e6b52",
              }}
            />
            <span
              style={{
                fontSize: 20,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#5f5c55",
              }}
            >
              Bengaluru, India · @phaneesh29
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div
              style={{
                fontSize: 68,
                fontWeight: 600,
                lineHeight: 1.03,
                letterSpacing: "-0.03em",
                color: "#171614",
              }}
            >
              Sreephaneesha
            </div>
            <div
              style={{
                fontSize: 68,
                fontWeight: 600,
                lineHeight: 1.03,
                letterSpacing: "-0.03em",
                color: "#171614",
              }}
            >
              Kanugovi
            </div>
            <div
              style={{
                fontSize: 34,
                color: "#7e1f2f",
                marginTop: 8,
              }}
            >
              AI &amp; full-stack systems.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 24,
              fontSize: 20,
              color: "#5f5c55",
            }}
          >
            <span>sreephaneesh.vercel.app</span>
            <span style={{ color: "#c9c5bc" }}>|</span>
            <span>phaneesh29.vercel.app</span>
          </div>
        </div>

        {/* Right framed avatar */}
        <div
          style={{
            display: "flex",
            width: 340,
            height: 340,
            border: "1px solid #c9c5bc",
            overflow: "hidden",
            background: "#ffffff",
          }}
        >
          <img
            src={avatarSrc}
            alt="Sreephaneesha Kanugovi"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      </div>
    ),
    { ...size }
  );
}
