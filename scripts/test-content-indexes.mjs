import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile } from "node:fs/promises";
import ts from "typescript";
import { loadArticles } from "./content-loader.mjs";

const dataUrl = (code) => "data:text/javascript;base64," + Buffer.from(code).toString("base64");
const transpile = (source) => ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const source = await readFile(new URL("../lib/content.ts", import.meta.url), "utf8");
const siteUrl = dataUrl(transpile(await readFile(new URL("../lib/site.ts", import.meta.url), "utf8")));
const { TOPIC_HUBS } = await import(siteUrl);
const cmsUrl = dataUrl("export const cmsArticles = " + JSON.stringify(loadArticles(process.cwd()).articles));
const actual = await import(dataUrl(transpile(source)
  .replaceAll('"@/lib/site"', JSON.stringify(siteUrl))
  .replaceAll('"virtual:decodista-articles"', JSON.stringify(cmsUrl))));
const { articles, getArticle, getArticlesByTopic, getArticleTopicHubs, getRelatedArticles, formatDate } = actual;

// Independent direct-scan oracle for the pre-optimization behavior.
const order = (a, b) => b.publishedDate.localeCompare(a.publishedDate) ||
  (b.updatedDate ?? b.publishedDate).localeCompare(a.updatedDate ?? a.publishedDate);
function directTopic(topic) {
  const tags = new Set(topic.tags.map(tag => tag.toLowerCase()));
  return articles.filter(a => a.tags.some(tag => tags.has(tag.toLowerCase())));
}
function directHubs(article, limit) {
  const tags = new Set(article.tags.map(tag => tag.toLowerCase()));
  return TOPIC_HUBS.map(topic => ({
    topic,
    matchCount: topic.tags.filter(tag => tags.has(tag.toLowerCase())).length,
    articleCount: directTopic(topic).length,
  })).filter(x => x.matchCount > 0 && x.articleCount >= x.topic.minimumArticles)
    .sort((a, b) => b.matchCount - a.matchCount || b.articleCount - a.articleCount || a.topic.name.localeCompare(b.topic.name))
    .slice(0, Math.max(0, limit))
    .map(x => ({slug: x.topic.slug, name: x.topic.name, articleCount: x.articleCount}));
}
function directRelated(article, limit) {
  const manual = [...new Set(article.relatedArticleSlugs ?? [])]
    .filter(slug => slug !== article.slug)
    .map(slug => articles.find(a => a.slug === slug)).filter(Boolean);
  const excluded = new Set([article.slug, ...manual.map(a => a.slug)]);
  const tags = new Set(article.tags.map(tag => tag.toLowerCase()));
  const hubs = new Set(directHubs(article, TOPIC_HUBS.length).map(hub => hub.slug));
  const ranked = articles.filter(a => !excluded.has(a.slug)).map(candidate => {
    const contextScore = candidate.tags.filter(tag => tags.has(tag.toLowerCase())).length * 6 +
      directHubs(candidate, TOPIC_HUBS.length).filter(hub => hubs.has(hub.slug)).length * 3;
    return {candidate, contextScore, score: contextScore +
      (candidate.category === article.category ? 2 : 0) +
      (candidate.contentType === article.contentType ? 1 : 0)};
  }).filter(x => x.contextScore > 0).sort((a, b) => b.score - a.score || order(a.candidate, b.candidate));
  return [...manual, ...ranked.map(x => x.candidate)].slice(0, limit);
}
test("Indexed article and topic lookups match all published records", () => {
  assert(articles.length > 0);
  for (const article of articles) assert.equal(getArticle(article.slug), article);
  for (const slug of ["missing-article", "__proto__", "constructor"]) assert.equal(getArticle(slug), undefined);
  for (const topic of TOPIC_HUBS) {
    const expected = directTopic(topic);
    assert.deepEqual(getArticlesByTopic(topic.slug), expected);
    getArticlesByTopic(topic.slug).splice(0);
    assert.deepEqual(getArticlesByTopic(topic.slug), expected);
  }
});
test("Cached topic hubs and related article ordering preserve direct-scan results", () => {
  for (const article of articles) {
    for (const limit of [0, 1, 3, TOPIC_HUBS.length]) assert.deepEqual(getArticleTopicHubs(article, limit), directHubs(article, limit));
    const first = getArticleTopicHubs(article);
    if (first.length) first[0].name = "changed copy";
    assert.deepEqual(getArticleTopicHubs(article), directHubs(article, 3));
    for (const limit of [1, 3, 8]) assert.deepEqual(getRelatedArticles(article, limit), directRelated(article, limit));
  }
});
test("Reused UTC date formatter preserves published date labels", () => {
  for (const date of ["2024-02-29", "2026-01-01", "2026-12-31", ...articles.map(a => a.publishedDate)]) {
    const expected = new Intl.DateTimeFormat("en", {day:"numeric", month:"long", year:"numeric", timeZone:"UTC"}).format(new Date(date + "T00:00:00Z"));
    assert.equal(formatDate(date), expected);
  }
});

