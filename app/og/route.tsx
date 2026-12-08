import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";
/** Preserve existing /og links with the same current artwork as /og.png. */
export async function GET() {
  const image = await readFile(join(process.cwd(), "public/og.png"));
  return new Response(new Uint8Array(image), { headers: { "Content-Type": "image/png" } });
}
