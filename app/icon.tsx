import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import path from "node:path"

export const size = {
  width: 48,
  height: 48,
}

export const contentType = "image/png"

export default async function Icon() {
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
          borderRadius: "10px",
        }}
      >
        <img
          src={logoDataUri}
          alt="IMARIVA"
          width={48}
          height={48}
          style={{ objectFit: "cover" }}
        />
      </div>
    ),
    { ...size },
  )
}
