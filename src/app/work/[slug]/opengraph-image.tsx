import { ImageResponse } from "next/og";
import { getProject, projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { makeWaves } from "@/lib/waves";

export const alt = "Case study";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug) ?? projects[0];
  const { paths, signalIndex } = makeWaves({
    seed: p.seed,
    width: 1200,
    height: 630,
    lines: 18,
    amplitude: 0.09,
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
            strokeOpacity={i === signalIndex ? 1 : 0.14}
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
          <span>CASE STUDY · {p.context.toUpperCase()}</span>
          <span>{profile.name.toUpperCase()}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {p.metric ? (
            <div style={{ fontSize: 64, color: "#ff5a1f", fontWeight: 700, letterSpacing: -2 }}>
              {p.metric.value}
            </div>
          ) : null}
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -5, lineHeight: 0.95, maxWidth: 1000 }}>
            {p.title}
          </div>
          <div style={{ marginTop: 24, fontSize: 30, color: "#cfc9bf" }}>{p.kicker}</div>
        </div>
      </div>
    </div>,
    size,
  );
}
