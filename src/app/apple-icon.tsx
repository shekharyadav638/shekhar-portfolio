import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#0b0b0a",
      }}
    >
      <svg width="140" height="140" viewBox="0 0 64 64">
        <path
          d="M8 32h9l4-11 6 22 6-26 6 30 6-22 4 7h7"
          fill="none"
          stroke="#ff5a1f"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>,
    size,
  );
}
