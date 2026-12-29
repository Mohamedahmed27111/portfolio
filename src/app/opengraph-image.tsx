import { ImageResponse } from "next/og";

export const alt = "Mohamed Ahmed, full-stack software engineer";
export const size = {
  width: 1200,
  height: 630,
};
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
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#2337db",
          color: "#ffffff",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ fontSize: 104, fontWeight: 800, letterSpacing: -3 }}>Mohamed Ahmed</div>
        <div style={{ marginTop: 14, fontSize: 36 }}>Full-stack software engineer in Cairo</div>
        <div
          style={{
            marginTop: 48,
            padding: "14px 40px",
            borderRadius: 999,
            backgroundColor: "#ffc229",
            color: "#0b1238",
            fontSize: 30,
            fontWeight: 700,
          }}
        >
          React, Next.js, Node.js and PostgreSQL
        </div>
      </div>
    ),
    size,
  );
}
