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
          color: "white",
          fontFamily: "system-ui",
          backgroundColor: "#06070a",
          backgroundImage: "linear-gradient(135deg, #06070a 0%, #1a1340 55%, #4a2db3 100%)",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#c0b1ff",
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
            backgroundImage: "linear-gradient(90deg, #ffffff, #c0b1ff)",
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
            color: "rgba(255,255,255,0.78)",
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
              color: "rgba(255,255,255,0.72)",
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
          <div style={{ display: "flex", fontSize: 22, color: "rgba(255,255,255,0.55)" }}>
            {profile.email}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
