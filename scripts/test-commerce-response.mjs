import test from "node:test";
import assert from "node:assert/strict";
import { commerceResponse, marketResponse } from "../lib/commerce-response.mjs";

const article = { category: "reviews", commerceProductIds: ["test-product"] };
const catalog = [{ id: "test-product", name: "Test product", offers: [
  { merchant: "amazon", market: "US", asin: "B000TEST01", matchVerified: true, affiliateApproved: true, url: "https://www.amazon.com/dp/B000TEST01?tag=fixture-only-20" },
  { merchant: "amazon", market: "GB", asin: "B000TEST02", matchVerified: true, affiliateApproved: true, url: "https://www.amazon.co.uk/dp/B000TEST02?tag=fixture-only-21" }
]}];
const req = (query = "", country) => Object.assign(new Request("https://decodista.com/api/commerce?" + query, { headers: { "CF-IPCountry": "US" } }), { cf: { country } });

test("trusted metadata resolves exact market, response is never shared-cacheable", async () => {
  const response = commerceResponse(req("", "GB"), catalog, article);
  assert.match(response.headers.get("cache-control"), /private.*no-store/);
  const data = await response.json();
  assert.equal(data.market, "GB");
  assert.equal(data.products[0].offer.market, "GB");
});
test("ignores spoofable country header; manual market works", async () => {
  const unknown = await commerceResponse(req(), catalog, article).json();
  assert.equal(unknown.products[0].offer, null);
  const manual = await commerceResponse(req("market=GB", "US"), catalog, article).json();
  assert.equal(manual.products[0].offer.market, "GB");
});
test("invalid, duplicate and unavailable markets never fall back", async () => {
  for (const query of ["market=XX", "market=GB&market=US", "market=DE"]) {
    const data = await commerceResponse(req(query, "US"), catalog, article).json();
    assert.equal(data.products[0].offer, null);
  }
});
test("only article-associated products; no offers or disclosure in empty catalog", async () => {
  assert.equal((await commerceResponse(req(), catalog, undefined)).status, 404);
  assert.equal((await commerceResponse(req(), catalog, { ...article, category: "security" })).status, 404);
  assert.deepEqual((await commerceResponse(req(), [], article).json()).products, []);
  assert.deepEqual((await commerceResponse(req(), catalog, { ...article, commerceProductIds: ["other"] }).json()).products, []);
});

test("market endpoint exposes only supported country, never IP or request header", async () => {
  const request = req("", "GB");
  request.cf.city = "Test city";
  const response = marketResponse(request);
  assert.match(response.headers.get("cache-control"), /private.*no-store/);
  assert.deepEqual(await response.json(), { market: "GB" });
  assert.deepEqual(await marketResponse(req()).json(), { market: null });
  assert.deepEqual(await marketResponse(req("", "XX")).json(), { market: null });
});
