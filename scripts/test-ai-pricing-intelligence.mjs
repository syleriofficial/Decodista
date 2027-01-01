import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile } from "node:fs/promises";
import ts from "typescript";
const root = new URL("../", import.meta.url);
const source = await readFile(new URL("lib/ai-tools-pricing.ts", root), "utf8");
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const { AI_TOOL_PRICING, AI_PRICING_ACCESS_LABELS, AI_PRICING_BILLING_LABELS, matchesAiPricingFilter, getAiToolPricing, describeAiPricingBilling } = await import("data:text/javascript;base64," + Buffer.from(js).toString("base64"));

test("Every dated record has a single access classification and valid billing models", () => {
  assert.equal(AI_TOOL_PRICING.length, 100);
  assert.equal(new Set(AI_TOOL_PRICING.map(x => x.slug)).size, 100);
  for (const row of AI_TOOL_PRICING) {
    assert(Object.hasOwn(AI_PRICING_ACCESS_LABELS, row.access), row.slug);
    assert(row.billingModels.every(x => Object.hasOwn(AI_PRICING_BILLING_LABELS, x)), row.slug);
    assert.equal(new Set(row.billingModels).size, row.billingModels.length);
    if (row.accessSource) {
      assert(row.accessSource.url.startsWith("https://"));
      assert.match(row.accessSource.checkedOn, /^\d{4}-\d{2}-\d{2}$/);
      assert(row.accessSource.note.length > 0);
    }
  }
});
const list = filter => AI_TOOL_PRICING.filter(x => matchesAiPricingFilter(x, filter)).map(x => x.slug).sort();
test("Free access is not inferred from the word Free in plan names", () => {
  assert.equal(list("named-free").length, 76);
  for (const slug of ["gemini", "perplexity", "notebooklm", "make-ai-agents", "n8n", "dify", "napkin-ai", "replit", "removal-ai"]) assert(list("named-free").includes(slug));
  for (const slug of ["jasper", "notion-ai", "clickup-brain", "zapier", "midjourney", "claude-code", "luma-ai"]) assert(!list("named-free").includes(slug));
  assert.deepEqual(list("trial"), ["avoma", "beautiful-ai", "cleanvoice-ai", "clickup-brain", "coda-ai", "d-id", "gumloop", "hemingway-editor-plus", "jasper", "krisp", "motion", "notion-ai", "scite", "superhuman-email-assistant"]);
  assert.deepEqual(list("platform-restricted"), ["zapier"]);
  assert.deepEqual(list("unknown"), []);
});
test("Metered allowances, billing and restrictions are independent dimensions", () => {
  assert(list("allowance").includes("runway"));
  assert(list("usage").includes("runway"));
  assert(list("usage").includes("ideogram"));
  assert(list("bundle").includes("openai-codex"));
  assert(list("bundle").includes("notion-ai"));
  assert(!list("subscription").includes("deepseek"));
  assert.deepEqual(list("restrictions"), ["activepieces", "aiva", "elevenlabs", "explainpaper", "humata", "hyperwrite", "invideo-ai", "jenni-ai", "kapwing", "meetgeek", "mubert", "murf-ai", "napkin-ai", "opusclip", "photoroom", "pixelcut", "prezi", "reclaim-ai", "removal-ai", "scholarcy", "sembly-ai", "slidesai", "speechify-studio", "suno", "todoist-assist", "trevor-ai", "udio", "vidu"]);
  assert.equal(getAiToolPricing("chatgpt").restriction, undefined);
  assert.equal(describeAiPricingBilling(getAiToolPricing("deepseek")), "No paid billing model listed for this product");
  assert.equal(matchesAiPricingFilter(undefined, "named-free"), false);
});

test("Audio production billing distinguishes current Audo credits from subscriptions", () => {
  assert(list("named-free").includes("audo-ai"));
  assert(list("usage").includes("audo-ai"));
  assert(!list("subscription").includes("audo-ai"));
  assert(list("bundle").includes("adobe-podcast"));
  assert(list("trial").includes("cleanvoice-ai"));
});

test("Video editing export restrictions remain explicit", () => {
  assert(!list("restrictions").includes("clipchamp"));
  assert(list("restrictions").includes("kapwing"));
  assert(list("restrictions").includes("opusclip"));
  assert(list("bundle").includes("clipchamp"));
  assert(list("usage").includes("opusclip"));
});

test("Image editing plan restrictions stay explicit", () => {
  assert(list("restrictions").includes("removal-ai"));
  assert(list("restrictions").includes("pixelcut"));
  assert(list("named-free").includes("adobe-express"));
  assert(list("usage").includes("removal-ai"));
  assert.equal(getAiToolPricing("remove-bg"), undefined);
  assert.match(getAiToolPricing("removal-ai").caution, /commercial rights in writing/);
});

