import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Cracked Spine: read the books you own, out loud";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  const fox = await readFile(join(process.cwd(), "public/buddies/fox-reading.svg"), "utf8");
  const src = `data:image/svg+xml;base64,${Buffer.from(fox).toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: "#ffffff", padding: 80, fontFamily: "serif" }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 34, color: "#737373", marginBottom: 20 }}>Cracked Spine</div>
          <div style={{ fontSize: 84, lineHeight: 1.05, color: "#0a0a0a", fontWeight: 700, letterSpacing: -2 }}>Read the books you own, out loud.</div>
        </div>
        <img src={src} width={320} height={320} />
      </div>
    ),
    size,
  );
}
