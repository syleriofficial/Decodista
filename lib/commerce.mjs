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

// Narrow initial eBay adapter: only explicitly documented marketplace codes.
const EBAY_MARKETS = Object.freeze({
  US: { host: "www.ebay.com", rotation: "711-53200-19255-0" },
  DE: { host: "www.ebay.de", rotation: "707-53477-19255-0" }
});

function validateEbayOffer(offer) {
  if (!offer || offer.merchant !== "ebay" || !Object.hasOwn(EBAY_MARKETS, offer.market) ||
      offer.matchVerified !== true || offer.affiliateApproved !== true ||
      typeof offer.itemId !== "string" || !/^\d{10,15}$/.test(offer.itemId) ||
      typeof offer.url !== "string" || offer.url.length > 2048) return null;
  let url;
  try { url = new URL(offer.url); } catch { return null; }
  const market = EBAY_MARKETS[offer.market];
  if (url.protocol !== "https:" || url.hostname !== market.host || url.username ||
      url.password || url.port || url.hash || url.pathname !== "/itm/" + offer.itemId) return null;
  const params = url.searchParams;
  const keys = [...params.keys()];
  const allowed = new Set(["mkevt", "mkcid", "mkrid", "campid", "toolid", "customid"]);
  if (keys.some(key => !allowed.has(key)) || new Set(keys).size !== keys.length ||
      params.get("mkevt") !== "1" || params.get("mkcid") !== "1" ||
      params.get("mkrid") !== market.rotation || !/^\d{10}$/.test(params.get("campid") ?? "") ||
      !/^\d{1,8}$/.test(params.get("toolid") ?? "") ||
      (params.has("customid") && params.get("customid") !== "")) return null;
  return Object.freeze({ merchant: "eBay", market: offer.market, href: url.href,
    rel: "sponsored nofollow noopener", disclosure: "DECODISTA earns a commission on qualifying purchases through these eBay links." });
}

export function validateOffer(offer) {
  if (offer?.merchant === "ebay") return validateEbayOffer(offer);
  if (!offer || typeof offer !== "object" || offer.merchant !== "amazon" ||
      offer.market !== normalizeMarket(offer.market) || !offer.market ||
      typeof offer.asin !== "string" || !asinPattern.test(offer.asin) ||
      offer.matchVerified !== true || offer.affiliateApproved !== true ||
      typeof offer.url !== "string" || offer.url.length > 2048) return null;
  let url;
  try { url = new URL(offer.url); } catch { return null; }
  if (url.protocol !== "https:" || url.hostname !== AMAZON_MARKETS[offer.market] ||
      url.username || url.password || url.port || url.hash ||
      !["/dp/" + offer.asin, "/dp/" + offer.asin + "/ref=nosim"].includes(url.pathname)) return null;
  // Amazon US also documents the /ref=nosim text-link path. Preserve the supplied URL.
  if (url.pathname.endsWith("/ref=nosim") && offer.market !== "US") return null;
  // Accept only an explicitly supplied, reviewed direct special link.
  // Other link formats must be implemented and reviewed separately.
  const keys = [...url.searchParams.keys()];
  if (keys.length !== 1 || keys[0] !== "tag" ||
      !/^[A-Za-z0-9_-]{1,80}$/.test(url.searchParams.get("tag") ?? "")) return null;
  return Object.freeze({ merchant: "Amazon", market: offer.market, href: url.href,
    rel: "sponsored nofollow noopener", disclosure: "As an Amazon Associate I earn from qualifying purchases." });
}

export function resolveCommerceOffers(catalog, productId, country, preferredMarket) {
  if (!Array.isArray(catalog) || typeof productId !== "string" ||
      !productIdPattern.test(productId)) return [];
  // A provided but unsupported preference never silently becomes another country.
  const market = normalizeMarket(preferredMarket ?? country);
  if (!market) return [];
  const products = catalog.filter(product => product?.id === productId);
  if (products.length !== 1 || !Array.isArray(products[0].offers)) return [];
  const offers = products[0].offers.filter(offer => offer?.market === market);
  return ["amazon", "ebay"].flatMap(merchant => {
    const matches = offers.filter(offer => offer.merchant === merchant);
    const valid = matches.length === 1 ? validateOffer(matches[0]) : null;
    return valid ? [valid] : [];
  });
}

// Backward-compatible primary offer, independent of commissions.
export function resolveCommerceOffer(catalog, productId, country, preferredMarket) {
  return resolveCommerceOffers(catalog, productId, country, preferredMarket)[0] ?? null;
}
