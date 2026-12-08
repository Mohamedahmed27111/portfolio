import { ImageResponse } from "next/og";

export const alt = "Mohamed Ahmed, Software Engineer";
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
          justifyContent: "space-between",
          padding: "54px 64px",
          backgroundColor: "#130e1f",
          color: "#f2eefb",
          fontFamily: "Arial, sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: 2,
          }}
        >
          <div
            style={{
              width: 58,
              height: 58,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 12,
              backgroundColor: "#7c3aed",
              color: "#ffffff",
              fontSize: 24,
            }}
          >
            MA
          </div>
          MOHAMED AHMED
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 40,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 650 }}>
            <div style={{ color: "#ffc21a", fontSize: 24, fontWeight: 700, letterSpacing: 3 }}>
              SOFTWARE ENGINEER
            </div>
            <div style={{ marginTop: 16, fontSize: 82, fontWeight: 800, lineHeight: 1 }}>
              Mohamed Ahmed
            </div>
            <div style={{ marginTop: 24, color: "#a99fc0", fontSize: 27, lineHeight: 1.35 }}>
              Building full-stack web apps with React, Next.js, Node.js, and PostgreSQL.
            </div>
          </div>
          <div
            style={{
              width: 310,
              height: 196,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "18px 22px",
              border: "7px solid #f2eefb",
              borderRadius: 18,
              backgroundColor: "#fbfbf8",
              color: "#1b1426",
              boxShadow: "0 0 0 3px #7c3aed",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                color: "#5b2ee0",
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: 3,
              }}
            >
              <span>EGYPT</span>
              <span>CAIRO</span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 18,
                fontSize: 58,
                fontWeight: 800,
                letterSpacing: 4,
              }}
            >
              <span>MA</span>
              <span>2025</span>
            </div>
            <div
              style={{
                alignSelf: "center",
                color: "#5b2ee0",
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: 2,
              }}
            >
              SOFTWARE ENGINEER
            </div>
          </div>
        </div>
        <div style={{ height: 4, width: "100%", backgroundColor: "#ffc21a" }} />
      </div>
    ),
    size
  );
}
