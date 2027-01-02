import { icloudGuideMetadata } from "./icloud-guide-contract.mjs";
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { readAiToolsSeoInventory, inspectAiToolsSeo, matchesAiToolsIndexPolicy, hasApprovedAiToolsSitemap, isApprovedAiToolsRoute, GUIDED_AI_PROFILE_ROUTES, SEARCH_REVIEWED_AI_PROFILE_ROUTES } from "./ai-tools-seo-audit.mjs";

// Network-only checks against the PUBLIC production deployment.
// No Cloudflare credentials; no changes to the live site.
const base = process.env.DECODISTA_PRODUCTION_URL ?? "https://decodista.com";
const out = process.env.DECODISTA_PRODUCTION_AUDIT_DIR ?? "artifacts/production-qa";
await mkdir(out, { recursive: true });

async function inspect(path) {
  const url = new URL(path, base).toString();
  const response = await fetch(url, {
    headers: { accept: path.endsWith(".xml") ? "application/xml,text/xml,*/*" : path.endsWith(".txt") ? "text/plain,*/*" : "text/html,*/*" },
    signal: AbortSignal.timeout(20000),
  });
  const body = await response.text();
  return {
    url, status: response.status, body,
    headers: {
      cacheControl: response.headers.get("cache-control"),
      cfCacheStatus: response.headers.get("cf-cache-status"),
      cfRay: response.headers.get("cf-ray"),
      contentType: response.headers.get("content-type"),
      xContentTypeOptions: response.headers.get("x-content-type-options"),
      xRobotsTag: response.headers.get("x-robots-tag"),
      strictTransportSecurity: response.headers.get("strict-transport-security"),
    },
  };
}

