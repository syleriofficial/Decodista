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

const { psPrices, psCost, psSample } = await import(dataUrl(transpile(await readFile(new URL("../lib/ps5-cost.ts", import.meta.url), "utf8"))));

test("PS5 calculator picks the cheaper digital sale on both consoles", () => {
  const {hardware} = psPrices.US;
  const games = psPrices.US.games.slice(0,6);
  const a = psCost("US", hardware, games);
  assert.equal(a.digital, "$699.57");
  assert.equal(a.disc, "$739.57");
  assert.equal(a.title, "Digital Edition saves $40");
  assert.equal(a.percent, 20);
  assert.match(a.later, /\$679\.98.*\$29\.99/);
  const tie = psCost("US", hardware, [...games,"40","0",""]);
  assert.equal(tie.title, "Both cost the same");
  assert.equal(tie.disc, tie.digital);
  assert.equal(tie.percent, 100);
});
test("PS5 calculator distinguishes missing discs, free discs and net resale", () => {
  const cost = (...games) => psCost("US", psPrices.US.hardware, games);
  assert.equal(cost("80","","").title,"Digital Edition saves $50");
  assert.equal(cost("80","0","").title,"Disc model saves $30");
  assert.equal(cost("80","75","45.01").title,"Disc model saves $0.01");
  assert.equal(cost("80","75","44.99").title,"Digital Edition saves $0.01");
  assert.equal(cost("30","40","").percent,0);
  assert.equal(cost("1000","0","").percent,100);
  assert.equal(cost("","","").digital,"$599.99");
});
test("UK and custom console price differences stay independent of the US sample", () => {
  const uk=psCost("UK",psPrices.UK.hardware,[]);
  assert.match(uk.later,/£589\.98.*£19\.99/);
  assert.deepEqual(Object.keys(psPrices), ["US", "UK"]);
  const tie = psCost("UK", psPrices.UK.hardware, Array(5).fill(["30","20",""]).flat());
  assert.equal(tie.title, "Both cost the same");
  assert.equal(tie.disc, "£669.99");
  assert.equal(psCost("UK", ["550","450",""], []).title, "Disc model saves £100");
  assert.equal(psCost("UK", ["550","450",""], []).later, "");
  assert.equal(psCost("UK",["450","450",""],[]).title,"Both cost the same");
  assert.equal(psCost("US",["0","79.99",""],Array(8).fill(["20","10",""]).flat()).title,"Disc model saves $0.01");
});
test("PS5 calculator rejects incomplete amounts, invalid resale and malformed entries", () => {
  for (const row of [["","34",""],["90","","1"],["99","30","60"],["1","2"],["1e9","",""],["-4","0","0"],["5.055","",""],["1,000","50",""]]) {
    assert.equal(psCost("US",psPrices.US.hardware,row).title,"Check the prices");
  }
  assert.equal(psCost("US",["","500",""],[]).title,"Check the prices");
});
test("PS5 article is a Gaming research comparison with an accessible calculator fallback", () => {
  const a=getArticle("ps5-disc-vs-digital");
  assert.equal(a.category,"reviews");
  assert.ok(["review-category:gaming","review-format:comparisons","review-format:research-based"].every(t=>a.tags.includes(t)));
  assert.ok(!a.tags.includes("review-format:hands-on"));
  assert.equal(a.content.filter(b=>b.type==="heading"&&b.id==="cost-calculator"&&b.level===2).length,1);
  assert.match(JSON.stringify(a.content),/work it out by hand/);
});
test("PS5 six-game costs accumulate once and match the linked price table", () => {
  const {hardware, games} = psPrices.US;
  const a = psCost("US", hardware, games);
  assert.equal(a.title, "Disc model saves $40.60");
  assert.deepEqual(a.timeline.map(x=>[x.digital,x.disc,x.lead]), [
    ["$699.57", "$739.57", "Digital by $40"],
    ["$836.15", "$804.55", "Disc by $31.60"],
    ["$915.13", "$874.53", "Disc by $40.60"],
  ]);
  assert.equal(a.timeline[2].digitalBar,100);
  assert.equal(a.timeline[2].disc,a.disc);
  assert.ok(Math.abs(a.timeline[0].discBar - 100*73957/91513)<1e-7);
  const table = getArticle("ps5-disc-vs-digital").content.filter(x=>x.type==="table")[1];
  assert.equal(table.rows.length,6);
  for (const [i,[name,download,used]] of psSample.entries()) {
    assert.ok(JSON.stringify(table.rows[i][0]).includes(name));
    assert.ok(JSON.stringify(table.rows[i][1]).includes("$"+download));
    assert.ok(JSON.stringify(table.rows[i][3]).includes("$"+used));
  }
});
test("PS5 totals survive removing sale titles and expose the price at which the choice changes", () => {
  const {hardware, games} = psPrices.US;
  const skip = indices => psCost("US", hardware, games.map((v,i)=>indices.includes(Math.floor(i/3)+1)?"":v));
  assert.equal(skip([4]).title,"Digital Edition saves $6");
  assert.equal(skip([2,5,6]).title,"Disc model saves $31.60");
  assert.equal(skip([1,3,4,5]).title,"Digital Edition saves $46");
  const custom = [...games];
  custom[9]="29.39";
  assert.equal(psCost("US", hardware, custom).title,"Disc model saves $3.40");
  custom[9]="25.99";
  assert.equal(psCost("US", hardware, custom).title,"Both cost the same");
  custom[9]="25.98";
  assert.equal(psCost("US", hardware, custom).title,"Digital Edition saves $0.01");
});
test("PS5 year three supports extra games, blanks, zero prices, and invalid input", () => {
  const game8 = [...Array(21).fill(""),"80","0",""];
  const uk=psCost("UK", psPrices.UK.hardware, game8);
  assert.deepEqual(uk.timeline.map(x=>x.lead),["Digital by £50","Digital by £50","Disc by £30"]);
  const zero=psCost("US",["0","0",""],[]);
  assert.ok(zero.timeline.every(x=>x.lead==="Tie" && x.digitalBar===0 && x.discBar===0));
  assert.deepEqual(psCost("US",["0","0",""],["10","5","11"]).timeline,[]);
});
