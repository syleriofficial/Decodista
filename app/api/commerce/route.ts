import { getArticle } from "@/lib/content";
import catalog from "@/lib/commerce-catalog.json";
import { commerceResponse } from "@/lib/commerce-response.mjs";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("article");
  const article = slug && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ? getArticle(slug) : undefined;
  return commerceResponse(request, catalog, article);
}
