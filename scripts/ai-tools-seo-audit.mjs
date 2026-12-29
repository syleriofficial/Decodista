import { readFile } from "node:fs/promises";

// Derive the crawl inventory from the actual catalog rather than a hand-maintained shortlist.
// The unit test verifies this extractor against the evaluated TypeScript catalog.
export async function readAiToolsSeoInventory() {
  const source = await readFile(new URL("../lib/ai-tools.ts", import.meta.url), "utf8");
  const slugs = [...source.matchAll(/^    slug: "([a-z0-9-]+)",$/gm)].map(match => match[1]);
  if (!slugs.length || new Set(slugs).size !== slugs.length) throw new Error("Invalid AI Tools SEO inventory");
  return ["/ai-tools", "/ai-tools/compare", "/ai-tools/pricing", "/ai-tools/alternatives", ...slugs.map(slug => "/ai-tools/" + slug)];
}

function attribute(tag, name) {
  return tag.match(new RegExp("\\b" + name + "=[\\\"']([^\\\"']*)[\\\"']", "i"))?.[1];
}

export function inspectAiToolsSeo(html, expectedCanonical) {
  const head = html.split(/<\/head>/i, 1)[0];
  const links = head.match(/<link\b[^>]*>/gi) ?? [];
  const metas = head.match(/<meta\b[^>]*>/gi) ?? [];
  const canonicals = links.filter(tag => attribute(tag, "rel") === "canonical").map(tag => attribute(tag, "href"));
  const robots = metas.filter(tag => attribute(tag, "name") === "robots").map(tag => attribute(tag, "content") ?? "");
  const descriptions = metas.filter(tag => attribute(tag, "name") === "description").map(tag => attribute(tag, "content") ?? "");
  const titles = [...head.matchAll(/<title>([\s\S]*?)<\/title>/gi)].map(match => match[1].trim());
  return {
    canonical: canonicals.length === 1 && canonicals[0] === expectedCanonical,
    noindex: robots.some(value => /\bnoindex\b/i.test(value)),
    index: robots.some(value => /(?:^|[,\s])index(?:$|[,\s])/i.test(value)) && !robots.some(value => /\bnoindex\b/i.test(value)),
    description: descriptions.length === 1 && descriptions[0].trim().length > 0,
    title: titles.length === 1 && titles[0].length > 0,
    titleText: titles[0] ?? "",
    breadcrumb: /"@type"\s*:\s*"BreadcrumbList"/.test(html),
  };
}

// Independent release-test expectation; adding a guide cannot silently expand this list.
export const SEARCH_REVIEWED_AI_PROFILE_ROUTES = Object.freeze(["deepl","notion-ai","elicit","consensus","gamma","descript","languagetool","adobe-podcast","clipchamp","n8n"].map(slug => "/ai-tools/" + slug));
export const APPROVED_AI_PROFILE_ROUTES = Object.freeze([...["chatgpt","claude","gemini","perplexity","notebooklm","github-copilot","canva","adobe-firefly","elevenlabs","midjourney"].map(slug => "/ai-tools/" + slug), ...SEARCH_REVIEWED_AI_PROFILE_ROUTES]);
// Editorial coverage can grow independently of search approval.
export const GUIDED_AI_PROFILE_ROUTES = Object.freeze([
  ...["chatgpt","claude","gemini","perplexity","notebooklm","github-copilot","canva","adobe-firefly","elevenlabs","midjourney"].map(slug => "/ai-tools/" + slug),
  ...["runway","otter-ai","lovable","bolt","replit","gamma","descript","deepl","grammarly","notion-ai"].map(slug => "/ai-tools/" + slug),
  ...["elicit","consensus","researchrabbit","fireflies-ai","heygen","synthesia","photoroom","ideogram","zapier","make-ai-agents"].map(slug => "/ai-tools/" + slug),
  ...["pika","leonardo-ai","murf-ai","speechify-studio","microsoft-copilot","grok","deepseek","mistral-vibe","openai-codex","claude-code"].map(slug => "/ai-tools/" + slug),
  ...["cursor","v0","kiro","devin-desktop","scite","jasper","luma-ai","clickup-brain","n8n","dify"].map(slug => "/ai-tools/" + slug),
  ...["wordtune","languagetool","prowritingaid","hemingway-editor-plus","quillbot","jenni-ai","napkin-ai","beautiful-ai","slidesai","motion"].map(slug => "/ai-tools/" + slug),
  ...["scispace","fathom","krisp","tldv","adobe-podcast","audo-ai","cleanvoice-ai","clipchamp","kapwing","opusclip"].map(slug => "/ai-tools/" + slug),
  ...["removal-ai","pixelcut","adobe-express","prezi","reclaim-ai","trevor-ai","scholarcy","explainpaper","humata","activepieces"].map(slug => "/ai-tools/" + slug),
  ...["gumloop","relevance-ai","meetgeek","sembly-ai","avoma","hyperwrite","vidu","invideo-ai","d-id","coda-ai"].map(slug => "/ai-tools/" + slug),
  ...["suno","udio","meta-ai","asana-ai","todoist-assist","aiva","mubert","soundraw","reflect","superhuman-email-assistant"].map(slug => "/ai-tools/" + slug),
]);
export const APPROVED_AI_TOOLS_ROUTES = Object.freeze(["/ai-tools", "/ai-tools/pricing", "/ai-tools/alternatives", ...APPROVED_AI_PROFILE_ROUTES]);

export function isApprovedAiToolsRoute(route) {
  return APPROVED_AI_TOOLS_ROUTES.includes(route);
}
export function matchesAiToolsIndexPolicy(route, seo, xRobotsTag = "") {
  const headerNoindex = /\b(?:noindex|none)\b/i.test(xRobotsTag);
  return isApprovedAiToolsRoute(route) ? seo.index && !seo.noindex && !headerNoindex : seo.noindex && !seo.index;
}

export function hasApprovedAiToolsSitemap(xml, origin) {
  const expected = APPROVED_AI_TOOLS_ROUTES.map(route => new URL(route, origin).href).sort();
  const urls = [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)].map(match => match[1]);
  const aiUrls = urls.filter(url => /\/ai-tools(?:[/?#]|$)/.test(url));
  return aiUrls.length === expected.length && aiUrls.sort().every((url, i) => url === expected[i]);
}
