import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile } from "node:fs/promises";
import ts from "typescript";
import { readAiToolsSeoInventory, inspectAiToolsSeo, matchesAiToolsIndexPolicy, hasApprovedAiToolsSitemap } from "./ai-tools-seo-audit.mjs";
async function loadTs(path) {
  const source = await readFile(new URL("../" + path, import.meta.url), "utf8");
  const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
  return import("data:text/javascript;base64," + Buffer.from(js).toString("base64"));
}
const { AI_TOOLS, findAiTool } = await loadTs("lib/ai-tools.ts");
const { AI_TOOL_EVIDENCE } = await loadTs("lib/ai-tools-evidence.ts");
const { AI_TOOL_PRICING } = await loadTs("lib/ai-tools-pricing.ts");
test("SEO inventory covers every catalog record and four product routes", async () => {
  const inventory = await readAiToolsSeoInventory();
  assert.deepEqual(inventory.slice(4), AI_TOOLS.map(tool => "/ai-tools/" + tool.slug));
  assert.equal(new Set(inventory).size, AI_TOOLS.length + 4);
  assert.equal(inventory.length, 104);
  assert.equal(new Set(AI_TOOLS.map(tool => tool.name.toLowerCase())).size, AI_TOOLS.length);
  for (const slug of ["constructor", "__proto__", "toString", "not-a-real-tool"]) assert.equal(findAiTool(slug), undefined);
  for (const ledger of [AI_TOOL_EVIDENCE, AI_TOOL_PRICING]) {
    assert.equal(new Set(ledger.map(record => record.slug)).size, AI_TOOLS.length);
    assert.equal(ledger.length, AI_TOOLS.length);
    assert.deepEqual(ledger.map(record => record.slug).sort(), AI_TOOLS.map(tool => tool.slug).sort());
  }
});
test("Rendered SEO audit detects absent and duplicate canonical tags", () => {
  const url = "https://decodista.com/ai-tools";
  const head = '<title>AI Tools</title><meta content="Description" name="description"><meta content="noindex, follow" name="robots"><link href="' + url + '" rel="canonical">';
  const tail = '</head><script type="application/ld+json">{"@type":"BreadcrumbList"}</script>';
  assert.deepEqual(inspectAiToolsSeo(head + tail, url), { canonical: true, noindex: true, index: false, description: true, title: true, titleText: "AI Tools", breadcrumb: true });
  assert.equal(inspectAiToolsSeo(head + '<link rel="canonical" href="' + url + '">' + tail, url).canonical, false);
  assert.equal(inspectAiToolsSeo(head + tail, url + "/wrong").canonical, false);
  assert.equal(inspectAiToolsSeo(head.replace("noindex", "index") + tail, url).noindex, false);
  assert.equal(inspectAiToolsSeo(head + '</head>', url).breadcrumb, false);
});

test("Phase 3A permits only the root directory, with explicit index and no header conflict", () => {
  const index = {index: true, noindex: false};
  const noindex = {index: false, noindex: true};
  assert(matchesAiToolsIndexPolicy("/ai-tools", index));
  assert(!matchesAiToolsIndexPolicy("/ai-tools", noindex));
  assert(!matchesAiToolsIndexPolicy("/ai-tools", index, "googlebot: noindex"));
  assert(!matchesAiToolsIndexPolicy("/ai-tools", index, "none"));
  for (const route of ["/ai-tools/chatgpt", "/ai-tools/compare", "/ai-tools/pricing", "/ai-tools/alternatives"]) {
    assert(matchesAiToolsIndexPolicy(route, noindex));
    assert(!matchesAiToolsIndexPolicy(route, index));
  }
  const origin = "https://decodista.com";
  const entry = "<loc>" + origin + "/ai-tools</loc>";
  assert(hasApprovedAiToolsSitemap(entry, origin));
  for (const extra of [entry, "<loc>" + origin + "/ai-tools/chatgpt</loc>", "<loc>" + origin + "/ai-tools?tool=chatgpt</loc>"]) assert(!hasApprovedAiToolsSitemap(entry + extra, origin));
  assert(!hasApprovedAiToolsSitemap("", origin));
});


test("Phase 3B reader-run guide pilot covers ten real profiles without changing indexing", async () => {
  const { AI_PROFILE_GUIDES, getAiProfileGuide } = await loadTs("lib/ai-tools-profile-guides.ts");
  const expected = ["chatgpt","claude","gemini","perplexity","notebooklm","github-copilot","canva","adobe-firefly","elevenlabs","midjourney"];
  assert.deepEqual(AI_PROFILE_GUIDES.map(guide => guide.slug), expected);
  assert.equal(new Set(AI_PROFILE_GUIDES.map(guide => guide.trial)).size, 10);
  const audit = await readFile(new URL("../docs/ai-tools-complete-audit.md", import.meta.url), "utf8");
  for (const guide of AI_PROFILE_GUIDES) {
    assert(findAiTool(guide.slug));
    assert(getAiProfileGuide(guide.slug));
    for (const key of ["heading", "fit", "trial", "criteria", "alternative"]) assert(guide[key].length > 20, guide.slug + " " + key);
    assert.equal(new URL(guide.sourceUrl).protocol, "https:");
    assert(audit.includes(guide.sourceUrl), guide.slug + " source must come from the dated audit");
  }
  assert.equal(getAiProfileGuide("not-a-real-tool"), undefined);
  const profile = await readFile(new URL("../app/ai-tools/[slug]/page.tsx", import.meta.url), "utf8");
  assert(profile.includes("robots: { index: false, follow: true }"));
  assert(profile.includes("not a test we have performed"));
});
