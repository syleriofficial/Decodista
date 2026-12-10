import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile } from "node:fs/promises";
import ts from "typescript";
async function loadTs(path) {
  const source = await readFile(new URL("../" + path, import.meta.url), "utf8");
  const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
  return import("data:text/javascript;base64," + Buffer.from(js).toString("base64"));
}
const { AI_TOOLS, getCategoryLabel } = await loadTs("lib/ai-tools.ts");
const { getAiToolPricing, matchesAiPricingFilter } = await loadTs("lib/ai-tools-pricing.ts");
const { createDirectoryIndex, searchDirectory, paginateDirectory, DIRECTORY_PAGE_SIZE } = await loadTs("lib/ai-tools-directory-search.ts");
const index = createDirectoryIndex(AI_TOOLS, getCategoryLabel);
const slugs = (query, sort = "relevance", eligible) => searchDirectory(index, query, sort, eligible).map(x => x.slug);
test("Name variants and lexical relevance work without a network request", () => {
  for (const query of ["GitHub-Copilot", "copilot github", "githubcopilot"]) assert.equal(slugs(query)[0], "github-copilot");
  assert.equal(slugs("chat gpt")[0], "chatgpt");
  assert.equal(slugs("notebook lm")[0], "notebooklm");
  assert.equal(slugs("windsurf")[0], "devin-desktop");
  assert.deepEqual(slugs("dubbing voice"), ["elevenlabs", "speechify-studio"]);
  assert.deepEqual(slugs("voiceovers"), ["elevenlabs", "murf-ai", "speechify-studio"]);
  assert.deepEqual(slugs("unlisted-example-12345"), []);
  assert.deepEqual(slugs("!!!"), []);
  assert.equal(slugs("")[0], "activepieces");
  assert.equal(slugs("", "name-desc")[0], "zapier");
  assert.equal(slugs("", "category")[0], "chatgpt");
});
test("Access, billing and categories intersect before pagination", () => {
  const eligible = tool => matchesAiPricingFilter(getAiToolPricing(tool.slug), "named-free") && matchesAiPricingFilter(getAiToolPricing(tool.slug), "restrictions");
  assert.equal(slugs("", "name", eligible).length, 28);
  assert.deepEqual(slugs("", "name", tool => eligible(tool) && tool.category === "audio"), ["aiva", "elevenlabs", "mubert", "murf-ai", "speechify-studio", "suno", "udio"]);
});
test("100 current records paginate without duplication or loss", () => {
  const items = searchDirectory(index, "", "relevance");
  assert.equal(DIRECTORY_PAGE_SIZE, 24);
  assert.equal(paginateDirectory(items, 1).items.length, 24);
  assert.equal(paginateDirectory(items, 2).items.length, 24);
  assert.equal(paginateDirectory(items, 3).items.length, 24);
  assert.equal(paginateDirectory(items, 4).items.length, 24);
  assert.equal(paginateDirectory(items, 5).items.length, 4);
  assert.deepEqual([1,2,3,4,5].flatMap(page => paginateDirectory(items, page).items), items);
  assert.equal(paginateDirectory(items, 999).page, 5);
  assert.equal(paginateDirectory(items.slice(0, 1), 999).page, 1);
  assert.equal(paginateDirectory([], 999).start, 0);
});
test("Synthetic 1,000-record catalog remains bounded to 24 cards per page", () => {
  const fixture = Array.from({length: 1000}, (_, i) => ({slug: "fixture-" + i, name: "Fixture " + String(i).padStart(4,"0"), provider: "QA fixture", category: "research", description: "Synthetic test record, not a real product", useCases: ["Research"]}));
  const result = searchDirectory(createDirectoryIndex(fixture, category => category), "research", "name");
  assert.equal(result.length, 1000);
  assert.equal(paginateDirectory(result, 1).totalPages, 42);
  const pages = Array.from({length: 42}, (_, i) => paginateDirectory(result, i + 1));
  assert(pages.every(page => page.items.length <= 24));
  assert.equal(new Set(pages.flatMap(page => page.items.map(tool => tool.slug))).size, 1000);
  assert.equal(pages.at(-1).items.length, 16);
});
