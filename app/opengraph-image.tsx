import { ImageResponse } from "next/og"

export const alt =
  "Rahul Kumar Panda · Software Engineer & Full-Stack Developer"

export const size = {
  width: 1200,
  height: 630,
}

export const contentType = "image/png"

export default function OpenGraphImage(): ImageResponse {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#f7f7f4",
        color: "#26251e",
        padding: "64px 72px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "9999px",
              backgroundColor: "#f54e00",
            }}
          />
          <span style={{ fontSize: "26px", fontWeight: 500 }}>Rahul Panda</span>
        </div>
        <span
          style={{
            fontSize: "18px",
            color: "#807d72",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          Bhubaneswar, India · Portfolio
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <span
          style={{
            fontSize: "18px",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#807d72",
          }}
        >
          Software Engineer · Full-Stack & Frontend
        </span>
        <div
          style={{
            fontSize: "64px",
            lineHeight: 1.06,
            letterSpacing: "-0.03em",
            maxWidth: "920px",
          }}
        >
          Modern web software, built for scale, shipped end-to-end.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid #e6e5e0",
          paddingTop: "24px",
          fontSize: "20px",
          color: "#5a5852",
        }}
      >
        <span>Next.js · React.js · TypeScript · Redux Toolkit · RTK Query</span>
        <span style={{ color: "#26251e" }}>rahulkumarpanda999@gmail.com</span>
      </div>
    </div>,
    {
      ...size,
    }
  )
}
