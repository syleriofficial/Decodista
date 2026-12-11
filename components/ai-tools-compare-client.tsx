"use client";

import { useSyncExternalStore } from "react";
import Link from "@/components/app-link";
import { ArrowRight, GitCompareArrows } from "lucide-react";
import { CompareHero, CompareView } from "@/components/ai-tools-compare-view";

const CHANGE_EVENT = "decodista:comparison-change";
function subscribe(notify: () => void) {
  window.addEventListener("popstate", notify);
  window.addEventListener(CHANGE_EVENT, notify);
  return () => {
    window.removeEventListener("popstate", notify);
    window.removeEventListener(CHANGE_EVENT, notify);
  };
}
function getSnapshot() { return window.location.search; }
function getServerSnapshot(): string | null { return null; }

export function CompareClient() {
  // Do not render the wrong pair while hydrating a shared URL. The static
  // shell has no request-specific state; all pair selection remains local.
  const search = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  if (search === null) return (
    <div data-compare-shell="local-v1" style={{ minHeight: "100svh" }}>
      <CompareHero />
      <section className="ai-tools-compare-main wrap" aria-labelledby="ai-tools-compare-title">
        <div className="ai-tools-section-heading">
          <div>
            <span className="ai-tools-eyebrow">Choose two</span>
            <h2 id="ai-tools-compare-title">Make a comparison</h2>
          </div>
        </div>
        <form className="ai-tools-compare-form" aria-busy="true">
          <label>First tool
            <select disabled aria-label="First tool loading"><option>Loading…</option></select>
          </label>
          <GitCompareArrows size={23} aria-hidden="true" className="ai-tools-compare-switch" />
          <label>Second tool
            <select disabled aria-label="Second tool loading"><option>Loading…</option></select>
          </label>
          <button type="button" disabled>Compare <ArrowRight size={16} aria-hidden="true" /></button>
        </form>
        <p className="ai-tools-form-hint" role="status">Loading the local comparison. <Link href="/ai-tools/compare/server">Open server comparison instead.</Link></p>
      </section>
    </div>
  );
  const query = new URLSearchParams(search);
  function choose(first: string, second: string) {
    const next = new URLSearchParams({ first, second });
    const href = "/ai-tools/compare?" + next.toString();
    if (window.location.pathname + window.location.search !== href) {
      // Do not copy Vinext's internal app-owned history state. A fresh
      // external entry lets its router preserve the current static tree
      // across same-page back/forward navigation.
      window.history.pushState(null, "", href);
      window.dispatchEvent(new Event(CHANGE_EVENT));
    }
  }
  return <div data-compare-ready="true">
    <CompareView params={{ first: query.get("first") ?? undefined, second: query.get("second") ?? undefined }} onCompare={choose} />
  </div>;
}
