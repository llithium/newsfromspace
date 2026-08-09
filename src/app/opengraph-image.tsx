import { ImageResponse } from "next/og";

export const alt =
  "News From Space, a front page for spaceflight, science, and launch coverage";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 80px",
        background: "#131209",
        color: "#FFFFFF",
        fontFamily: "Georgia",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          color: "#9B9B9B",
          fontSize: 20,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
        }}
      >
        <span>Live reporting</span>
        <span>Low orbit and beyond</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            fontSize: 104,
            fontWeight: 600,
            letterSpacing: "-0.04em",
          }}
        >
          News <span style={{ color: "#5FD6E4", margin: "0 24px" }}>from</span>
          Space
        </div>
        <div
          style={{
            width: "100%",
            height: 2,
            background: "#5FD6E4",
          }}
        />
        <p style={{ margin: 0, color: "#9B9B9B", fontSize: 32 }}>
          Spaceflight, science, and the industry of leaving Earth.
        </p>
      </div>
    </div>,
    size,
  );
}
