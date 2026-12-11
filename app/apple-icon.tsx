import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import path from "node:path"

export const size = {
  width: 180,
  height: 180,
}

export const contentType = "image/png"

export default async function AppleIcon() {
  const logoBuffer = await readFile(path.join(process.cwd(), "public/images/imariva-logo.png"))
  const logoDataUri = `data:image/png;base64,${logoBuffer.toString("base64")}`

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#14224a",
        }}
      >
        <img
          src={logoDataUri}
          alt="IMARIVA"
          width={180}
          height={180}
          style={{ objectFit: "cover" }}
        />
      </div>
    ),
    { ...size },
  )
}
