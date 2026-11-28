"use client";

import { useEffect, useState } from "react";

type Offer = { merchant: string; market: string; href: string; rel: string; disclosure: string };
type Product = { id: string; name: string; markets: string[]; offer: Offer | null };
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
  return (
    <aside className="article-callout" aria-label="Where to buy">
      <h2>Where to buy</h2>
      <p>We may earn a commission from qualifying purchases made through these links.</p>
      <p>As an Amazon Associate we earn from qualifying purchases.</p>
      <label>Shopping country{" "}
        <select value={markets.includes(selected) ? selected : ""} onChange={event => {
          setResult(previous => previous ? { ...previous, products: previous.products.map(product => ({ ...product, offer: null })) } : null);
          setMarket(event.target.value);
        }}>
          <option value="">Choose your market</option>
          {markets.map(code => <option key={code} value={code}>{regionNames.of(code) ?? code}</option>)}
        </select>
      </label>
      <ul>
        {result.products.map(product => <li key={product.id}>
          <strong>{product.name}</strong>{" — "}
          {product.offer && product.offer.market === selected
            ? <a href={product.offer.href} rel={product.offer.rel} target="_blank">Check price on Amazon ({regionNames.of(product.offer.market)})</a>
            : "No verified purchase link for this market."}
        </li>)}
      </ul>
    </aside>
  );
}
