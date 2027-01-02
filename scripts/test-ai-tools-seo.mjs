import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile } from "node:fs/promises";
import ts from "typescript";
import { readAiToolsSeoInventory, inspectAiToolsSeo, matchesAiToolsIndexPolicy, hasApprovedAiToolsSitemap, APPROVED_AI_TOOLS_ROUTES, GUIDED_AI_PROFILE_ROUTES, SEARCH_REVIEWED_AI_PROFILE_ROUTES } from "./ai-tools-seo-audit.mjs";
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

test("Phase 4A allows only twenty-three canonical AI Tools URLs, with explicit index and no header conflict", async () => {
  const { APPROVED_AI_PROFILE_SLUGS, isApprovedAiProfile } = await loadTs("lib/ai-tools-index-policy.ts");
  const expected = ["chatgpt","claude","gemini","perplexity","notebooklm","github-copilot","canva","adobe-firefly","elevenlabs","midjourney","deepl","notion-ai","elicit","consensus","gamma","descript","languagetool","adobe-podcast","clipchamp","n8n"];
  assert.deepEqual(APPROVED_AI_PROFILE_SLUGS, expected);
  assert.equal(new Set(APPROVED_AI_PROFILE_SLUGS).size, 20);
  assert.deepEqual(APPROVED_AI_TOOLS_ROUTES, ["/ai-tools", "/ai-tools/pricing", "/ai-tools/alternatives", ...expected.map(slug => "/ai-tools/" + slug)]);
  const index = {index: true, noindex: false};
  const noindex = {index: false, noindex: true};
  const inventory = await readAiToolsSeoInventory();
  assert.equal(inventory.filter(route => APPROVED_AI_TOOLS_ROUTES.includes(route)).length, 23);
  assert.equal(inventory.filter(route => !APPROVED_AI_TOOLS_ROUTES.includes(route)).length, 81);
  for (const route of inventory) {
    const allowed = APPROVED_AI_TOOLS_ROUTES.includes(route);
    assert.equal(matchesAiToolsIndexPolicy(route, index), allowed, route);
    assert.equal(matchesAiToolsIndexPolicy(route, noindex), !allowed, route);
    assert(!matchesAiToolsIndexPolicy(route, index, "googlebot: noindex"), route);
    assert(!matchesAiToolsIndexPolicy(route, index, "none"), route);
  }
  for (const tool of AI_TOOLS) assert.equal(isApprovedAiProfile(tool.slug), expected.includes(tool.slug));
  for (const slug of ["constructor","__proto__","remove-bg","not-a-real-tool","compare","pricing","alternatives"]) assert(!isApprovedAiProfile(slug));
  const origin = "https://decodista.com";
  const entries = APPROVED_AI_TOOLS_ROUTES.map(route => "<loc>" + origin + route + "</loc>");
  assert(hasApprovedAiToolsSitemap(entries.join(""), origin));
  for (const entry of entries) assert(!hasApprovedAiToolsSitemap(entries.filter(x => x !== entry).join(""), origin));
  for (const extra of [entries[0], ...["/ai-tools/runway","/ai-tools/compare","/ai-tools/alternatives?tool=claude","/ai-tools/alternatives?job=writing","/ai-tools/pricing?ref=foo","/ai-tools?tool=chatgpt","/ai-tools/chatgpt?ref=foo"].map(route => "<loc>" + origin + route + "</loc>")]) assert(!hasApprovedAiToolsSitemap(entries.join("") + extra, origin));
});

