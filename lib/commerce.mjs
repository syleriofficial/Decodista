// Phase 1: deterministic, fail-closed selection of reviewed direct merchant links.
// Country is a storefront preference, not nationality. Never guess a product match.
export const AMAZON_MARKETS = Object.freeze({
  US: "www.amazon.com", GB: "www.amazon.co.uk", CA: "www.amazon.ca",
  DE: "www.amazon.de", FR: "www.amazon.fr", IT: "www.amazon.it",
  ES: "www.amazon.es", AU: "www.amazon.com.au", JP: "www.amazon.co.jp",
  IN: "www.amazon.in", NL: "www.amazon.nl", SE: "www.amazon.se",
  PL: "www.amazon.pl", BE: "www.amazon.com.be", SG: "www.amazon.sg",
  MX: "www.amazon.com.mx", BR: "www.amazon.com.br", AE: "www.amazon.ae",
  SA: "www.amazon.sa", TR: "www.amazon.com.tr", EG: "www.amazon.eg",
  ZA: "www.amazon.co.za", IE: "www.amazon.ie"
});

// Supported destinations are not a claim of affiliate-program availability.
// Additional merchants require a reviewed adapter and applicable agreement.
export function normalizeMarket(value) {
  if (typeof value !== "string") return null;
  const market = value.trim().toUpperCase();
  return /^[A-Z]{2}$/.test(market) && Object.hasOwn(AMAZON_MARKETS, market) ? market : null;
}

const productIdPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const asinPattern = /^[A-Z0-9]{10}$/;

export function validateOffer(offer) {
  if (!offer || typeof offer !== "object" || offer.merchant !== "amazon" ||
      offer.market !== normalizeMarket(offer.market) || !offer.market ||
      typeof offer.asin !== "string" || !asinPattern.test(offer.asin) ||
      offer.matchVerified !== true || offer.affiliateApproved !== true ||
      typeof offer.url !== "string" || offer.url.length > 2048) return null;
  let url;
  try { url = new URL(offer.url); } catch { return null; }
  if (url.protocol !== "https:" || url.hostname !== AMAZON_MARKETS[offer.market] ||
      url.username || url.password || url.port || url.hash ||
      url.pathname !== "/dp/" + offer.asin) return null;
  // Accept only an explicitly supplied, reviewed direct special link.
  // Other link formats must be implemented and reviewed separately.
  const keys = [...url.searchParams.keys()];
  if (keys.length !== 1 || keys[0] !== "tag" ||
      !/^[A-Za-z0-9_-]{1,80}$/.test(url.searchParams.get("tag") ?? "")) return null;
  return Object.freeze({ merchant: "Amazon", market: offer.market, href: url.href,
    rel: "sponsored nofollow noopener", disclosure: "As an Amazon Associate we earn from qualifying purchases." });
}

export function resolveCommerceOffer(catalog, productId, country, preferredMarket) {
  if (!Array.isArray(catalog) || typeof productId !== "string" ||
      !productIdPattern.test(productId)) return null;
  // A provided but unsupported preference never silently becomes another country.
  const market = normalizeMarket(preferredMarket ?? country);
  if (!market) return null;
  const products = catalog.filter(product => product?.id === productId);
  if (products.length !== 1 || !Array.isArray(products[0].offers)) return null;
  const offers = products[0].offers.filter(offer => offer?.market === market && offer?.merchant === "amazon");
  return offers.length === 1 ? validateOffer(offers[0]) : null;
}
