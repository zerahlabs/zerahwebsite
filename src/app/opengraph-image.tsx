import { ImageResponse } from "next/og";

export const alt = "Zerah Labs — We engineer AI-native businesses. Let AI work for you.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const gridLines = [];
  for (let x = 0; x <= 1200; x += 75) {
    gridLines.push(
      <div
        key={`v-${x}`}
        style={{
          position: "absolute",
          left: x,
          top: 0,
          width: 1,
          height: 630,
          background: "#2a2e2c",
          opacity: 0.55,
        }}
      />
    );
  }
  for (let y = 0; y <= 630; y += 75) {
    gridLines.push(
      <div
        key={`h-${y}`}
        style={{
          position: "absolute",
          left: 0,
          top: y,
          width: 1200,
          height: 1,
          background: "#2a2e2c",
          opacity: 0.55,
        }}
      />
    );
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#101211",
          color: "#e9e8e3",
          padding: 64,
          position: "relative",
        }}
      >
        {/* subtle technical grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            overflow: "hidden",
            opacity: 0.7,
          }}
        >
          {gridLines}
        </div>

        {/* brand row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            zIndex: 1,
          }}
        >
          <div
            style={{
              width: 52,
              height: 52,
              backgroundColor: "#16181a",
              border: "1px solid rgba(233,232,227,0.25)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="30" height="30" viewBox="0 0 32 32">
              <path
                d="M8 8h16M24 8 9 24m0 0h15"
                fill="none"
                stroke="#c6f24e"
                strokeWidth="3"
              />
            </svg>
          </div>
          <div
            style={{
              fontSize: 30,
              letterSpacing: -0.5,
              display: "flex",
              gap: 10,
            }}
          >
            <span>Zerah</span>
            <span style={{ color: "#9ba19e" }}>Labs</span>
          </div>
        </div>

        {/* headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 26, zIndex: 1 }}>
          <div
            style={{
              fontSize: 92,
              letterSpacing: -3.5,
              lineHeight: 1.02,
            }}
          >
            Let AI Work For You.
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <div
              style={{
                width: 130,
                height: 8,
                backgroundColor: "#c6f24e",
              }}
            />
            <div
              style={{
                fontSize: 30,
                color: "#c6f24e",
                letterSpacing: 2.5,
              }}
            >
              WE ENGINEER AI-NATIVE BUSINESSES
            </div>
          </div>
        </div>

        {/* footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            zIndex: 1,
            fontSize: 24,
            color: "#9ba19e",
          }}
        >
          <span>AI workforce engineering for real-world businesses</span>
          <span>Coimbatore, Tamil Nadu, India</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
