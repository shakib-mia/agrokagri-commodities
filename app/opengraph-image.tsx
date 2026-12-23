import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { site } from "@/lib/company";

export const alt = "AgroKagri Commodities";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = `data:image/svg+xml;base64,${(await readFile(path.join(process.cwd(), "public/logo.svg"))).toString("base64")}`;
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#ffffff", color: "#1c211b", borderBottom: "24px solid #FBB925" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logo} width={220} height={148} alt="" />
      <div style={{ fontSize: 68, marginTop: 50 }}>{site.name}</div>
      <div style={{ fontSize: 36, marginTop: 18 }}>{site.tagline}</div>
    </div>,
    size,
  );
}
