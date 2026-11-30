import { readFile } from "node:fs/promises";
import path from "node:path";

/** Sensitive preview assets never live in public/ or the image optimizer cache. */
export async function GET() {
  if (process.env.NODE_ENV !== "development") return new Response(null, {status: 404});
  const image = await readFile(path.join(process.cwd(), "assets/cases/korus-dashboard.webp"));
  return new Response(image, {headers: {"Content-Type": "image/webp", "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow"}});
}
