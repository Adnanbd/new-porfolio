import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.role}`;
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
          padding: 80,
          color: "#F5E8D8",
          fontFamily: "system-ui",
          backgroundColor: "#1C1C1C",
          backgroundImage:
            "linear-gradient(135deg, #1C1C1C 0%, #2a2218 50%, #5a3d0a 100%)",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#DAA520",
            fontWeight: 600,
          }}
        >
          Portfolio · {profile.domain}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 36,
            fontSize: 116,
            lineHeight: 1.02,
            fontWeight: 700,
            backgroundImage: "linear-gradient(90deg, #DAA520, #FF6F61, #FFB07A)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          {profile.name}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 38,
            color: "rgba(245,232,216,0.82)",
            maxWidth: 900,
            lineHeight: 1.25,
          }}
        >
          {profile.role} · Backend Integration · Bangladesh
        </div>

        <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 28 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 22,
              color: "rgba(245,232,216,0.78)",
            }}
          >
            <span
              style={{
                width: 14,
                height: 14,
                borderRadius: 999,
                backgroundColor: "#34d399",
              }}
            />
            Open to work
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "rgba(245,232,216,0.6)" }}>
            {profile.email}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
