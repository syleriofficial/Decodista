import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { normalizeMarket, resolveCommerceOffer, resolveCommerceOffers, validateOffer } from "../lib/commerce.mjs";

// Synthetic fixtures only: no production products or real tracking IDs.
const offer = (market, host, asin = "B000TEST01") => ({
  merchant: "amazon", market, asin, matchVerified: true, affiliateApproved: true,
  url: "https://" + host + "/dp/" + asin + "?tag=fixture-only-20"
});
const us = offer("US", "www.amazon.com");
const gb = offer("GB", "www.amazon.co.uk", "B000TEST02");
const india = offer("IN", "www.amazon.in", "B000TEST03");
const catalog = [{ id: "fixture-product", offers: [us, gb, india] }];

test("market normalization and explicit country override", () => {
  assert.equal(normalizeMarket(" gb "), "GB");
  assert.equal(normalizeMarket("XX"), null);
  assert.equal(normalizeMarket("__proto__"), null);
  assert.equal(resolveCommerceOffer(catalog, "fixture-product", "US", "GB").href, gb.url);
  assert.equal(resolveCommerceOffer(catalog, "fixture-product", "IN").href, india.url);
  assert.equal(resolveCommerceOffer(catalog, "fixture-product", "US").href, us.url);
});
test("unknown and unavailable markets fail closed, no US fallback", () => {
  for (const country of ["XX", "DE", "", null]) {
    assert.equal(resolveCommerceOffer(catalog, "fixture-product", country), null);
  }
  assert.equal(resolveCommerceOffer(catalog, "fixture-product", "US", "XX"), null);
  assert.equal(resolveCommerceOffer(catalog, "missing", "US"), null);
});
test("requires verified mapping and approved partner account", () => {
  for (const changes of [{ matchVerified: false }, { affiliateApproved: false }, { asin: "B000WRONG1" }, { market: "GB" }]) {
    assert.equal(validateOffer({ ...us, ...changes }), null);
  }
});
test("rejects foreign destinations, redirect paths and unsafe URLs", () => {
  for (const url of [
    "http://www.amazon.com/dp/B000TEST01?tag=fixture-only-20",
    "https://www.amazon.com.evil.example/dp/B000TEST01?tag=fixture-only-20",
    "https://evil.example/dp/B000TEST01?tag=fixture-only-20",
    "https://www.amazon.com@evil.example/dp/B000TEST01?tag=fixture-only-20",
    "https://user@www.amazon.com/dp/B000TEST01?tag=fixture-only-20",
    "https://www.amazon.com:444/dp/B000TEST01?tag=fixture-only-20",
    "https://www.amazon.com/redirect?tag=fixture-only-20",
    "https://www.amazon.com/dp/B000TEST01",
    "https://www.amazon.com/dp/B000TEST01?tag=a&tag=b",
    "https://www.amazon.com/dp/B000TEST01?tag=a&url=https://evil.example",
    "javascript:alert(1)"
  ]) assert.equal(validateOffer({ ...us, url }), null, url);
});
test("rejects duplicate products and duplicate market offers", () => {
  assert.equal(resolveCommerceOffer([...catalog, ...catalog], "fixture-product", "US"), null);
  assert.equal(resolveCommerceOffer([{id:"fixture-product", offers:[us, us]}], "fixture-product", "US"), null);
});
test("returns direct sponsored link and Amazon disclosure", () => {
  const result = validateOffer(us);
  assert.equal(result.href, us.url);
  assert.ok(result.rel.includes("sponsored"));
  assert.match(result.disclosure, /Amazon Associate/);
});
test("production catalog has unique IDs and valid approved offers", () => {
  const production = JSON.parse(readFileSync(new URL("../lib/commerce-catalog.json", import.meta.url), "utf8"));
  assert.ok(Array.isArray(production));
  const ids = new Set();
  for (const product of production) {
    assert.equal(typeof product.name, "string");
    assert.ok(product.name.trim());
    assert.match(product.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(!ids.has(product.id));
    ids.add(product.id);
    assert.ok(Array.isArray(product.offers));
    const markets = new Set();
    for (const entry of product.offers) {
      assert.ok(validateOffer(entry));
      const key = entry.market + ':' + entry.merchant;
      assert.ok(!markets.has(key));
      markets.add(key);
      assert.ok(!entry.url.includes("fixture-only"));
      assert.ok(!entry.url.includes("campid=0000000000"));
    }
  }
});

const ebay = { merchant: "ebay", market: "US", itemId: "000000000000", matchVerified: true, affiliateApproved: true,
  url: "https://www.ebay.com/itm/000000000000?mkevt=1&mkcid=1&mkrid=711-53200-19255-0&campid=0000000000&toolid=10001" };
test("multiple verified merchants for a single product and market", () => {
  const combined = [{ id: "fixture-product", offers: [ebay, us, gb] }];
  assert.deepEqual(resolveCommerceOffers(combined, "fixture-product", "US").map(offer => offer.merchant), ["Amazon", "eBay"]);
  assert.deepEqual(resolveCommerceOffers(combined, "fixture-product", "GB").map(offer => offer.merchant), ["Amazon"]);
  assert.deepEqual(resolveCommerceOffers([{id: "fixture-product", offers:[us, ebay, ebay]}], "fixture-product", "US").map(offer=>offer.merchant), ["Amazon"]);
});
test("eBay strict destination and tracking validation", () => {
  assert.equal(validateOffer(ebay).merchant, "eBay");
  for (const changes of [{ affiliateApproved: false }, {matchVerified:false}, {market:"DE"}, {itemId:"123456789012"},
    {url:ebay.url+"&redirect=https://evil.example"}, {url:ebay.url+"&campid=1234567890"},
    {url:ebay.url+"&customid=reader-identifier"}, {url:ebay.url.replace("www.ebay.com","www.ebay.com.evil.example")},
    {url:ebay.url.replace("711-53200-19255-0","707-53477-19255-0")}]) {
    assert.equal(validateOffer({...ebay,...changes}), null);
  }
  const de = {...ebay, market:"DE", url:ebay.url.replace("www.ebay.com","www.ebay.de").replace("711-53200-19255-0","707-53477-19255-0")};
  assert.equal(validateOffer(de).market,"DE");
});

test("Amazon US simple text link keeps only the reviewed path, ASIN and tag", () => {
  const direct = { ...us, url: us.url.replace("?tag=", "/ref=nosim?tag=") };
  const result = validateOffer(direct);
  assert.equal(result.href, direct.url);
  assert.equal(result.disclosure, "As an Amazon Associate I earn from qualifying purchases.");
  for (const url of [direct.url + "&extra=1", direct.url.replace("nosim", "other"),
      direct.url.replace("nosim", "nosim/redirect"), direct.url.replace(us.asin, gb.asin)]) {
    assert.equal(validateOffer({ ...direct, url }), null);
  }
  assert.equal(validateOffer({ ...gb, url: gb.url.replace("?tag=", "/ref=nosim?tag=") }), null);
});