const checks = [];
const snapshots = {};
function check(name, condition, details) {
  checks.push({ name, status: condition ? "passed" : "failed", details });
}
// Verify the actual production runtime carries trusted Cloudflare market metadata.
try {
  const endpoint = new URL("/api/commerce/market", base);
  const response = await fetch(endpoint, { cache: "no-store", signal: AbortSignal.timeout(20000) });
  const data = await response.json();
  check("Commerce market runtime metadata", response.ok && typeof data.market === "string" && /^[A-Z]{2}$/.test(data.market) && Object.keys(data).length === 1,
    "A supported market must be detected from the production QA runner; no other location data is returned");
  check("Commerce market response is private and uncached",
    /private/i.test(response.headers.get("cache-control") ?? "") && /no-store/i.test(response.headers.get("cache-control") ?? "") &&
    !/^(HIT|STALE|UPDATING|REVALIDATED)$/i.test(response.headers.get("cf-cache-status") ?? ""), "No shared cache for country-specific data");
  const spoof = data.market === "GB" ? "US" : "GB";
  const altered = await fetch(endpoint, { cache: "no-store", headers: { "CF-IPCountry": spoof }, signal: AbortSignal.timeout(20000) });
  const alteredData = await altered.json();
  check("Commerce market ignores client country header", altered.ok && alteredData.market === data.market, "Same runner must retain the trusted runtime market");
  const unknown = await fetch(new URL("/api/commerce?article=nonexistent-commerce-audit-article", base), { signal: AbortSignal.timeout(20000) });
  check("Commerce missing article does not expose offers", unknown.status === 404 && (await unknown.json()).error === "Not found", "Unknown article returns JSON 404");
} catch (error) {
  check("Commerce production runtime verification", false, String(error));
}
// Verify the exact binary asset, not an HTML error or redirect.
try {
  const response = await fetch(new URL("/favicon.ico", base), { signal: AbortSignal.timeout(20000), redirect: "manual" });
  const bytes = Buffer.from(await response.arrayBuffer());
  check("Legacy favicon is a public static ICO", response.status === 200 &&
    /image\/(?:x-icon|vnd\.microsoft\.icon)/i.test(response.headers.get("content-type") ?? "") &&
    bytes.length > 38 && bytes.readUInt16LE(0) === 0 && bytes.readUInt16LE(2) === 1 &&
    bytes.readUInt16LE(4) === 2 && response.headers.get("x-content-type-options") === "nosniff",
    "HTTP " + response.status + "; valid two-size icon and static security header");
} catch (error) {
  check("Legacy favicon is a public static ICO", false, String(error));
}
// Raw private prerender artifacts must never be served directly.
try {
  const privateCache = await inspect("/_vinext/static-cache/index.json");
  check("Private prerender cache is inaccessible", [403, 404].includes(privateCache.status), "HTTP " + privateCache.status);
} catch (error) {
  check("Private prerender cache is inaccessible", false, String(error));
}
const articlePath = "/articles/gmail-not-receiving-emails-google-storage-full";
const chromeExperimentPath = "/articles/chrome-enhanced-protection-vs-standard-protection";
const icloudExperimentPath = "/articles/" + icloudGuideMetadata.slug;
const currentSections = ["/ai", "/how-to", "/security", "/digital-life"];
const editorialSections = ["/reviews", "/science", "/apps-software"];
const primaryNavigation = ["/ai-tools","/how-to","/reviews","/apps-software","/security","/latest"];
const seoInventory = await readAiToolsSeoInventory();
const aiToolsDiscoveryRoutes = ["/ai-tools/pricing", "/ai-tools/alternatives", "/ai-tools/alternatives?tool=claude", "/ai-tools/alternatives?tool=perplexity", "/ai-tools/alternatives?job=writing", "/ai-tools/alternatives?tool=claude&job=coding-assistance", "/ai-tools/alternatives?ref=test"];
const removedEditorialRoutes = [
  "/tech-news", "/weekly", "/weekly/2026-11-01", "/weekly/2026-11-11", "/weekly/2026-11-16", "/weekly/2026-11-22", "/articles/apple-removes-talkie-app-store-child-safety",
  "/ai-tools/guides", "/ai-tools/guides/chatgpt-vs-claude",
  "/ai-tools/guides/cursor-vs-github-copilot",
  "/ai-tools/guides/perplexity-vs-gemini-notebook",
  "/ai-tools/guides/chatgpt-vs-gemini-for-research",
  "/ai-tools/workflows/compare-two-pdfs-with-ai",
  "/ai-tools/samples/library-hours-notice-v1.txt",
  "/ai-tools/samples/library-hours-notice-v2.txt",
];
const requiredPaths = ["/ai-tools/compare/server", "/ai-tools/compare/server?first=lovable&second=bolt", "/ai-tools/compare/server?first=cleanvoice-ai&second=elevenlabs", "/ai-tools/compare?first=cleanvoice-ai&second=elevenlabs","/ai-tools/compare?first=lovable&second=bolt","/", ...currentSections, ...editorialSections, "/ai-tools", "/ai-tools/compare", "/ai-tools/chatgpt", "/ai-tools/lovable", "/ai-tools/bolt", "/ai-tools/replit", "/ai-tools/gamma", "/ai-tools/elicit", "/ai-tools/consensus", "/ai-tools/pika", "/ai-tools/descript", "/ai-tools/leonardo-ai", "/ai-tools/ideogram", "/ai-tools/murf-ai", "/ai-tools/speechify-studio", "/ai-tools/suno", "/ai-tools/udio", "/ai-tools/microsoft-copilot", "/ai-tools/grok", "/ai-tools/deepseek", "/ai-tools/mistral-vibe", "/ai-tools/meta-ai", "/ai-tools/openai-codex", "/ai-tools/claude-code", "/ai-tools/devin-desktop", "/ai-tools/v0", "/ai-tools/kiro", "/ai-tools/grammarly", "/ai-tools/deepl", "/ai-tools/quillbot", "/ai-tools/jasper", "/ai-tools/notion-ai", "/ai-tools/otter-ai", "/ai-tools/fireflies-ai", "/ai-tools/heygen", "/ai-tools/synthesia", "/ai-tools/luma-ai", "/ai-tools/photoroom", "/ai-tools/clickup-brain", "/ai-tools/zapier", "/ai-tools/make-ai-agents", ...aiToolsDiscoveryRoutes, "/entertainment", "/latest", "/search", "/search?q=Google%20Photos&q=ignored", "/about", "/review-methodology", articlePath, chromeExperimentPath, icloudExperimentPath, "/robots.txt", "/sitemap.xml", "/rss.xml"];
for (const path of new Set([...requiredPaths, ...seoInventory])) {
  try {
    const result = await inspect(path);
    snapshots[path] = result;
    check("GET " + path, result.status === 200, "HTTP " + result.status);
  } catch (error) {
    check("GET " + path, false, String(error));
  }
}