const calculator = await import(dataUrl(transpile(await readFile(new URL("../lib/phone-storage.ts", import.meta.url), "utf8"))));
const { storageEstimate, examples } = calculator;

test("Phone storage examples agree with both worked totals in the review", () => {
  assert.match(storageEstimate(examples.weekend).detail, /170GB peak use .* 190GB/);
  assert.match(storageEstimate(examples.travel).detail, /270GB peak use .* 290GB/);
  assert.match(storageEstimate(["150", "15", "5", "35", "0"]).title, /512GB/);
});
test("Phone storage estimate treats capacity boundaries and decimals consistently", () => {
  const answer = n => storageEstimate([n, "0", "1", "0", "0"]);
  assert.match(answer("256").title, /fits 256GB/);
  assert.match(answer("256.1").title, /Plan for 512GB/);
  assert.match(answer("256,1").title, /Plan for 512GB/);
  assert.match(answer("512").detail, /exactly/);
  assert.match(answer("512.1").title, /exceeds 512GB/);
  assert.equal(answer("9999").percent, 100);
  assert.equal(answer("0").percent, 0);
});
test("Phone storage never recommends a model with invalid inputs", () => {
  for (const v of ["", " ", "NaN", "-1", "Infinity", "1e2", "3.21", "256GB"]) {
    assert.equal(storageEstimate([v, "10", "3", "0", "0"]).title, "Check your entries");
  }
  for (const years of ["0", "2.5", "8"]) {
    assert.equal(storageEstimate(["100", "10", years, "0", "0"]).title, "Check your entries");
  }
});
test("The iPhone review retains its section anchors and compatible product IDs", () => {
  const item = getArticle("iphone-17-vs-17e-256gb-vs-512gb");
  assert.equal(item.category, "reviews");
  assert.ok(item.tags.includes("review-category:phones") && item.tags.includes("review-format:research-based"));
  assert.ok(!item.tags.includes("review-format:hands-on"));
  for (const id of ["phones-side-by-side", "storage-calculator", "battery-tests"]) {
    assert.equal(item.content.filter(b => b.type === "heading" && b.level === 2 && b.id === id).length, 1);
  }
  for (const id of ["apple-iphone-17-256gb", "apple-iphone-17-512gb", "apple-iphone-17e-256gb", "apple-iphone-17e-512gb"]) {
    assert.ok(item.commerceProductIds.includes(id));
  }
});
test("Phone comparison photos remain locally available as WebP", async () => {
  for (const name of ["iphone-17-rear", "iphone-17e-rear"]) {
    const bytes = await readFile(new URL("../public/images/editorial/" + name + ".webp", import.meta.url));
    assert.equal(bytes.toString("ascii", 8, 12), "WEBP");
    assert.ok(bytes.length > 1024);
  }
});
