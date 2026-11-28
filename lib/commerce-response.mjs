import { AMAZON_MARKETS, normalizeMarket, resolveCommerceOffers } from "./commerce.mjs";

const headers = { "Cache-Control": "private, no-store, max-age=0", "X-Content-Type-Options": "nosniff" };

export function marketResponse(request) {
  return Response.json({ market: normalizeMarket(request.cf?.country) }, { headers });
}

export function commerceResponse(request, catalog, article) {
  // Only the runtime's trusted Request.cf metadata; never a request header.
  // An absent or unsupported signal requires explicit reader choice.
  if (!article || article.category !== "reviews" || !article.commerceProductIds?.length)
    return Response.json({ error: "Not found" }, { status: 404, headers });
  const url = new URL(request.url);
  const preferences = url.searchParams.getAll("market");
  const market = preferences.length === 1 ? normalizeMarket(preferences[0]) :
    preferences.length === 0 ? normalizeMarket(request.cf?.country) : null;
  const products = article.commerceProductIds.flatMap(id => {
    const matches = catalog.filter(product => product.id === id);
    if (matches.length !== 1 || typeof matches[0].name !== "string" || !matches[0].name.trim()) return [];
    const product = matches[0];
    const markets = Object.keys(AMAZON_MARKETS).filter(country => resolveCommerceOffers(catalog, id, country).length);
    if (!markets.length) return [];
    const offers = market ? resolveCommerceOffers(catalog, id, market) : [];
    return [{ id, name: product.name, markets, offer: offers[0] ?? null, offers }];
  });
  return Response.json({ market, products }, { headers });
}
