import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";
/** Institutional social card: official untouched graphic logo, approved Mineral Flow colors. */
export async function GET() {
  const logo = await readFile(join(process.cwd(), "public/brand/09-Logo-horizontal-fundos-escuros.png"));
  return new ImageResponse(<div style={{display: "flex", width: "100%", height: "100%", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, #0B141B 30%, #174F58)", borderBottom: "12px solid #66E2C5"}}>
    {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse requires a native image with embedded local bytes. */}
    <img alt="FLUXO" src={`data:image/png;base64,${logo.toString("base64")}`} width={650} height={193} />
  </div>, {width: 1200, height: 630});
}
