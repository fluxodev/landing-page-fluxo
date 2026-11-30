import {
  handleContactPostRequest,
  handleUnsupportedContactMethod,
} from "@/lib/contact/handler";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request): Promise<Response> {
  return handleContactPostRequest(request);
}

export async function GET(): Promise<Response> {
  return handleUnsupportedContactMethod();
}
