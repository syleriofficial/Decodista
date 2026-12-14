import { test } from "node:test";
import assert from "node:assert/strict";
import { ageDays, auditDates, collectSources, sourceUrl, normalizedText, probe, compareProbe, monitor } from "./ai-tools-source-monitor.mjs";

const now = new Date("2026-12-06T15:00:00Z");
test("strict UTC dates and individual review intervals", () => {
  assert.equal(ageDays("2026-11-29", now), 7);
  for (const date of ["2026-02-30", "2026-12-07", "bad", null]) assert.equal(ageDays(date, now), null);
  const rows = [{ checkedOn: "2026-11-29", maxAge: 7 }, { checkedOn: "2026-11-29", maxAge: 15 }, { maxAge: null }];
  assert.equal(auditDates(rows, now).length, 1);
});
test("catalog coverage and separate access sources", () => {
  const { records, problems } = collectSources();
  assert.deepEqual(problems, []);
  assert.ok(records.length > 100);
  assert.ok(records.some((r) => r.kind === "access"));
  assert.ok(records.every((r) => sourceUrl(r.url)));
  assert.equal(collectSources([{slug:"missing", officialUrl:"https://example.com"}], [], []).problems.length, 2);
});
test("reject unsafe URLs and remove markup without stripping price changes", () => {
  for (const url of ["http://example.com", "https://127.0.0.1/", "https://localhost/", "https://user:pass@example.com", "https://test.internal/"]) assert.equal(sourceUrl(url), null);
  assert.equal(normalizedText("<p>Plan $20</p><script>random</script>"), "Plan $20");
});
const fake = (body, status = 200) => async () => new Response(body, { status, headers: {"content-type":"text/html"} });
test("network failures, redirects and tiny pages are not verified", async () => {
  const url = "https://example.com/";
  assert.equal((await probe(url, fake("blocked", 429))).status, "http-error");
  assert.equal((await probe(url, fake("", 302))).status, "redirect");
  assert.equal((await probe(url, fake("tiny"))).status, "insufficient-content");
  assert.equal((await probe(url, async () => { throw Error("offline"); })).status, "network-error");
});
test("possible changes persist and failures cannot reset a baseline", () => {
  const a = "a".repeat(64), b = "b".repeat(64);
  const base = compareProbe(null, {status:"readable",digest:a}, "r1");
  const changed = compareProbe(base, {status:"readable",digest:b}, "r1");
  assert.equal(changed.signal, "possible-content-change");
  assert.equal(changed.digest, a);
  assert.equal(compareProbe(changed, {status:"network-error"}, "r1").digest, a);
  assert.equal(compareProbe(changed, {status:"readable",digest:b}, "r2").signal, "baseline-created");
});
test("shared URLs are probed once and changes reported without changing dates", async () => {
  const rows = [{slug:"x",kind:"pricing",url:"https://example.com/",checkedOn:"2026-12-01"}, {slug:"x",kind:"features",url:"https://example.com/",checkedOn:"2026-12-01"}];
  let calls = 0;
  const first = await monitor(rows, {}, async () => { calls++; return new Response("Plan $20 ".repeat(40), {headers:{"content-type":"text/html"}}); });
  assert.equal(calls, 1);
  assert.equal(first.signals.length, 0);
  const second = await monitor(rows, first.state, fake("Plan $30 ".repeat(40)));
  assert.equal(second.signals[0].signal, "possible-content-change");
  assert.equal(rows[0].checkedOn, "2026-12-01");
});