test("Phase 3O guided profiles have distinct reader-run guides and audited sources", async () => {
  const { AI_PROFILE_GUIDES, getAiProfileGuide } = await loadTs("lib/ai-tools-profile-guides.ts");
  const expected = ["chatgpt","claude","gemini","perplexity","notebooklm","github-copilot","canva","adobe-firefly","elevenlabs","midjourney"];
  const newSlugs = ["runway","otter-ai","lovable","bolt","replit","gamma","descript","deepl","grammarly","notion-ai","elicit","consensus","researchrabbit","fireflies-ai","heygen","synthesia","photoroom","ideogram","zapier","make-ai-agents","pika","leonardo-ai","murf-ai","speechify-studio","microsoft-copilot","grok","deepseek","mistral-vibe","openai-codex","claude-code","cursor","v0","kiro","devin-desktop","scite","jasper","luma-ai","clickup-brain","n8n","dify","wordtune","languagetool","prowritingaid","hemingway-editor-plus","quillbot","jenni-ai","napkin-ai","beautiful-ai","slidesai","motion","scispace","fathom","krisp","tldv","adobe-podcast","audo-ai","cleanvoice-ai","clipchamp","kapwing","opusclip","removal-ai","pixelcut","adobe-express","prezi","reclaim-ai","trevor-ai","scholarcy","explainpaper","humata","activepieces","gumloop","relevance-ai","meetgeek","sembly-ai","avoma","hyperwrite","vidu","invideo-ai","d-id","coda-ai","suno","udio","meta-ai","asana-ai","todoist-assist","aiva","mubert","soundraw","reflect","superhuman-email-assistant"];
  const { isApprovedAiProfile } = await loadTs("lib/ai-tools-index-policy.ts");
  for (const slug of newSlugs) {
    assert.equal(isApprovedAiProfile(slug), SEARCH_REVIEWED_AI_PROFILE_ROUTES.includes("/ai-tools/" + slug));
    assert.equal(APPROVED_AI_TOOLS_ROUTES.includes("/ai-tools/" + slug), SEARCH_REVIEWED_AI_PROFILE_ROUTES.includes("/ai-tools/" + slug));
    assert.equal(getAiProfileGuide(slug)?.sourceUrl, AI_TOOL_EVIDENCE.find(row => row.slug === slug)?.sourceUrl);
  }
  const allSlugs = [...expected, ...newSlugs];
  assert.deepEqual(AI_PROFILE_GUIDES.map(guide => guide.slug), allSlugs);
  assert.equal(allSlugs.length, 100);
  assert.equal(new Set(allSlugs).size, 100);
  assert.deepEqual([...allSlugs].sort(), AI_TOOLS.map(tool => tool.slug).sort(), "Every catalog tool must have exactly one guide");
  assert.deepEqual(GUIDED_AI_PROFILE_ROUTES, allSlugs.map(slug => "/ai-tools/" + slug));
  for (const key of ["heading", "fit", "trial", "criteria", "alternative"]) {
    assert.equal(new Set(AI_PROFILE_GUIDES.map(guide => guide[key])).size, 100, "Guides must have distinct " + key);
  }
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
  assert(profile.includes("index: isApprovedAiProfile(tool.slug) && Boolean(getAiProfileGuide(tool.slug))"));
  const sitemap = await readFile(new URL("../app/sitemap.ts", import.meta.url), "utf8");
  assert(sitemap.includes("AI_TOOLS.filter(tool => isApprovedAiProfile(tool.slug) && Boolean(getAiProfileGuide(tool.slug)))"));
  assert(profile.includes("not a test we have performed"));
});


test("Phase 4A search-reviewed profiles have independent scoped metadata, plan checks and audited source records", async () => {
  const { AI_PROFILE_SEARCH_REVIEWS, getAiProfileSearchReview, isApprovedAiProfile } = await loadTs("lib/ai-tools-index-policy.ts");
  const { getAiProfileGuide } = await loadTs("lib/ai-tools-profile-guides.ts");
  const expected = ["deepl","notion-ai","elicit","consensus","gamma","descript","languagetool","adobe-podcast","clipchamp","n8n"];
  assert.deepEqual(AI_PROFILE_SEARCH_REVIEWS.map(row => row.slug), expected);
  assert.deepEqual(SEARCH_REVIEWED_AI_PROFILE_ROUTES, expected.map(slug => "/ai-tools/" + slug));
  const audit = await readFile(new URL("../docs/ai-tools-complete-audit.md", import.meta.url), "utf8");
  for (const key of ["title", "description", "planCheck"]) assert.equal(new Set(AI_PROFILE_SEARCH_REVIEWS.map(row => row[key])).size, expected.length);
  for (const tool of AI_TOOLS) {
    const review = getAiProfileSearchReview(tool.slug);
    assert.equal(Boolean(review), expected.includes(tool.slug));
    if (!review) continue;
    assert(isApprovedAiProfile(tool.slug));
    assert(review.title.startsWith(tool.name) || review.title.toLowerCase().startsWith(tool.name.toLowerCase()));
    assert(review.title.length <= 70 && review.description.length >= 90 && review.description.length <= 180);
    assert(review.planCheck.length >= 100);
    const guide = getAiProfileGuide(tool.slug);
    const evidence = AI_TOOL_EVIDENCE.find(row => row.slug === tool.slug);
    const pricing = AI_TOOL_PRICING.find(row => row.slug === tool.slug);
    assert(guide && evidence && pricing);
    assert.equal(guide.sourceUrl, evidence.sourceUrl);
    assert(audit.includes(evidence.sourceUrl) && audit.includes(pricing.pricingUrl));
  }
  assert.equal(getAiProfileSearchReview("not-a-real-tool"), undefined);
  const profile = await readFile(new URL("../app/ai-tools/[slug]/page.tsx", import.meta.url), "utf8");
  assert(profile.includes('searchReview?.title') && profile.includes('searchReview?.description') && profile.includes('searchReview.planCheck'));
  assert(profile.includes('id="profile-plan-check-title"') && profile.includes('href={pricing.pricingUrl}'));
});

