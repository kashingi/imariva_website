import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import path from "node:path"

export const alt = "IMARIVA Human Capital & Business Advisory — Building People. Growing Businesses."

export const size = {
  width: 1200,
  height: 630,
}

export const contentType = "image/png"

export default async function OpenGraphImage() {
  const logoBuffer = await readFile(path.join(process.cwd(), "public/images/imariva-logo.png"))
  const logoDataUri = `data:image/png;base64,${logoBuffer.toString("base64")}`

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#14224a",
          color: "#ffffff",
          borderBottom: "10px solid #c89d4c",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              width: "72px",
              height: "72px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "12px",
              overflow: "hidden",
              border: "2px solid rgba(200, 157, 76, 0.7)",
              backgroundColor: "#0e1938",
            }}
          >
            <img src={logoDataUri} alt="IMARIVA" width={72} height={72} style={{ objectFit: "cover" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: "28px",
                fontWeight: 700,
                letterSpacing: "0.18em",
                color: "#ffffff",
              }}
            >
              IMARIVA
            </span>
            <span
              style={{
                fontSize: "14px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#c89d4c",
                marginTop: "4px",
              }}
            >
              Human Capital & Business Advisory
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "960px" }}>
          <span
            style={{
              fontSize: "16px",
              textTransform: "uppercase",
              letterSpacing: "0.22em",
              color: "#c89d4c",
              marginBottom: "16px",
            }}
          >
            People, Process and Performance
          </span>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "62px",
              fontWeight: 700,
              lineHeight: 1.12,
            }}
          >
            <span>Building People.</span>
            <span style={{ color: "#c89d4c" }}>Growing Businesses.</span>
          </div>
          <p
            style={{
              fontSize: "24px",
              lineHeight: 1.45,
              color: "rgba(255, 255, 255, 0.82)",
              marginTop: "22px",
            }}
          >
            Practical HR foundations, recruitment, outsourced HR, CV revamp, and business advisory for startups and SMEs.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255, 255, 255, 0.15)",
            paddingTop: "20px",
            fontSize: "18px",
            color: "rgba(255, 255, 255, 0.78)",
          }}
        >
          <span>Nairobi, Kenya</span>
          <span style={{ color: "#c89d4c" }}>Strategic People Solutions | Sustainable Growth</span>
        </div>
      </div>
    ),
    { ...size },
  )
}