test("Presentation access distinguishes free credits and trials", () => {
  assert(list("trial").includes("beautiful-ai"));
  assert(list("named-free").includes("slidesai"));
  assert(list("named-free").includes("prezi"));
  assert(list("usage").includes("slidesai"));
});

test("Calendar planning access distinguishes free limits and paid trials", () => {
  assert(list("trial").includes("motion"));
  assert(list("named-free").includes("reclaim-ai"));
  assert(list("named-free").includes("trevor-ai"));
  assert(list("restrictions").includes("trevor-ai"));
});

test("Research readers distinguish document access and page limits", () => {
  for (const slug of ["scholarcy", "explainpaper", "humata"]) {
    assert(list("named-free").includes(slug));
    assert(list("restrictions").includes(slug));
  }
  assert(list("usage").includes("humata"));
});

test("Automation pricing separates free credits, trials and enterprise quotes", () => {
  assert(list("named-free").includes("activepieces"));
  assert(list("restrictions").includes("activepieces"));
  assert(list("usage").includes("activepieces"));
  assert(list("trial").includes("gumloop"));
  assert(!list("named-free").includes("gumloop"));
  assert(list("paid-listed").includes("relevance-ai"));
  assert(!list("named-free").includes("relevance-ai"));
});

test("Meeting assistants distinguish free recording quotas from trial and viewer seats", () => {
  for (const slug of ["meetgeek", "sembly-ai"]) {
    assert(list("named-free").includes(slug));
    assert(list("restrictions").includes(slug));
  }
  assert(list("usage").includes("meetgeek"));
  assert(list("trial").includes("avoma"));
  assert(!list("named-free").includes("avoma"));
});

test("Writing tool access distinguishes AI trials from limited free accounts", () => {
  assert(list("trial").includes("hemingway-editor-plus"));
  assert(!list("named-free").includes("hemingway-editor-plus"));
  for (const slug of ["hyperwrite", "jenni-ai"]) {
    assert(list("named-free").includes(slug));
    assert(list("restrictions").includes(slug));
    assert(list("allowance").includes(slug));
  }
});

test("Video access separates free credits from a watermarked avatar trial", () => {
  for (const slug of ["vidu", "invideo-ai"]) {
    assert(list("named-free").includes(slug));
    assert(list("restrictions").includes(slug));
    assert(list("usage").includes(slug));
  }
  assert(list("trial").includes("d-id"));
  assert(!list("named-free").includes("d-id"));
});

test("Productivity AI access separates finite trial, paid plans and limited recurring free access", () => {
  assert(list("trial").includes("coda-ai"));
  assert(list("usage").includes("coda-ai"));
  assert(list("paid-listed").includes("asana-ai"));
  assert(!list("named-free").includes("asana-ai"));
  assert(list("named-free").includes("todoist-assist"));
  assert(list("restrictions").includes("todoist-assist"));
});

test("Music and productivity access distinguishes limited free downloads, separate API charges and trials", () => {
  for (const slug of ["aiva", "mubert"]) {
    assert(list("named-free").includes(slug));
    assert(list("restrictions").includes(slug));
  }
  assert(list("paid-listed").includes("soundraw"));
  assert(list("paid-listed").includes("reflect"));
  assert(list("usage").includes("reflect"));
  assert(list("trial").includes("superhuman-email-assistant"));
  assert(!list("named-free").includes("superhuman-email-assistant"));
});

 test("Music license caveats distinguish platform monetization and ongoing subscription obligations", () => {
  const aiva = getAiToolPricing("aiva");
  assert(aiva.evidence.includes("YouTube, Twitch, TikTok and Instagram"));
  assert(aiva.caution.includes("Free is noncommercial") && aiva.caution.includes("Pro assigns copyrights"));
  assert(getAiToolPricing("mubert").evidence.includes("noncommercial (100 monthly generations and 50 downloads)"));
  const soundraw = getAiToolPricing("soundraw");
  assert(soundraw.caution.includes("active subscription"));
  assert(soundraw.caution.includes("Content ID is prohibited"));
});

test("Perplexity separates free search, included Computer usage and optional purchases", () => {
  const record = getAiToolPricing("perplexity");
  for (const filter of ["named-free", "subscription", "allowance", "usage"]) {
    assert(matchesAiPricingFilter(record, filter), filter);
  }
  assert.match(record.caution, /auto-refill/i);
  assert.match(record.accessSource.url, /11187416/);
  assert.match(record.pricingUrl, /11680686/);
});

test("ElevenLabs distinguishes speech rights after cancellation from music and beta terms", () => {
  const record = getAiToolPricing("elevenlabs");
  assert(matchesAiPricingFilter(record, "named-free"));
  assert.match(record.restriction, /Free text-to-speech.*noncommercial/i);
  assert.match(record.restriction, /paid voiceovers.*after the plan ends/i);
  assert.match(record.restriction, /music and beta/i);
  assert.equal(record.pricingUrl, "https://elevenlabs.io/pricing");
});