test("Midjourney privacy guidance preserves its index-approved profile and dated plan source", async () => {
  const profile = await readFile(new URL("../app/ai-tools/[slug]/page.tsx", import.meta.url), "utf8");
  const privacy = await readFile(new URL("../app/ai-tools/[slug]/midjourney-privacy.tsx", import.meta.url), "utf8");
  assert(profile.includes('tool.slug === "midjourney" && <MidjourneyPrivacy />'));
  assert(profile.includes('tool.slug === "midjourney" ? midjourneyPrivacyMetadata : undefined'));
  assert(profile.includes('href="#midjourney-image-privacy"'));
  assert(privacy.includes('id="midjourney-image-privacy"'));
  assert(privacy.includes('href="/ai-tools/pricing#plan-midjourney"'));
  assert(privacy.includes('32019750070669-Stealth-Mode'));
  assert(privacy.includes('has not tested these controls in a paid account'));
  const price = AI_TOOL_PRICING.find(row => row.slug === "midjourney");
  const evidence = AI_TOOL_EVIDENCE.find(row => row.slug === "midjourney");
  assert.equal(price.checkedOn, "2027-01-02");
  assert.equal(evidence.checkedOn, price.checkedOn);
  assert(price.caution.includes("older public images manually"));
  assert(findAiTool("midjourney").practicalNote.includes("earlier public work stays public"));
});

test("Gamma export and watermark guide preserves the approved profile and separate source evidence", async () => {
  const profile = await readFile(new URL("../app/ai-tools/[slug]/page.tsx", import.meta.url), "utf8");
  const exportGuide = await readFile(new URL("../app/ai-tools/[slug]/gamma-export.tsx", import.meta.url), "utf8");
  const { getAiProfileSearchReview, isApprovedAiProfile } = await loadTs("lib/ai-tools-index-policy.ts");
  const { getAiProfileGuide } = await loadTs("lib/ai-tools-profile-guides.ts");
  assert(isApprovedAiProfile("gamma"));
  assert.equal(getAiProfileSearchReview("gamma").title, "Gamma AI Presentations: PowerPoint Export & Watermark Fixes");
  assert(profile.includes('tool.slug === "gamma" && <GammaExport />'));
  assert(profile.includes('href="#gamma-export"') && profile.includes('href="#gamma-watermark"'));
  assert(exportGuide.includes('id="gamma-export"') && exportGuide.includes('id="gamma-watermark"'));
  assert(exportGuide.includes('href="/ai-tools/pricing#plan-gamma"'));
  assert(exportGuide.includes("8022861-what-s-the-easiest-way-to-export-my-gamma"));
  assert(exportGuide.includes("11047226-how-do-collaboration-and-sharing-settings-work-in-gamma"));
  assert(exportGuide.includes("Decodista has not tested exports in a signed-in Gamma workspace."));
  const evidence = AI_TOOL_EVIDENCE.find(row => row.slug === "gamma");
  const price = AI_TOOL_PRICING.find(row => row.slug === "gamma");
  assert.equal(evidence.sourceUrl, getAiProfileGuide("gamma").sourceUrl);
  assert.equal(evidence.checkedOn, "2027-01-02");
  assert.equal(price.checkedOn, evidence.checkedOn);
  assert.equal(price.access, "free");
  assert(price.caution.includes("An upgrade will not change old downloads"));
});
