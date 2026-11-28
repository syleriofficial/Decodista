import { marketResponse } from "@/lib/commerce-response.mjs";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  return marketResponse(request);
}
