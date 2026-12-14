import { createHash } from "node:crypto";
import { AI_TOOLS } from "../lib/ai-tools.ts";
import { AI_TOOL_EVIDENCE } from "../lib/ai-tools-evidence.ts";
import { AI_TOOL_PRICING } from "../lib/ai-tools-pricing.ts";

export const MAX_AGE_DAYS = 30;
const DAY = 86400000;
const hash = (value) => createHash("sha256").update(value).digest("hex");

export function ageDays(date, now) {
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const parsed = new Date(date + "T00:00:00Z");
  if (!Number.isFinite(+parsed) || parsed.toISOString().slice(0, 10) !== date) return null;
  const age = (Date.parse(now.toISOString().slice(0, 10)) - +parsed) / DAY;
  return age >= 0 ? age : null;
}

export function collectSources(tools = AI_TOOLS, evidence = AI_TOOL_EVIDENCE, pricing = AI_TOOL_PRICING) {
  const records = [];
  const problems = [];
  for (const tool of tools) {
    const e = evidence.filter((row) => row.slug === tool.slug);
    const p = pricing.filter((row) => row.slug === tool.slug);
    if (e.length !== 1) problems.push(tool.slug + ": expected one evidence record");
    if (p.length !== 1) problems.push(tool.slug + ": expected one pricing record");
    records.push({ slug: tool.slug, kind: "official link", url: tool.officialUrl, maxAge: null });
    for (const row of e) records.push({ slug: tool.slug, kind: "features", url: row.sourceUrl, checkedOn: row.checkedOn, maxAge: 15 });
    for (const row of p) {
      records.push({ slug: tool.slug, kind: "pricing", url: row.pricingUrl, checkedOn: row.checkedOn, maxAge: 7 });
      if (row.accessSource) records.push({ slug: tool.slug, kind: "access", url: row.accessSource.url, checkedOn: row.accessSource.checkedOn, maxAge: 7 });
    }
  }
  for (const row of [...evidence, ...pricing]) {
    if (!tools.some((tool) => tool.slug === row.slug)) problems.push(row.slug + ": orphan source record");
  }
  return { records, problems };
}

export function auditDates(records, now) {
  return records.filter((row) => row.maxAge !== null).flatMap((row) => {
    const age = ageDays(row.checkedOn, now);
    return age === null || age >= row.maxAge
      ? [{ ...row, age, reason: age === null ? "invalid or future date" : "review due", overdue: age === null || age >= MAX_AGE_DAYS }]
      : [];
  });
}

export function sourceUrl(raw) {
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" || url.username || url.password || url.port || !/^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(url.hostname) ||
        /^\d/.test(url.hostname) || /\.(local|localhost|internal|test|invalid|example)$/i.test(url.hostname)) return null;
    url.hash = "";
    return url.href;
  } catch { return null; }
}

// A heuristic, not a semantic verification: remove scripts/styles and markup,
// but retain visible text, numbers, currencies and plan names.
export function normalizedText(html) {
  return html.replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<(script|style|svg|noscript)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, " ")
    .replace(/<[^>]*>/g, " ").replace(/&nbsp;|&#160;/gi, " ")
    .replace(/\s+/g, " ").trim();
}

export async function probe(url, fetcher = fetch) {
  const approved = sourceUrl(url);
  if (!approved) return { status: "invalid-url" };
  try {
    const response = await fetcher(approved, {
      redirect: "manual", signal: AbortSignal.timeout(12000),
      headers: { "User-Agent": "DecodistaSourceMonitor/1.0 (editorial source check)", "Accept": "text/html,text/plain;q=0.9", "Accept-Language": "en" },
    });
    const finish = async (result) => { await response.body?.cancel().catch(() => {}); return result; };
    if (response.status >= 300 && response.status < 400) return finish({ status: "redirect", http: response.status });
    if (!response.ok) return finish({ status: "http-error", http: response.status });
    if (!/^(text\/html|text\/plain|application\/xhtml\+xml)(;|$)/i.test(response.headers.get("content-type") || "")) return finish({ status: "unsupported-content" });
    if (!response.body) return { status: "empty" };
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let bytes = 0, html = "";
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        bytes += value.byteLength;
        if (bytes > 3_000_000) { await reader.cancel(); return { status: "body-limit" }; }
        html += decoder.decode(value, { stream: true });
      }
      html += decoder.decode();
    } finally { reader.releaseLock(); }
    const visible = normalizedText(html);
    if (visible.length < 200 || /^(just a moment|access denied|checking your browser|verify you are human)\b/i.test(visible)) return { status: "insufficient-content" };
    return { status: "readable", digest: hash(visible) };
  } catch { return { status: "network-error" }; }
}

export function compareProbe(previous, observed, revision) {
  // A new manual review date/source set allows a new baseline. Failures never
  // replace the last readable baseline, and changes stay pending until review.
  const baseline = previous?.revision === revision && /^[a-f0-9]{64}$/.test(previous.digest || "") ? previous.digest : null;
  if (observed.status !== "readable") return { revision, digest: baseline, signal: observed.status, http: observed.http };
  if (!baseline) return { revision, digest: observed.digest, signal: "baseline-created" };
  return { revision, digest: baseline, signal: baseline === observed.digest ? "unchanged" : "possible-content-change" };
}

export async function monitor(records, previous = {}, fetcher = fetch) {
  const groups = new Map();
  const invalid = [];
  for (const row of records) {
    const url = sourceUrl(row.url);
    if (!url) { invalid.push({ slug: row.slug, kind: row.kind, signal: "invalid-url" }); continue; }
    if (!groups.has(url)) groups.set(url, []);
    groups.get(url).push(row);
  }
  const byHost = new Map();
  for (const entry of groups) {
    const host = new URL(entry[0]).hostname;
    if (!byHost.has(host)) byHost.set(host, []);
    byHost.get(host).push(entry);
  }
  const queue = [...byHost.values()];
  const state = {};
  const signals = [...invalid];
  await Promise.all(Array.from({ length: Math.min(4, queue.length) }, async () => {
    while (queue.length) {
      const batch = queue.shift();
      for (const [url, rows] of batch) {
        const revision = hash(JSON.stringify(rows.map((row) => [row.slug, row.kind, row.checkedOn ?? null]).sort()));
        const observed = await probe(url, fetcher);
        const next = compareProbe(Object.hasOwn(previous, url) ? previous[url] : null, observed, revision);
        state[url] = next;
        if (next.signal === "possible-content-change" && rows.every((row) => row.kind === "official link")) {
          state[url] = { ...next, digest: observed.digest, signal: "unchanged" };
          continue;
        }
        if (!["unchanged", "baseline-created"].includes(next.signal)) signals.push({ url, tools: rows.map((row) => row.slug + "/" + row.kind), signal: next.signal, http: next.http });
      }
    }
  }));
  return { state, signals, uniqueUrls: groups.size };
}
