"use client";

import { useSyncExternalStore } from "react";
import { CompareView } from "@/components/ai-tools-compare-view";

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
    <section className="ai-tools-compare-hero wrap" data-compare-shell="local-v1">
      <h1>Compare <em>AI tools</em> with context.</h1>
      <p>Loading the local comparison. If JavaScript is unavailable, use the server comparison below.</p>
    </section>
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
