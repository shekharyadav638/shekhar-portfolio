import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { makeWaves } from "@/lib/waves";

export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const { paths, signalIndex } = makeWaves({
    seed: 11,
    width: 1200,
    height: 630,
    lines: 22,
    amplitude: 0.08,
  });
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: "#0b0b0a",
        color: "#ece8e1",
      }}
    >
      <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", inset: 0 }}>
        {paths.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke={i === signalIndex ? "#ff5a1f" : "#ece8e1"}
            strokeOpacity={i === signalIndex ? 1 : 0.16}
            strokeWidth={i === signalIndex ? 3 : 1.5}
          />
        ))}
      </svg>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: 3,
            color: "#9a948a",
          }}
        >
          <span>{profile.title.toUpperCase()}</span>
          <span>{profile.location.toUpperCase()}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 150, fontWeight: 700, letterSpacing: -8, lineHeight: 0.9 }}>
            {profile.firstName}
          </div>
          <div style={{ fontSize: 150, fontWeight: 700, letterSpacing: -8, lineHeight: 0.9 }}>
            {profile.lastName}
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#cfc9bf", maxWidth: 900 }}>
            Multi-tenant SaaS · Real-time voice & LLM · Cost-efficient AWS
          </div>
        </div>
      </div>
    </div>,
    size,
  );
}
