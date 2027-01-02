"use client";

import { useEffect, useState } from "react";

type Offer = { merchant: string; market: string; href: string; rel: string; disclosure: string };
type Product = { id: string; name: string; markets: string[]; offers: Offer[] };
type Result = { market: string | null; products: Product[] };

const regionNames = new Intl.DisplayNames(["en"], { type: "region" });

export function CommerceOffers({ articleSlug }: { articleSlug: string }) {
  const [market, setMarket] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ article: articleSlug });
    if (market !== null) params.set("market", market);
    fetch("/api/commerce?" + params.toString(), { cache: "no-store", signal: controller.signal })
      .then(response => response.ok ? response.json() : null)
      .then(data => { if (!controller.signal.aborted) setResult(data as Result | null); })
      .catch(() => { if (!controller.signal.aborted) setResult(null); });
    return () => controller.abort();
  }, [articleSlug, market]);

  if (!result?.products.length) return null;
  const markets = [...new Set(result.products.flatMap(product => product.markets))].sort();
  const selected = market ?? result.market ?? "";
  const visibleOffers = result.products.flatMap(product => product.offers.filter(offer => offer.market === selected));
  const disclosures = [...new Set(visibleOffers.map(offer => offer.disclosure))];
  return (
    <aside className="article-callout" aria-label="Where to buy">
      <h2>Where to buy</h2>
      {disclosures.length > 0 && <div aria-live="polite">
        <p><strong>Ad · Affiliate links</strong></p>
        {disclosures.map(disclosure => <p key={disclosure}>{disclosure}</p>)}
      </div>}
      <label>Shopping country{" "}
        <select value={markets.includes(selected) ? selected : ""} onChange={event => {
          setResult(previous => previous ? { ...previous, products: previous.products.map(product => ({ ...product, offers: [] })) } : null);
          setMarket(event.target.value);
        }}>
          <option value="">Choose your market</option>
          {markets.map(code => <option key={code} value={code}>{regionNames.of(code) ?? code}</option>)}
        </select>
      </label>
      <ul>
        {result.products.map(product => <li key={product.id}>
          <strong>{product.name}</strong>{" — "}
          {product.offers.some(offer => offer.market === selected)
            ? product.offers.filter(offer => offer.market === selected).map(offer =>
              <div key={offer.merchant}><a href={offer.href} rel={offer.rel} target="_blank">Check price on {offer.merchant} ({regionNames.of(offer.market)}) · Ad</a></div>)
            : "No verified purchase link for this market."}
        </li>)}
      </ul>
    </aside>
  );
}