for (const path of ["/", "/how-to", "/latest", "/search", "/about", "/review-methodology", articlePath]) {
  const html = snapshots[path]?.body ?? "";
  if (!html) continue;
  // Limit the check to the header's nav: the footer may contain repeated links.
  const nav = html.match(/<nav\b[^>]*id="site-navigation"[^>]*>[\s\S]*?<\/nav>/)?.[0] ?? "";
  const links = [...nav.matchAll(/<a\b[^>]*href="(\/[^"]+)"/g)].map((match) => match[1]);
  check(path + " six-section primary nav order",
    JSON.stringify(links) === JSON.stringify(primaryNavigation),
    "Primary navigation must match all six approved sections");
  check(path + " retired sections excluded from primary navigation",
    !["/tech-news", "/weekly", "/entertainment", "/science", "/ai", "/digital-life"].some((dest) => links.includes(dest)),
    "Retired and secondary archives must not appear in primary navigation");
  check(path + " removed More menu stays removed",
    !nav.includes("more-menu") && !nav.includes("more-panel"),
    "The removed More dropdown must not be rendered");
  check(path + " no duplicate navigation links",
    new Set(links).size === links.length,
    "Navigation should not duplicate links");
  const footer = html.match(/<footer\b[^>]*class="site-footer"[^>]*>[\s\S]*?<\/footer>/)?.[0] ?? "";
  check(path + " approved links in footer", primaryNavigation.every((dest) => footer.includes('href="' + dest + '"')) && ["/science", "/ai", "/digital-life"].every(dest => footer.includes('href="' + dest + '"')) && !footer.includes('href="/weekly"') && !footer.includes('href="/tech-news"'), "Footer must reflect approved navigation");
  check(path + " paused Entertainment not promoted in footer",
    !footer.includes('href="/entertainment"'),
    "Entertainment retains its archive URL but is not promoted");

  // For vinext async generateMetadata, tags in a hidden body outlet can pass
  // simple string checks while failing search/social crawlers and Lighthouse.
  const head = html.split("</head>", 1)[0];
  const metaTags = [...head.matchAll(/<meta\b[^>]*>/g)].map(match => match[0]);
  const linkTags = [...head.matchAll(/<link\b[^>]*>/g)].map(match => match[0]);
  const description = metaTags.find(tag => /\bname=["']description["']/.test(tag));
  const canonical = linkTags.find(tag => /\brel=["']canonical["']/.test(tag));
  check(path + " description in head", Boolean(description && /\bcontent=["'][^"']{30,}["']/.test(description)), "SEO description must be present in <head>");
  check(path + " canonical in head", Boolean(canonical && canonical.includes(path === "/" ? base : path)), "Canonical URL must be present in <head>");
}


for (const [source, destination] of [["/guides", "/how-to"], ["/apps", "/apps-software"]]) {
  try {
    const response = await fetch(new URL(source, base), { redirect: "manual", signal: AbortSignal.timeout(20000) });
    const location = response.headers.get("location");
    check("Legacy category redirect " + source,
      [301, 308].includes(response.status) && Boolean(location) && new URL(location, base).href === new URL(destination, base).href && snapshots[destination]?.status === 200,
      "Permanent single-hop redirect to " + destination + "; HTTP " + response.status + "; location: " + location);
    await response.body?.cancel();
  } catch (error) { check("Legacy category redirect " + source, false, String(error)); }
}
for (const route of removedEditorialRoutes) {
  try {
    const result = await inspect(route);
    check("Removed editorial route " + route, result.status === 404 || result.status === 410,
      "Expected 404 or 410 after deliberate removal; HTTP " + result.status);
  } catch (error) {
    check("Removed editorial route " + route, false, String(error));
  }
}
for (const route of ["/", "/ai", "/ai-tools", "/ai-tools/compare", "/ai-tools/chatgpt"]) {
  const html = snapshots[route]?.body ?? "";
  check("No obsolete AI Tools editorial links on " + route,
    !html.includes('href="/ai-tools/guides') && !html.includes('href="/ai-tools/workflows'),
    "Navigation must point to interactive product features, not removed articles");
}
const seoTitles = new Set();
for (const path of seoInventory) {
  const html = snapshots[path]?.body ?? "";
  const seo = inspectAiToolsSeo(html, new URL(path, base).toString());
  check(path + " rendered SEO contract", seo.canonical && matchesAiToolsIndexPolicy(path, seo, snapshots[path]?.headers?.xRobotsTag ?? "") && seo.title && seo.description && seo.breadcrumb && !seoTitles.has(seo.titleText),
    JSON.stringify(seo));
  if (path !== "/ai-tools") {
    check(path + " decision guide boundary", html.includes('id="profile-decision-title"') === GUIDED_AI_PROFILE_ROUTES.includes(path), "Only guided profiles should render the decision exercise");
    check(path + " editorial plan-check boundary", html.includes('id="profile-plan-check-title"') === SEARCH_REVIEWED_AI_PROFILE_ROUTES.includes(path), "Only the reviewed cohort should render the scoped plan check");
  }
  seoTitles.add(seo.titleText);
}
for (const path of ["/ai-tools/compare?first=lovable&second=bolt", "/ai-tools/alternatives?tool=claude", "/ai-tools/alternatives?job=writing", "/ai-tools/alternatives?tool=claude&job=coding-assistance", "/ai-tools/alternatives?ref=test"]) {
  const seo = inspectAiToolsSeo(snapshots[path]?.body ?? "", new URL(path.split("?")[0], base).toString());
  check(path + " parameterized SEO contract", seo.canonical && seo.noindex, JSON.stringify(seo));
}

const smartFinderHtml = snapshots["/ai-tools"]?.body ?? "";
check("Smart Finder 3.0 source-linked, private task input is deployed",
  smartFinderHtml.includes("Smart Finder 3.0") &&
  smartFinderHtml.includes('id="ai-smart-finder-input"') &&
  smartFinderHtml.includes("Build a website without coding") &&
  smartFinderHtml.includes("Create an original song") &&
  smartFinderHtml.includes("Edit a podcast transcript") &&
  smartFinderHtml.includes("no API call") &&
  smartFinderHtml.includes("No sign-up, paid placement") === false,
  "Smart Finder must render the local-only input and honest disclosure without publishing articles");
for (const path of ["/ai-tools/compare", "/ai-tools/compare?first=lovable&second=bolt", "/ai-tools/compare?first=cleanvoice-ai&second=elevenlabs"]) {
  const html = snapshots[path]?.body ?? "";
  check("Local comparison shell " + path, html.includes('data-compare-shell="local-v1"') && html.includes('href="/ai-tools/compare/server"') && !html.includes('data-compare-ready="true"'), "Query-independent HTML shell with explicit server fallback");
}
check("Comparison fallback canonical and noindex", inspectAiToolsSeo(snapshots["/ai-tools/compare/server"]?.body ?? "", new URL("/ai-tools/compare", base).toString()).canonical &&
  inspectAiToolsSeo(snapshots["/ai-tools/compare/server"]?.body ?? "", new URL("/ai-tools/compare", base).toString()).noindex, "Server fallback must not create an indexable duplicate");
const comparisonHtml = snapshots["/ai-tools/compare/server"]?.body ?? "";
check("AI Tools comparison renders dated decision evidence and explicit unknowns",
  comparisonHtml.includes("Compare usage, rights, exports and privacy") &&
  comparisonHtml.includes("Not assessed for this dimension") &&
  comparisonHtml.includes("Missing evidence is not a negative finding") &&
  comparisonHtml.includes("Swap tools"),
  "Decision comparison must disclose source scope and unknowns without ranking providers");
check("AI Tools comparison renders conservative task overlap",
  comparisonHtml.includes("Where the listed workflows overlap") &&
  comparisonHtml.includes("Shared listed tasks") &&
  comparisonHtml.includes("Not listed here") &&
  comparisonHtml.includes("not mean a missing feature") &&
  comparisonHtml.includes("ai-tools-workflow-table") &&
  !comparisonHtml.includes("Overall winner"),
  "Task overlap must stay descriptive rather than ranking or claiming absent features");

const appBuilderHtml = snapshots["/ai-tools/compare/server?first=lovable&second=bolt"]?.body ?? "";
check("AI Tools app builder comparison shows source-led cost drivers",
  appBuilderHtml.includes("Compare how you actually pay.") &&
  appBuilderHtml.includes('data-cost-tool="lovable"') &&
  appBuilderHtml.includes('data-cost-tool="bolt"') &&
  appBuilderHtml.includes("https://lovable.dev/pricing") &&
  appBuilderHtml.includes("https://bolt.new/pricing") &&
  appBuilderHtml.includes("token is not equivalent to a credit") &&
  !appBuilderHtml.includes("Overall winner"),
  "Pair-specific cost comparison must be present and must not claim a winner");
const pricingHtml = snapshots["/ai-tools/pricing"]?.body ?? "";
const alternativesHtml = snapshots["/ai-tools/alternatives?tool=claude"]?.body ?? "";
// This HTTP check runs before dependency installation, so read the ledger's
// top-level records using a strict source format and fail closed on drift.
const pricingSource = await readFile(new URL("../lib/ai-tools-pricing.ts", import.meta.url), "utf8");
const pricingRecords = [...pricingSource.matchAll(/^  \{\s*\n    slug: "([a-z0-9-]+)",[\s\S]*?^  \},?$/gm)].map(match => ({
  slug: match[1],
  checkedOn: match[0].match(/^    checkedOn: "(\d{4}-\d{2}-\d{2})",$/m)?.[1],
  pricingUrl: match[0].match(/^    pricingUrl: "(https:\/\/[^"]+)",$/m)?.[1],
}));
const pricingCards = [...pricingHtml.matchAll(/<article\b[^>]*class="ai-tools-price-card"[^>]*>[\s\S]*?<\/article>/g)].map(match => match[0]);
const pricingMismatches = pricingRecords.filter(record => {
  const cards = pricingCards.filter(card => card.split(">", 1)[0].includes('id="plan-' + record.slug + '"'));
  if (cards.length !== 1 || !record.checkedOn || !record.pricingUrl) return true;
  // HTML attribute names are case-insensitive; Vinext emits dateTime in raw SSR.
  const date = cards[0].match(/<p class="ai-tools-price-reviewed">[\s\S]*?<time\b[^>]*datetime="([^"]+)"[^>]*>/i)?.[1];
  const href = 'href="' + record.pricingUrl.replaceAll("&", "&amp;").replaceAll('"', "&quot;") + '"';
  const actions = cards[0].match(/<div class="ai-tools-price-actions">[\s\S]*?<\/div>/)?.[0] ?? "";
  return date !== record.checkedOn || !actions.includes(href);
}).map(record => record.slug);
check("AI Tools pricing includes one hundred dated provider sources",
  pricingHtml.includes("US$20") &&
  pricingRecords.length === 100 &&
  new Set(pricingRecords.map(record => record.slug)).size === 100 &&
  pricingCards.length === 100 &&
  pricingMismatches.length === 0,
  "Every dated provider card must match its ledger slug, review date and official pricing URL; mismatches: " + (pricingMismatches.join(", ") || "none"));
check("AI Tools alternatives explains task overlap with dated evidence",
  alternativesHtml.includes('id="ai-alternative-matched-title"') &&
  alternativesHtml.includes("Shared work in the current directory") &&
  alternativesHtml.includes("ai-tools-alternative-match-card") &&
  alternativesHtml.includes("ChatGPT") &&
  alternativesHtml.includes("Gemini") &&
  alternativesHtml.includes("Provider information checked") &&
  alternativesHtml.includes("Official source") &&
  !alternativesHtml.includes("AI Tools winner"),
  "Claude alternatives must show documented tasks and official evidence without a ranking");

const perplexityHtml = snapshots["/ai-tools/alternatives?tool=perplexity"]?.body ?? "";
const crossCards = [...perplexityHtml.matchAll(/<article\b[^>]*class="[^"]*ai-tools-alternative-cross-card[^"]*"[^>]*>[\s\S]*?<\/article>/g)].map(match => match[0]);
check("Perplexity shows two separate cross-category alternatives",
  perplexityHtml.includes('id="other-category-title"') &&
  crossCards.length === 2 &&
  ["microsoft-copilot", "mistral-vibe"].every(slug =>
    crossCards.some(card => card.includes('href="/ai-tools/' + slug + '"') && card.includes("Official source"))),
  "Both web research matches must have their own profile link and official evidence");

for (const section of currentSections) {
  const html = snapshots[section]?.body ?? "";
  if (!html) continue;
  const main = html.split('<main id="main-content"', 2)[1] ?? "";
  check(section + " contains published articles",
    /<a\b[^>]*href="\/articles\//.test(main) && !main.includes("Coverage in development"),
    "Every promoted section must lead to real published stories, not an empty placeholder");
}
for (const section of [...editorialSections, "/entertainment"]) {
  const html = snapshots[section]?.body ?? "";
  if (!html || !html.includes("Coverage in development")) continue;
  const head = html.split("</head>", 1)[0];
  check(section + " empty page has noindex",
    /<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/.test(head),
    "Empty editorial sections should not be search-indexable");
}

const softwareHtml = snapshots["/apps-software"]?.body ?? "";
if (softwareHtml) {
  const main = softwareHtml.split('<main id="main-content"', 2)[1] ?? "";
  if (main.includes("Coverage in development")) {
    check("Apps & Software honest empty archive", !/<a\b[^>]*href="\/articles\//.test(main) && main.includes("apps-software-related"), "Empty software archive must have working related discovery, not placeholder articles");
    check("Sitemap excludes empty Apps & Software", !(snapshots["/sitemap.xml"]?.body ?? "").includes("<loc>" + base + "/apps-software</loc>"), "Empty software archive must remain out of sitemap");
  } else {
    check("Apps & Software populated archive", /<a\b[^>]*href="\/articles\//.test(main), "Populated software archive must contain real articles");
  }
}

{
  const icloudExperimentHtml = snapshots[icloudExperimentPath]?.body ?? "";
  const canonical = new URL(icloudExperimentPath, base).toString();
  const head = icloudExperimentHtml.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? "";
  const seo = inspectAiToolsSeo(head, canonical);
  const expectedTitle = icloudGuideMetadata.seoTitle + " | DECODISTA";
  const descriptionTag = (head.match(/<meta\b[^>]*>/gi) ?? [])
    .find(tag => /\sname=["']description["']/i.test(tag));
  const description = descriptionTag?.match(/\scontent=(["'])(.*?)\1/i)?.[2];
  check("iCloud Backup title matches the reviewed guide",
    seo.title && seo.titleText === expectedTitle,
    JSON.stringify({ expected: expectedTitle, actual: seo.titleText }));
  check("iCloud Backup description gives a qualified answer",
    seo.description && description === icloudGuideMetadata.description,
    JSON.stringify({ expected: icloudGuideMetadata.description, actual: description ?? null }));
  check("iCloud original guide remains indexable with self-canonical",
    seo.canonical && !seo.noindex,
    "The guide must retain its canonical URL and allow indexing");
}

const chromeExperimentHtml = snapshots[chromeExperimentPath]?.body ?? "";
if (chromeExperimentHtml) {
  const head = chromeExperimentHtml.split("</head>", 1)[0];
  check("Chrome choice-intent title renders in head",
    /<title>[^<]*Chrome Enhanced vs Standard Protection: Which Is Better\?/.test(head),
    "SEO experiment title must match search intent without misleading security guarantees");
  check("Chrome decision snippet renders in head",
    /<meta\b[^>]*name="description"[^>]*content="Is Chrome Enhanced Protection better than Standard\?/.test(head),
    "Meta description should summarize the real protection/privacy trade-off");
  check("Chrome content remains accessible and self-canonical",
    head.includes('<link rel="canonical" href="' + base + chromeExperimentPath + '"') &&
    !/<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/.test(head) &&
    chromeExperimentHtml.includes("Standard vs Enhanced Protection at a glance"),
    "Original, reviewed content must retain its canonical, indexability and decision table");
}

const articleHtml = snapshots[articlePath]?.body ?? "";
if (articleHtml) {
  const discovery = articleHtml.match(/<nav\b[^>]*class="article-discovery"[^>]*>[\s\S]*?<\/nav>/)?.[0] ?? "";
  check("Article has contextual discovery",
    Boolean(discovery && discovery.includes('href="/articles/') && discovery.includes('href="/topics/')),
    "Readers should be able to follow genuine related guides and populated topic hubs");
  const discoveryLinks = [...new Set([...discovery.matchAll(/href="(\/(?:articles|topics)\/[^"]+)"/g)].map((match) => match[1]))];
  check("Article discovery has distinct destinations",
    discoveryLinks.length >= 2,
    "Continue exploring should offer a relevant guide and populated topic hub");
  for (const link of discoveryLinks) {
    try {
      const destination = await inspect(link);
      check("Discovery destination " + link, destination.status === 200, "HTTP " + destination.status);
    } catch (error) {
      check("Discovery destination " + link, false, String(error));
    }
  }
}
const howToHtml = snapshots["/how-to"]?.body ?? "";
if (howToHtml) {
  const leadIndex = howToHtml.indexOf('class="category-lead-image"');
  const leadMarkup = leadIndex < 0 ? "" : howToHtml.slice(leadIndex, leadIndex + 1500);
  check("How-To lead uses responsive WebP", leadMarkup.includes("/images/responsive/") && !leadMarkup.includes("/_next/image"), "Promoted guide Hero must have direct responsive variants instead of optimizer redirects");
}
const aboutHtml = snapshots["/about"]?.body ?? "";
if (aboutHtml) {
  check("About reflects published topics", aboutHtml.includes("Our current published coverage focuses on AI tools") && !aboutHtml.includes("Follow technology, science and digital entertainment"), "Editorial scope must not imply unlaunched sections are already covered");
}

const searchHtml = snapshots["/search"]?.body ?? "";
if (searchHtml) {
  const head = searchHtml.split("</head>", 1)[0];
  check("Search page is noindex", /<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/.test(head), "Search queries must not become thin indexable pages");
  check("Search provides labeled input", searchHtml.includes('id="article-search"') && searchHtml.includes('type="search"'), "Readers should have an accessible search field");
}
const deepSearch = snapshots["/search?q=Google%20Photos&q=ignored"];
if (deepSearch) {
  const head = deepSearch.body.split("</head>", 1)[0];
  check("Repeated search parameters are safe", deepSearch.status === 200 && /<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/.test(head), "Deep-linked search must stay accessible and noindex without 500 errors");
}
const latestHtml = snapshots["/latest"]?.body ?? "";
if (latestHtml) {
  const imageTags = latestHtml.split("<img ").slice(1).map(fragment => fragment.split(">", 1)[0]);
  check("Latest images bypass optimizer redirects", imageTags.length > 0 && imageTags.every(tag => tag.includes('src="/images/')), "Local article images should point directly to WebP files instead of redirecting through /_next/image");
  const variantUrl = latestHtml.match(/\/images\/responsive\/[a-zA-Z0-9/_-]+\.webp/)?.[0];
  check("Latest responsive srcset exists", Boolean(variantUrl), "Latest article images must advertise real generated WebP candidates");
  if (variantUrl) {
    try {
      const response = await fetch(new URL(variantUrl, base), { signal: AbortSignal.timeout(20000) });
      check("Generated WebP variant accessible", response.ok && (response.headers.get("content-type") ?? "").includes("image/webp"), "Selected responsive WebP should return HTTP 200 image/webp on Cloudflare");
      if (response.ok) await response.arrayBuffer();
    } catch (error) {
      check("Generated WebP variant accessible", false, String(error));
    }
  }
  check("Latest SEO title", /<title[^>]*>[^<]*Latest[^<]*<\/title>/.test(latestHtml), "Latest needs a descriptive title");
  check("Latest canonical", latestHtml.includes("rel=\"canonical\"") && latestHtml.includes("/latest"), "Canonical link should exist");
}
const reviewHtml = snapshots["/review-methodology"]?.body ?? "";
if (reviewHtml) check("Review Methodology content", reviewHtml.includes("Research versus hands-on testing"), "Policy page should be rendered");
const robots = snapshots["/robots.txt"]?.body ?? "";
if (robots) {
  check("Robots contains sitemap", robots.includes("/sitemap.xml"), "Sitemap discovery");
  check("Robots excludes admin", robots.includes("/admin"), "Admin should not be crawled");
}
const sitemap = snapshots["/sitemap.xml"]?.body ?? "";
if (sitemap) {
  check("Sitemap contains Latest", sitemap.includes("https://decodista.com/latest"), "Latest archive must be discoverable");
  check("Sitemap contains review methodology", sitemap.includes("https://decodista.com/review-methodology"), "Trust page discoverability");
  for (const route of ["/tech-news","/weekly","/weekly/2026-11-01","/weekly/2026-11-11","/weekly/2026-11-16","/weekly/2026-11-22","/articles/apple-removes-talkie-app-store-child-safety"]) check("Sitemap excludes " + route, !sitemap.includes(base + route), "Retired route must not be indexed");
  check("Sitemap contains exactly twenty-three approved AI Tools URLs", hasApprovedAiToolsSitemap(sitemap, base), "Directory, pricing, alternatives and twenty canonical profiles only");
  for (const path of seoInventory.filter(path => !isApprovedAiToolsRoute(path))) {
    check("Sitemap excludes noindex path " + path,
      !sitemap.includes("<loc>" + base + path + "</loc>"),
      "Thin or unreviewed directory pages must not appear in XML sitemap");
  }
}

const report = {
  checkedAt: new Date().toISOString(),
  target: base,
  kind: "public-production-http-check",
  note: "Validates live public HTTP and discovery contracts. Cloudflare deployment SHA is checked separately by the workflow; Google indexing is outside this check.",
  checks,
  pages: Object.fromEntries(Object.entries(snapshots).map(([path, value]) => [path, {
    url: value.url, status: value.status, headers: value.headers, bytes: Buffer.byteLength(value.body, "utf8"),
  }])),
};
await writeFile(out + "/http-checks.json", JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
const failed = checks.filter(item => item.status === "failed");
if (failed.length) {
  console.error("Production verification failed: " + failed.map(item => item.name).join("; "));
  process.exitCode = 1;
}
