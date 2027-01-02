import assert from "node:assert/strict";
import { mkdir, writeFile, readFile } from "node:fs/promises";
import ts from "typescript";
import { chromium } from "playwright";
import { readAiToolsSeoInventory, inspectAiToolsSeo, matchesAiToolsIndexPolicy, hasApprovedAiToolsSitemap, GUIDED_AI_PROFILE_ROUTES } from "./ai-tools-seo-audit.mjs";

// Product-only browser audit against local preview. No production writes.
const base = (process.env.HOMEPAGE_PREVIEW_URL ?? "http://localhost:5173").replace(/\/$/, "");
const outputDir = "artifacts/ai-tools-qa";
await mkdir(outputDir, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
const results = [];
// Use the dated source ledger to verify that the rendered date is the record's
// actual date, rather than pinning the browser to superseded audit batches.
const pricingSource = await readFile(new URL("../lib/ai-tools-pricing.ts", import.meta.url), "utf8");
const pricingJs = ts.transpileModule(pricingSource, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const { AI_TOOL_PRICING } = await import("data:text/javascript;base64," + Buffer.from(pricingJs).toString("base64"));
const pricingBySlug = new Map(AI_TOOL_PRICING.map(record => [record.slug, record]));
async function assertPlanReviewDate(card, slug) {
  const record = pricingBySlug.get(slug);
  assert(record, "Missing dated plan record: " + slug);
  assert.equal(await card.locator(".ai-tools-price-reviewed time").getAttribute("datetime"), record.checkedOn, "Rendered review date must match source ledger: " + slug);
}

async function navigate(page, path) {
  const response = await page.goto(base + path, { waitUntil: "domcontentloaded", timeout: 45000 });
  assert.equal(response?.status(), 200, path + " should load");
  await page.waitForLoadState("networkidle", { timeout: 20000 }).catch(() => undefined);
  if (path.split("?")[0] === "/ai-tools/compare") await page.locator('[data-compare-ready="true"]').waitFor({ timeout: 30000 });
  return response;
}

async function noOverflow(page, label, width) {
  const dimensions = await page.evaluate(() => ({
    body: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth,
  }));
  assert(dimensions.body <= dimensions.viewport + 1,
    label + " must not overflow at " + width + "px: " + JSON.stringify(dimensions));
}

async function collectDirectoryPages(page, selector) {
  const items = [];
  const next = page.getByRole("button", { name: "Next page", exact: true });
  const previous = page.getByRole("button", { name: "Previous page", exact: true });
  for (;;) {
    items.push(...await page.locator(selector).allInnerTexts());
    if (!(await next.count()) || !(await next.isEnabled())) break;
    await next.click();
  }
  while ((await previous.count()) && await previous.isEnabled()) await previous.click();
  return items;
}

try {
  for (const view of [
    { label: "desktop", width: 1440, height: 900 },
    { label: "mobile", width: 390, height: 844 },
    { label: "compact", width: 320, height: 720 },
  ]) {
    const page = await browser.newPage({ viewport: { width: view.width, height: view.height } });
    try {
      await navigate(page, "/ai-tools");
      await page.locator("#ai-tool-query").waitFor();
      const hero = page.locator(".ai-tools-discovery-hero");
      assert.equal(await hero.getByRole("link", { name: "Search AI tools" }).getAttribute("href"), "#ai-tool-query");
      assert.equal(await hero.getByRole("link", { name: "Find by task" }).getAttribute("href"), "#ai-task-finder");
      assert.equal(await hero.getByRole("link", { name: "Compare tools" }).getAttribute("href"), "/ai-tools/compare");
      assert.equal(await hero.locator(".ai-tools-hero-art").count(), 0,
        "Discovery landing page must prioritize real actions over decorative artwork");
      const heroHeight = (await hero.boundingBox())?.height ?? Infinity;
      assert(heroHeight <= (view.width >= 850 ? 300 : 420),
        "Compact hero should keep search within easy reach at " + view.width + "px: " + heroHeight);
      await noOverflow(page, "discovery landing", view.width);
      await hero.getByRole("link", { name: "Search AI tools" }).click();
      assert(await page.locator("#ai-tool-query").isVisible());
      await page.screenshot({ path: outputDir + "/" + view.label + "-discovery.png", fullPage: false });
      const chatgptCard = page.locator(".ai-tools-card").filter({ has: page.getByRole("heading", { name: "ChatGPT", exact: true }) });
      const midjourneyCard = page.locator(".ai-tools-card").filter({ has: page.getByRole("heading", { name: "Midjourney", exact: true }) });
      assert.equal(await chatgptCard.locator(".ai-tools-card-free").innerText(), "Free access documented");
      await page.locator("#ai-tool-query").fill("Midjourney");
      assert.equal(await midjourneyCard.count(), 1);
      assert.equal(await midjourneyCard.locator(".ai-tools-card-free").count(), 0, "Never infer a free plan from its absence in the ledger");
      await page.locator("#ai-tool-query").fill("");
      assert.equal(await chatgptCard.getByRole("link", { name: "Pricing & plans" }).getAttribute("href"), "/ai-tools/pricing#plan-chatgpt");
      assert.equal(await chatgptCard.getByRole("link", { name: "Details" }).getAttribute("href"), "/ai-tools/chatgpt");
      assert.equal(await chatgptCard.getByRole("link", { name: /Visit ChatGPT official website/ }).getAttribute("href"), "https://chatgpt.com/");
      const saveBox = await chatgptCard.getByRole("button", { name: /Save ChatGPT/ }).boundingBox();
      assert(saveBox && saveBox.width >= 44 && saveBox.height >= 44, "Save action must have a comfortable touch target");
      await noOverflow(page, "directory card layout", view.width);
      await chatgptCard.screenshot({ path: outputDir + "/" + view.label + "-tool-card.png" });

      assert.equal(await page.locator(".ai-tools-card").count(), 24,
        "Initial rendering is bounded to 24 cards");
      assert.equal(await page.locator("#ai-tools-results").innerText(), "Showing 1–24 of 100 tools");
      const allNames = await collectDirectoryPages(page, ".ai-tools-card h3");
      assert.equal(allNames.length, 100);
      assert.equal(new Set(allNames).size, 100);
      assert.equal((await collectDirectoryPages(page, ".ai-tools-card-plans a")).length, 100);
      await page.getByRole("button", { name: "Next page", exact: true }).click();
      assert.equal(await page.locator("#ai-tools-results").innerText(), "Showing 25–48 of 100 tools");
      await page.getByRole("button", { name: "Next page", exact: true }).click();
      assert.equal(await page.locator(".ai-tools-card").count(), 24);
      assert.equal(await page.locator("#ai-tools-results").innerText(), "Showing 49–72 of 100 tools");
      await page.getByRole("button", { name: "Next page", exact: true }).click();
      assert.equal(await page.locator(".ai-tools-card").count(), 24);
      assert.equal(await page.locator("#ai-tools-results").innerText(), "Showing 73–96 of 100 tools");
      await page.getByRole("button", { name: "Next page", exact: true }).click();
      assert.equal(await page.locator(".ai-tools-card").count(), 4);
      assert.equal(await page.locator("#ai-tools-results").innerText(), "Showing 97–100 of 100 tools");
      assert.equal(await page.getByRole("button", { name: "Next page", exact: true }).isEnabled(), false);
      await page.locator("#ai-tool-query").fill("chat gpt");
      assert.equal(await page.locator(".ai-tools-card h3").first().innerText(), "ChatGPT");
      await page.locator("#ai-tool-query").fill("");
      assert.equal(await page.locator("#ai-tools-results").innerText(), "Showing 1–24 of 100 tools");
      assert.equal(await page.locator(".ai-task-finder").count(), 1,
        "Task-first AI Tools discovery must remain functional");
      assert.equal(await page.locator(".ai-task-option").count(), 18,
        "Task Finder should expose eighteen curated tasks");
      assert.deepEqual(
        (await page.locator(".primary-nav .nav-scroll > a").allTextContents()).map(x => x.trim()),
        ["AI Tools", "How-To", "Reviews", "Apps & Software", "Security", "Latest"]);
      assert.equal(await page.locator("a[href^='/ai-tools/guides']").count(), 0,
        "No links to removed AI Tools articles from directory");
      assert.equal(await page.locator("a[href^='/ai-tools/workflows']").count(), 0,
        "No PDF walkthrough links from directory");
      assert.equal(await page.locator(".ai-pdf-home-feature").count(), 0,
        "PDF editorial promotion must be removed");
      assert.equal(await page.locator(".ai-tools-decision-link").count(), 2,
        "Keep only Pricing and Alternatives product navigation cards");

      // Discovery filters: match separate terms, normalize product punctuation,
      // and use only documented plan names rather than inferred pricing.
      const directoryQuery = page.locator("#ai-tool-query");
      for (const query of ["copilot github", "GitHub-Copilot"]) {
        await directoryQuery.fill(query);
        assert.deepEqual(await page.locator(".ai-tools-card h3").allInnerTexts(), ["GitHub Copilot"]);
      }
      await directoryQuery.fill("dubbing voice");
      assert.deepEqual(await page.locator(".ai-tools-card h3").allInnerTexts(), ["ElevenLabs", "Speechify Studio"]);
      await directoryQuery.fill("unlisted-example-12345");
      assert.equal(await page.locator(".ai-tools-card").count(), 0);
      assert.equal(await page.locator('.ai-tools-empty a[href="#ai-task-finder"]').count(), 1);
      await directoryQuery.fill("");
      await page.locator("#ai-tools-plan-filter").selectOption("named-free");
      const freeNames = await collectDirectoryPages(page, ".ai-tools-card h3");
      assert(freeNames.includes("ChatGPT") && freeNames.includes("Adobe Firefly"));
      assert(!freeNames.includes("Midjourney"));
      assert.equal(freeNames.length, 76);
      for (const name of ["Gemini", "Perplexity", "Photoroom"]) assert(freeNames.includes(name));
      for (const name of ["Notion AI", "ClickUp Brain²", "Jasper", "Zapier"]) assert(!freeNames.includes(name));
      await page.locator("#ai-tools-plan-filter").selectOption("trial");
      assert.deepEqual((await page.locator(".ai-tools-card h3").allInnerTexts()).sort(), ["Avoma", "Beautiful.ai", "Cleanvoice AI", "ClickUp Brain²", "Coda AI", "D-ID", "Gumloop", "Hemingway Editor Plus", "Jasper", "Krisp", "Motion", "Notion AI", "Scite", "Superhuman Email Assistant"]);
      await page.locator("#ai-tools-plan-filter").selectOption("platform-restricted");
      assert.deepEqual(await page.locator(".ai-tools-card h3").allInnerTexts(), ["Zapier"]);
      await page.locator("#ai-tools-plan-filter").selectOption("named-free");
      await page.locator("#ai-tools-billing-filter").selectOption("restrictions");
      assert.equal((await collectDirectoryPages(page, ".ai-tools-card h3")).length, 28);
      await page.locator("#ai-tools-billing-filter").selectOption("all");
      await noOverflow(page, "documented free plan filter", view.width);
      await page.getByRole("button", { name: "Clear filters" }).click();
      assert.equal(await page.locator(".ai-tools-card").count(), 24);
      assert.equal(await page.locator("#ai-tools-plan-filter").inputValue(), "all");
      assert.equal(await page.locator("#ai-tools-billing-filter").inputValue(), "all");

      // Finder 2.4 must interpret intent locally without rankings, API calls or raw URL parameters.
      const smartFinder = page.locator(".ai-task-finder");
      const smartInput = smartFinder.locator("#ai-smart-finder-input");
      assert.equal(await smartInput.getAttribute("maxLength"), "220");
      assert.equal(await smartFinder.locator(".ai-task-smart-examples button").count(), 6);
      assert.deepEqual(await smartFinder.locator(".ai-task-smart-examples button").allInnerTexts(), ["Build a website without coding", "Summarize research PDFs", "Make presentation slides", "Generate a voiceover", "Create an original song", "Edit a podcast transcript"]);
      await smartInput.fill("Build a website without coding");
      await smartFinder.getByRole("button", { name: "Find tools" }).click();
      assert((await smartFinder.locator(".ai-task-smart-result").innerText()).includes("Possible task: Build an app"));
      assert.deepEqual((await smartFinder.locator(".ai-task-match h4").allInnerTexts()).sort(),
        ["Bolt", "Lovable", "Replit", "v0"], "A no-code website request needs source-linked app builders");
      assert(!page.url().includes("Build") && !page.url().includes("coding"),
        "Private free-text requests must not be written into URL parameters");
      await noOverflow(page, "smart website intent", view.width);

      for (const [request, expectedTask, expectedNames] of [
        ["Create an app logo", "Create visuals", ["Adobe Firefly", "Canva", "Ideogram", "Leonardo.Ai", "Midjourney"]],
        ["Generate an app icon", "Create visuals", ["Adobe Firefly", "Canva", "Ideogram", "Leonardo.Ai", "Midjourney"]],
        ["Make a photo without coding", "Create visuals", ["Adobe Firefly", "Canva", "Ideogram", "Leonardo.Ai", "Midjourney"]],
        ["Create a website without coding", "Build an app", ["Bolt", "Lovable", "Replit", "v0"]],
      ]) {
        await smartInput.fill(request);
        await smartFinder.getByRole("button", { name: "Find tools" }).click();
        assert((await smartFinder.locator(".ai-task-smart-result").innerText()).includes("Possible task: " + expectedTask),
          "Task matcher must distinguish app assets, no-code design and app creation: " + request);
        assert.deepEqual((await smartFinder.locator(".ai-task-match h4").allInnerTexts()).sort(), expectedNames);
        assert(!page.url().includes(encodeURIComponent(request)), "Finder request text must stay off URL");
      }
      await smartInput.fill("Summarize research PDFs");
      await smartInput.press("Enter");
      assert((await smartFinder.locator(".ai-task-smart-result").innerText()).includes("Possible task: Research a topic"));
      assert.deepEqual((await smartFinder.locator(".ai-task-match h4").allInnerTexts()).sort(),
        ["Consensus", "Elicit", "Explainpaper", "Gemini Notebook", "Humata", "Perplexity", "ResearchRabbit", "Scholarcy", "SciSpace", "Scite"], "Document research must remain a disclosed research shortlist");

      await smartFinder.getByRole("button", { name: "Make presentation slides" }).click();
      assert((await smartFinder.locator(".ai-task-smart-result").innerText()).includes("Possible task: Make presentations"));
      assert.deepEqual((await smartFinder.locator(".ai-task-match h4").allInnerTexts()).sort(), ["Beautiful.ai", "Canva", "Gamma", "Napkin AI", "Prezi", "SlidesAI"]);

      for (const [query, label, expected] of [
        ["Translate text into Spanish", "Translate text", ["DeepL", "QuillBot"]],
        ["Transcribe my Zoom call", "Capture meeting notes", ["Avoma", "Fathom", "Fireflies.ai", "Krisp", "MeetGeek", "Notion AI", "Otter.ai", "Sembly AI", "tl;dv"]],
        ["Organize workspace", "Organize workspace", ["Asana AI", "ClickUp Brain²", "Coda AI", "Motion", "Notion AI", "Reclaim.ai", "Reflect", "Superhuman Email Assistant", "Todoist Assist", "Trevor AI"]],
        ["AI avatar videos", "Create avatar videos", ["D-ID", "HeyGen", "Synthesia"]],
        ["Automate workflows", "Automate workflows", ["Activepieces", "Dify", "Gumloop", "Make AI Agents", "Relevance AI", "Zapier", "n8n"]],
        ["Product photography", "Edit product photos", ["Adobe Express", "Adobe Firefly", "Photoroom", "Pixelcut", "Removal.AI"]],
        ["Remove the background from a product photo", "Edit product photos", ["Adobe Express", "Adobe Firefly", "Photoroom", "Pixelcut", "Removal.AI"]],
        ["Create an original song", "Generate music", ["AIVA", "Mubert Render", "SOUNDRAW", "Suno", "Udio"]],
        ["Edit a podcast transcript", "Edit podcasts", ["Adobe Podcast", "Audo AI", "Cleanvoice AI", "Descript"]],
        ["Add subtitles to a video", "Edit videos", ["Descript", "Kapwing", "Luma AI", "Microsoft Clipchamp", "OpusClip", "Pika", "Runway", "invideo AI"]],
        ["Connect Gmail to Slack", "Automate workflows", ["Activepieces", "Dify", "Gumloop", "Make AI Agents", "Relevance AI", "Zapier", "n8n"]],
        ["Ask everyday questions", "Ask everyday questions", ["ChatGPT", "DeepSeek", "Gemini", "Grok", "Meta AI", "Microsoft Copilot"]],
      ]) {
        await smartInput.fill(query);
        await smartFinder.getByRole("button", { name: "Find tools" }).click();
        assert((await smartFinder.locator(".ai-task-smart-result").innerText()).includes("Possible task: " + label));
        assert.deepEqual((await smartFinder.locator(".ai-task-match h4").allInnerTexts()).sort(), expected);
        await noOverflow(page, "new task " + label, view.width);
      }
      await smartFinder.getByRole("button", { name: "Generate a voiceover" }).click();
      assert.deepEqual((await smartFinder.locator(".ai-task-match h4").allInnerTexts()), ["ElevenLabs", "Murf AI", "Speechify Studio"]);

      await smartInput.fill("Make a video with a voiceover");
      await smartFinder.getByRole("button", { name: "Find tools" }).click();
      assert((await smartFinder.locator(".ai-task-smart-result").innerText()).includes("More than one type of work could fit"));
      assert.equal(await smartFinder.locator(".ai-task-smart-choices button").count(), 2,
        "Ambiguous voice and video intent must prompt a choice, not invent a winning tool");
      assert.equal(await smartFinder.locator(".ai-task-panel").count(), 0,
        "Ambiguous requests must hide the previous result until a task is chosen");
      assert.equal(await smartFinder.locator(".ai-task-option[aria-pressed=true]").count(), 0,
        "No unrelated task should look selected while intent is ambiguous");
      await smartFinder.locator(".ai-task-smart-choices").getByRole("button", { name: "Generate video" }).click();
      assert.deepEqual((await smartFinder.locator(".ai-task-match h4").allInnerTexts()).sort(), ["Adobe Firefly", "Luma AI", "Pika", "Runway", "Vidu", "invideo AI"]);

      // 2.3: multi-output intent must request a choice; focused utility must not drift.
      for (const [query, first, second] of [
        ["Research and write a report", "Research a topic", "Write and edit"],
        ["Generate images and videos", "Create visuals", "Generate video"],
        ["Generate music and design a logo", "Generate music", "Create visuals"],
        ["Generate a video and edit a video clip", "Generate video", "Edit videos"],
        ["Create a website logo and a website", "Create visuals", "Build an app"],
        ["Build an app and write code", "Build an app", "Build software"],
      ]) {
        await smartInput.fill(query);
        await smartFinder.getByRole("button", { name: "Find tools" }).click();
        assert((await smartFinder.locator(".ai-task-smart-result").innerText()).includes("More than one type of work could fit"),
          "Mixed workflow must prompt for an explicit task: " + query);
        const labels = (await smartFinder.locator(".ai-task-smart-choices button").allInnerTexts()).sort();
        assert.deepEqual(labels, [first, second].sort());
        assert.equal(await smartFinder.locator(".ai-task-panel").count(), 0);
      }
      for (const [query, taskName] of [
        ["Review source code", "Build software"],
        ["Dub a video in Spanish", "Narration and dubbing"],
        ["Turn images into video", "Generate video"],
      ]) {
        await smartInput.fill(query);
        await smartFinder.getByRole("button", { name: "Find tools" }).click();
        assert((await smartFinder.locator(".ai-task-smart-result").innerText()).includes("Possible task: " + taskName),
          "Single-output workflow must avoid irrelevant second category: " + query);
        assert.equal(await smartFinder.locator(".ai-task-panel").count(), 1);
      }

      // Smart Finder 2.5: natural phrasings, multi-output requests and safe refusals.
      for (const [query, expectedTask] of [
        ["Polish my cover letter", "Write and edit"],
        ["Investigate the causes of this financial crisis", "Research a topic"],
        ["Pair program with me on a CLI app", "Build software"],
        ["Turn a product photo into a promo clip", "Generate video"],
        ["Make a banner for a mobile app", "Create visuals"],
      ]) {
        await smartInput.fill(query);
        await smartFinder.getByRole("button", { name: "Find tools" }).click();
        assert((await smartFinder.locator(".ai-task-smart-result").innerText()).includes("Possible task: " + expectedTask),
          "Natural-language intent should not pick an unrelated category: " + query);
        assert.equal(await smartFinder.locator(".ai-task-panel").count(), 1);
      }
      for (const utility of ["Join two PDF files into one", "Remove a PDF password", "Convert a DOCX into PDF"]) {
        await smartInput.fill(utility);
        await smartFinder.getByRole("button", { name: "Find tools" }).click();
        assert((await smartFinder.locator(".ai-task-smart-result").innerText()).includes("No confident task match yet."),
          "PDF utility must not be invented as a research task: " + utility);
        assert.equal(await smartFinder.locator(".ai-task-panel").count(), 0);
      }

      // New 2.5 coverage: source-review paraphrases, creator work and unsupported PDF utilities.
      for (const [query, expectedTask] of [
        ["Check the references in my academic manuscript", "Research a topic"],
        ["Prepare an apology letter for a client", "Write and edit"],
        ["Write descriptions for my online shop", "Write and edit"],
        ["Help diagnose an HTTP 500 in my Node server", "Build software"],
        ["Design an infographic for a lesson", "Create visuals"],
        ["Edit a 30-second social clip", "Edit videos"],
      ]) {
        await smartInput.fill(query);
        await smartFinder.getByRole("button", { name: "Find tools" }).click();
        assert((await smartFinder.locator(".ai-task-smart-result").innerText()).includes("Possible task: " + expectedTask),
          "Finder 2.5 should recognize a clear single task: " + query);
        assert.equal(await smartFinder.locator(".ai-task-panel").count(), 1);
      }
      for (const utility of [
        "Remove a signature from a document",
        "Extract images from a PDF",
        "Rotate a scanned document",
      ]) {
        await smartInput.fill(utility);
        await smartFinder.getByRole("button", { name: "Find tools" }).click();
        assert((await smartFinder.locator(".ai-task-smart-result").innerText()).includes("No confident task match yet."),
          "Finder 2.5 must not invent a tool for an unsupported utility: " + utility);
        assert.equal(await smartFinder.locator(".ai-task-panel").count(), 0);
      }
      await smartInput.fill("Write a blog post and narrate it");
      await smartFinder.getByRole("button", { name: "Find tools" }).click();
      assert((await smartFinder.locator(".ai-task-smart-result").innerText()).includes("More than one type of work could fit"),
        "Mixed writing and narration should ask the user to choose");

      // Smart Finder 2.6: clear natural phrasings must work without a server request.
      for (const [query, expectedTask] of [
        ["Locate reputable studies comparing renewable energy storage", "Research a topic"],
        ["Help phrase a thank-you note to my landlord", "Write and edit"],
        ["Inspect a SQL query for performance problems", "Build software"],
        ["Create a client booking portal with no code", "Build an app"],
      ]) {
        await smartInput.fill(query);
        await smartFinder.getByRole("button", { name: "Find tools" }).click();
        assert((await smartFinder.locator(".ai-task-smart-result").innerText()).includes("Possible task: " + expectedTask),
          "Finder 2.6 must recognize a distinct clear task: " + query);
        assert.equal(await smartFinder.locator(".ai-task-panel").count(), 1);
      }
      for (const [query, labels] of [
        ["Generate a podcast intro voice and cut together a video teaser", ["Narration and dubbing", "Edit videos"]],
        ["Debug my web app code and write release notes", ["Build software", "Write and edit"]],
        ["Summarize a medical PDF and narrate the summary", ["Research a topic", "Narration and dubbing"]],
      ]) {
        await smartInput.fill(query);
        await smartFinder.getByRole("button", { name: "Find tools" }).click();
        assert((await smartFinder.locator(".ai-task-smart-result").innerText()).includes("More than one type of work could fit"),
          "Mixed output must ask for explicit user choice: " + query);
        assert.deepEqual((await smartFinder.locator(".ai-task-smart-choices button").allInnerTexts()).sort(), labels.sort());
        assert.equal(await smartFinder.locator(".ai-task-panel").count(), 0);
      }

      await smartInput.fill("Draft a LinkedIn post");
      await smartFinder.getByRole("button", { name: "Find tools" }).click();
      assert((await smartFinder.locator(".ai-task-smart-result").innerText()).includes("Possible task: Write and edit"),
        "Social writing requests must match the documented writing shortlist");
      assert.deepEqual((await smartFinder.locator(".ai-task-match h4").allInnerTexts()).sort(),
        ["ChatGPT", "Claude", "Gemini", "Grammarly", "Hemingway Editor Plus", "HyperWrite", "Jasper", "Jenni AI", "LanguageTool", "Microsoft Copilot", "Mistral Vibe (formerly Le Chat)", "ProWritingAid", "QuillBot", "Wordtune"]);

      await smartInput.fill("Generate social media captions");
      await smartFinder.getByRole("button", { name: "Find tools" }).click();
      assert((await smartFinder.locator(".ai-task-smart-result").innerText()).includes("Possible task: Write and edit"));

      for (const unsupported of ["Convert PDF to Word", "Recover my email password"]) {
        await smartInput.fill(unsupported);
        await smartFinder.getByRole("button", { name: "Find tools" }).click();
        assert((await smartFinder.locator(".ai-task-smart-result").innerText()).includes("No confident task match yet."),
          "Unsupported request must not be turned into a speculative tool recommendation");
        assert.equal(await smartFinder.locator(".ai-task-panel").count(), 0,
          "An unsupported request must not show the earlier recommendation panel");
      }

      await smartInput.fill("I need a local restaurant for dinner");
      await smartFinder.getByRole("button", { name: "Find tools" }).click();
      assert((await smartFinder.locator(".ai-task-smart-result").innerText()).includes("No confident task match yet."),
        "Unsupported intent must fail transparently without fake AI recommendations");
      assert.equal(await smartFinder.locator(".ai-task-panel").count(), 0,
        "A no-match result must not show stale tool cards or comparisons");
      assert.equal(await smartFinder.locator(".ai-task-option[aria-pressed=true]").count(), 0,
        "A no-match result must not leave a selected task");
      await noOverflow(page, "smart no-match state", view.width);
      await page.screenshot({path: outputDir + "/" + view.label + "-smart-finder.png", fullPage: true});

      const tasks = page.locator(".ai-task-finder");
      await tasks.getByRole("button", { name: "Write and edit" }).click();
      assert.equal(await tasks.locator(".ai-task-panel").count(), 1,
        "Clicking the previously chosen task must also recover from no-match");
      await tasks.getByRole("button", { name: "Build software" }).click();
      assert.equal(await tasks.locator(".ai-task-panel").count(), 1,
        "An explicit task choice must restore its documented shortlist");
      assert.deepEqual(
        (await tasks.locator(".ai-task-match h4").allInnerTexts()).map(x => x.trim()).sort(),
        ["Claude Code", "Devin Desktop (formerly Windsurf)", "GitHub Copilot", "Grok Build (formerly Cursor)", "Kiro", "OpenAI Codex"]);
      assert((await tasks.getByRole("link", { name: "Compare two starting points" }).getAttribute("href"))?.includes("first=cursor&second=github-copilot"));
      await tasks.getByRole("button", { name: "Build an app" }).click();
      assert.deepEqual(
        (await tasks.locator(".ai-task-match h4").allInnerTexts()).map(x => x.trim()).sort(),
        ["Bolt", "Lovable", "Replit", "v0"], "App-building task shows four source-reviewed builders");
      assert((await tasks.getByRole("link", { name: "Compare two starting points" }).getAttribute("href"))?.includes("first=lovable&second=bolt"));
      await tasks.getByRole("button", { name: "Make presentations" }).click();
      assert.deepEqual((await tasks.locator(".ai-task-match h4").allInnerTexts()).map(x => x.trim()).sort(),
        ["Beautiful.ai", "Canva", "Gamma", "Napkin AI", "Prezi", "SlidesAI"], "Presentation task includes Gamma alongside Canva");
      await tasks.getByRole("button", { name: "Research a topic" }).click();
      assert.equal(await tasks.locator('a[href^="/ai-tools/guides"]').count(), 0,
        "Task finder must not offer editorial guide links");

      // Product utility: bookmarks are local-only, persistent and filterable.
      await page.getByRole("button", { name: "Save ChatGPT to this browser" }).click();
      await page.getByRole("button", { name: "Remove ChatGPT from saved tools" }).waitFor();
      assert.equal(await page.getByRole("button", { name: "Saved tools (1)" }).count(), 1,
        "Saving a tool updates the directory count");
      await page.getByRole("button", { name: "Saved tools (1)" }).click();
      assert.equal(await page.locator(".ai-tools-card").count(), 1,
        "Saved-only filter keeps only the bookmarked tool");
      assert((await page.locator(".ai-tools-card h3").innerText()).includes("ChatGPT"));
      await noOverflow(page, "saved filter", view.width);
      await page.screenshot({ path: outputDir + "/" + view.label + "-saved.png", fullPage: true });

      await page.reload({ waitUntil: "domcontentloaded", timeout: 45000 });
      await page.locator("#ai-tool-query").waitFor();
      await page.getByRole("button", { name: "Saved tools (1)" }).waitFor();
      await page.getByRole("button", { name: "Saved tools (1)" }).click();
      assert.equal(await page.locator(".ai-tools-card").count(), 1,
        "Bookmarks persist across a reload in the same browser");
      await page.getByRole("button", { name: "Remove ChatGPT from saved tools" }).click();
      assert.equal(await page.locator(".ai-tools-card").count(), 0,
        "Removing the last saved tool clears saved-only results");
      assert((await page.locator(".ai-tools-empty h3").innerText()).includes("No saved tools yet"),
        "Empty saved state explains bookmarks");
      await page.getByRole("button", { name: "Show all tools" }).click();
      assert.equal(await page.locator(".ai-tools-card").count(), 24);
      assert.equal(await page.getByRole("button", { name: "Saved tools (0)" }).count(), 1);

      await page.locator("#ai-tools-sort").selectOption("name-desc");
      assert.equal((await page.locator(".ai-tools-card h3").first().innerText()).trim(), "Zapier");
      await page.locator("#ai-tools-sort").selectOption("category");
      assert.equal(await page.locator(".ai-tools-card").count(), 24);
      assert.equal((await page.locator(".ai-tools-card h3").first().innerText()).trim(), "ChatGPT",
        "Category sorting groups assistants before other categories");
      await noOverflow(page, "sorted directory", view.width);
      await page.getByRole("button", { name: "Clear filters" }).click();
      assert.equal((await page.locator(".ai-tools-card h3").first().innerText()).trim(), "Activepieces",
        "Reset restores alphabetical name sorting");

      await page.locator("#ai-tool-query").fill("voiceovers");
      assert.deepEqual(await page.locator(".ai-tools-card h3").allInnerTexts(), ["ElevenLabs", "Murf AI", "Speechify Studio"],
        "Voiceover search should surface the three documented speech tools");
      await page.getByRole("button", { name: "Clear tool search" }).click();
      for (const [category, count] of [["Writing & language", 10], ["Productivity", 10], ["Meetings", 8], ["Automation", 7], ["Video", 12], ["Audio", 11], ["Image & design", 14]]) {
        await page.getByRole("button", { name: category, exact: true }).click();
        assert.equal(await page.locator(".ai-tools-card").count(), count);
      }
      await page.getByRole("button", { name: "Coding", exact: true }).click();
      assert.equal(await page.locator(".ai-tools-card").count(), 10,
        "Coding category includes six coding workspaces and four app builders");
      await page.getByRole("button", { name: "Clear filters" }).click();
      assert.equal(await page.locator(".ai-tools-card").count(), 24);

      await page.locator(".ai-tools-card").filter({ has: page.getByRole("heading", { name: "ChatGPT", exact: true }) })
        .getByRole("button", { name: "Compare" }).click();
      await page.locator(".ai-tools-card").filter({ has: page.getByRole("heading", { name: "Claude", exact: true }) })
        .getByRole("button", { name: "Compare" }).click();
      const compareLink = page.getByRole("link", { name: "Compare selected tools" });
      assert((await compareLink.getAttribute("href"))?.includes("first=chatgpt&second=claude"));
      await compareLink.click();
      await page.locator(".ai-tools-compare-table").waitFor();
      assert.equal(await page.locator(".ai-tools-compare-table thead th").count(), 3);
      assert((await page.locator(".ai-tools-compare-table").innerText()).includes("Plan names in dated provider sources"),
        "Comparison must show the two dated provider plan summaries");
      assert.equal(await page.locator(".ai-tools-compare-table a[href*='/pricing']").count(), 2,
        "Comparison must link to both providers' primary plan sources");
      const workflow = page.locator(".ai-tools-workflow-comparison");
      assert.equal(await workflow.locator(".ai-tools-workflow-table tbody tr").count(), 4,
        "ChatGPT versus Claude must show the union of four curated tasks");
      assert.equal((await workflow.locator(".ai-tools-workflow-summary").innerText()).includes("Shared listed tasks"), true);
      const codingCells = await workflow.locator('[data-workflow="coding-assistance"] td').allInnerTexts();
      assert.deepEqual(codingCells.map((value) => value.trim()), ["Listed use", "Listed use"],
        "Coding assistance should appear as a shared listed task");
      const docCells = await workflow.locator('[data-workflow="document-analysis"] td').allInnerTexts();
      assert.deepEqual(docCells.map((value) => value.trim()), ["Not listed here", "Listed use"],
        "Not-listed tasks must never be labeled unavailable");
      assert((await workflow.locator(".ai-tools-workflow-disclaimer").innerText()).includes("not mean a missing feature"));
      await noOverflow(page, "workflow comparison", view.width);
      await page.screenshot({ path: outputDir + "/" + view.label + "-workflow-comparison.png", fullPage: true });

      // Changing a pair or swapping it must not request another document.
      const compareRequests = [];
      const countCompareRequest = request => { if ((request.isNavigationRequest() && request.resourceType() === "document") || new URL(request.url()).pathname === "/ai-tools/compare") compareRequests.push({ url: request.url(), type: request.resourceType(), method: request.method() }); };
      page.on("request", countCompareRequest);
      await page.locator("#compare-first").selectOption("cleanvoice-ai");
      await page.locator("#compare-second").selectOption("elevenlabs");
      await page.locator(".ai-tools-compare-form").getByRole("button", { name: "Compare" }).click();
      await page.waitForURL("**/ai-tools/compare?first=cleanvoice-ai&second=elevenlabs");
      await page.waitForFunction(() => document.querySelector("#ai-tools-quick-heading")?.textContent?.includes("Cleanvoice AI vs ElevenLabs"));
      assert.equal(await page.locator("#compare-first").inputValue(), "cleanvoice-ai");
      assert.match(await page.locator("#ai-tools-quick-heading").innerText(), /Cleanvoice AI vs ElevenLabs/i);
      assert.deepEqual(compareRequests, [], "Pair selection must stay local");
      await page.getByRole("link", { name: "Swap tools" }).click();
      await page.waitForURL("**/ai-tools/compare?first=elevenlabs&second=cleanvoice-ai");
      await page.waitForFunction(() => document.querySelector("#ai-tools-quick-heading")?.textContent?.includes("ElevenLabs vs Cleanvoice AI"));
      assert.match(await page.locator("#ai-tools-quick-heading").innerText(), /ElevenLabs vs Cleanvoice AI/i);
      assert.deepEqual(compareRequests, [], "Swap must stay local");
      await page.goBack();
      await page.waitForURL("**/ai-tools/compare?first=cleanvoice-ai&second=elevenlabs");
      await page.waitForFunction(() => document.querySelector("#compare-first")?.value === "cleanvoice-ai");
      assert.deepEqual(compareRequests, [], "Pair selection, swap and history must stay local");
      page.off("request", countCompareRequest);
      // Compare the pre-hydration shell with the real form at every viewport.
      // The neutral shell must never expose a wrong pair on a shared URL.
      const staticCompare = await browser.newPage({ viewport: { width: view.width, height: view.height }, javaScriptEnabled: false });
      try {
        const response = await staticCompare.goto(base + "/ai-tools/compare?first=lovable&second=bolt", { waitUntil: "load" });
        assert.equal(response?.status(), 200);
        await staticCompare.evaluate(() => document.fonts.ready.then(() => true));
        await page.evaluate(() => document.fonts.ready.then(() => true));
        await staticCompare.locator('[data-compare-shell="local-v1"]').waitFor();
        assert.equal(await staticCompare.locator('[data-compare-ready="true"]').count(), 0);
        assert.equal(await staticCompare.locator(".ai-tools-compare-form select:disabled").count(), 2);
        assert.equal(await staticCompare.locator(".ai-tools-quick-compare").count(), 0);
        assert.equal(await staticCompare.locator('[data-compare-shell="local-v1"] a[href="/ai-tools/compare/server"]').count(), 1);
        // Prior interaction tests can scroll the hydrated page. Measure in
        // document coordinates rather than comparing viewport-relative offsets.
        for (const selector of [".ai-tools-compare-hero", ".ai-tools-compare-form"]) {
          const documentBox = locator => locator.evaluate(element => {
            const rect = element.getBoundingClientRect();
            return { x: rect.x + window.scrollX, y: rect.y + window.scrollY, width: rect.width, height: rect.height };
          });
          const before = await documentBox(staticCompare.locator(selector));
          const after = await documentBox(page.locator(selector));
          assert(before.width > 0 && after.width > 0 && before.height > 0 && after.height > 0, "Comparison geometry must be measurable: " + selector);
          assert(["x", "y", "width", "height"].every(key => Math.abs(before[key] - after[key]) <= 3),
            "Static and hydrated comparison geometry must match at " + view.width + "px: " + selector + " " + JSON.stringify({ before, after }));
        }
        const shellBox = await staticCompare.locator('[data-compare-shell="local-v1"]').boundingBox();
        assert(shellBox && shellBox.height >= view.height - 1, "Reserve at least one viewport before hydration");
        await noOverflow(staticCompare, "comparison loading shell", view.width);
      } finally { await staticCompare.close(); }
      if (view.label === "desktop") {
        const fallback = await browser.newPage({ javaScriptEnabled: false });
        try {
          const shell = await fallback.goto(base + "/ai-tools/compare?first=lovable&second=bolt", { waitUntil: "domcontentloaded" });
          assert.equal(shell?.status(), 200);
          await fallback.getByRole("link", { name: "Use server comparison (no JavaScript required)" }).click();
          await fallback.waitForURL("**/ai-tools/compare/server");
          await navigate(fallback, "/ai-tools/compare/server?first=lovable&second=bolt");
          assert.equal(await fallback.locator("#compare-first").inputValue(), "lovable");
          assert.equal(await fallback.locator(".ai-tools-app-cost-card").count(), 2);
          await fallback.locator("#compare-first").selectOption("suno");
          await fallback.locator("#compare-second").selectOption("udio");
          await fallback.locator(".ai-tools-compare-form").getByRole("button", { name: "Compare" }).click();
          await fallback.waitForURL("**/ai-tools/compare/server?first=suno&second=udio");
          assert.match(await fallback.locator("#ai-tools-quick-heading").innerText(), /Suno vs Udio/i);
        } finally { await fallback.close(); }
      }
      await navigate(page, "/ai-tools/compare?first=perplexity&second=notebooklm");
      const noShared = page.locator(".ai-tools-workflow-comparison");
      assert.equal(await noShared.locator(".ai-tools-workflow-zero").count(), 1,
        "Research tools with different curated jobs must not be falsely called equivalent");
      assert.equal(await noShared.locator(".ai-tools-workflow-table tbody tr").count(), 4);
      assert.equal(await noShared.locator(".ai-tools-workflow-listed").count(), 4,
        "Each curated task is listed for one research tool, without false cross-tool matching");
      await noOverflow(page, "zero-overlap workflow", view.width);
      await navigate(page, "/ai-tools/compare?first=elicit&second=consensus");
      const academic = page.locator(".ai-tools-workflow-comparison");
      assert.deepEqual(await academic.locator('[data-workflow="academic-paper-search"] td').allInnerTexts(), ["Listed use", "Listed use"]);
      assert.deepEqual(await academic.locator('[data-workflow="systematic-review"] td').allInnerTexts(), ["Listed use", "Not listed here"]);
      await noOverflow(page, "academic comparison", view.width);
      await navigate(page, "/ai-tools/alternatives?tool=elicit");
      assert.deepEqual(await page.locator(".ai-tools-alternative-match-card h3").allInnerTexts(), ["Consensus", "ResearchRabbit", "SciSpace", "Scite"]);
      for (const slug of ["elicit", "consensus", "scite", "researchrabbit", "scispace"]) {
        await navigate(page, "/ai-tools/" + slug);
        assert.equal(await page.locator(".ai-tools-profile-evidence-panel").count(), 1);
        assert.equal(await page.locator('.ai-tools-profile-summary a[href="/ai-tools/pricing#plan-' + slug + '"]').count(), 1);
      }
      await navigate(page, "/ai-tools/compare?first=pika&second=descript");
      const media = page.locator(".ai-tools-workflow-comparison");
      assert.deepEqual(await media.locator('[data-workflow="video-editing"] td').allInnerTexts(), ["Listed use", "Listed use"]);
      assert.deepEqual(await media.locator('[data-workflow="video-generation"] td').allInnerTexts(), ["Listed use", "Not listed here"]);
      await noOverflow(page, "media comparison", view.width);
      for (const slug of ["pika", "descript"]) {
        await navigate(page, "/ai-tools/" + slug);
        assert.equal(await page.locator(".ai-tools-profile-evidence-panel").count(), 1);
        assert.equal(await page.locator('.ai-tools-profile-summary a[href="/ai-tools/pricing#plan-' + slug + '"]').count(), 1);
      }
      await navigate(page, "/ai-tools/compare?first=leonardo-ai&second=ideogram");
      const imagePair = page.locator(".ai-tools-workflow-comparison");
      assert.deepEqual(await imagePair.locator('[data-workflow="reference-guided-image"] td').allInnerTexts(), ["Listed use", "Listed use"]);
      assert.deepEqual(await imagePair.locator('[data-workflow="poster-design"] td').allInnerTexts(), ["Not listed here", "Listed use"]);
      await noOverflow(page, "image generation comparison", view.width);
      for (const slug of ["leonardo-ai", "ideogram"]) {
        await navigate(page, "/ai-tools/" + slug);
        assert.equal(await page.locator(".ai-tools-profile-evidence-panel").count(), 1);
        assert.equal(await page.locator('.ai-tools-profile-summary a[href="/ai-tools/pricing#plan-' + slug + '"]').count(), 1);
      }
      await navigate(page, "/ai-tools/compare?first=suno&second=udio");
      const decisionPair = page.locator(".ai-tools-decision-table");
      assert.equal(await decisionPair.locator("tbody tr").count(), 4);
      assert.match(await decisionPair.locator('[data-decision="rights"] td').nth(0).innerText(), /non-commercial/);
      assert.match(await decisionPair.locator('[data-decision="rights"] td').nth(1).innerText(), /Not assessed/);
      assert.match(await decisionPair.locator('[data-decision="export"] td').nth(1).innerText(), /disabled/);
      assert.equal(await decisionPair.locator('[data-decision="export"] a[target="_blank"]').count(), 2);
      assert.equal(await decisionPair.locator('[data-decision="privacy"] .ai-tools-decision-unknown').count(), 2);
      assert.equal(await page.getByRole("link", { name: "Swap tools" }).getAttribute("href"), "/ai-tools/compare?first=udio&second=suno");
      const musicPair = page.locator(".ai-tools-workflow-comparison");
      assert.deepEqual(await musicPair.locator('[data-workflow="music-generation"] td').allInnerTexts(), ["Listed use", "Listed use"]);
      assert.deepEqual(await musicPair.locator('[data-workflow="music-editing"] td').allInnerTexts(), ["Listed use", "Not listed here"]);
      await noOverflow(page, "music generation comparison", view.width);
      await navigate(page, "/ai-tools/alternatives?tool=suno");
      assert.deepEqual(await page.locator(".ai-tools-alternative-match-card h3").allInnerTexts(), ["AIVA", "Mubert Render", "SOUNDRAW", "Udio"]);
      for (const slug of ["murf-ai", "speechify-studio", "suno", "udio"]) {
        await navigate(page, "/ai-tools/" + slug);
        assert.equal(await page.locator(".ai-tools-profile-evidence-panel").count(), 1);
        assert.equal(await page.locator('.ai-tools-profile-summary a[href="/ai-tools/pricing#plan-' + slug + '"]').count(), 1);
        await noOverflow(page, "audio profile " + slug, view.width);
      }
      await navigate(page, "/ai-tools/compare?first=microsoft-copilot&second=mistral-vibe");
      const assistants = page.locator(".ai-tools-workflow-comparison");
      assert.deepEqual(await assistants.locator('[data-workflow="writing"] td').allInnerTexts(), ["Listed use", "Listed use"]);
      assert.deepEqual(await assistants.locator('[data-workflow="coding-assistance"] td').allInnerTexts(), ["Not listed here", "Listed use"]);
      await noOverflow(page, "assistant comparison", view.width);
      for (const slug of ["microsoft-copilot", "grok", "deepseek", "mistral-vibe", "meta-ai"]) {
        await navigate(page, "/ai-tools/" + slug);
        assert.equal(await page.locator(".ai-tools-profile-evidence-panel").count(), 1);
        assert.equal(await page.locator('.ai-tools-profile-summary a[href="/ai-tools/pricing#plan-' + slug + '"]').count(), 1);
        await noOverflow(page, "assistant profile " + slug, view.width);
      }
      await navigate(page, "/ai-tools/deepseek");
      assert((await page.locator("main").innerText()).includes("China"));
      await navigate(page, "/ai-tools/compare?first=openai-codex&second=claude-code");
      const codePair = page.locator(".ai-tools-workflow-comparison");
      assert.deepEqual(await codePair.locator('[data-workflow="software-testing"] td').allInnerTexts(), ["Listed use", "Listed use"]);
      await noOverflow(page, "coding comparison", view.width);
      await navigate(page, "/ai-tools/compare?first=kiro&second=devin-desktop");
      assert.deepEqual(await page.locator('[data-workflow="spec-driven-development"] td').allInnerTexts(), ["Listed use", "Not listed here"]);
      for (const slug of ["openai-codex", "claude-code", "devin-desktop", "v0", "kiro"]) {
        await navigate(page, "/ai-tools/" + slug);
        assert.equal(await page.locator(".ai-tools-profile-evidence-panel").count(), 1);
        assert.equal(await page.locator('.ai-tools-profile-summary a[href="/ai-tools/pricing#plan-' + slug + '"]').count(), 1);
        await noOverflow(page, "development profile " + slug, view.width);
      }
      await navigate(page, "/ai-tools/kiro");
      assert((await page.locator("main").innerText()).includes("up to 60 days for abuse detection"), "Kiro privacy caveat must disclose possible free-input retention");
      await navigate(page, "/ai-tools/compare?first=otter-ai&second=fireflies-ai");
      assert.deepEqual(await page.locator('[data-workflow="meeting-transcription"] td').allInnerTexts(), ["Listed use", "Listed use"]);
      assert.deepEqual(await page.locator('[data-workflow="action-items"] td').allInnerTexts(), ["Not listed here", "Listed use"]);
      await noOverflow(page, "meeting tools comparison", view.width);
      await navigate(page, "/ai-tools/alternatives?tool=deepl&job=translation");
      assert.deepEqual(await page.locator(".ai-tools-alternative-match-card h3").allInnerTexts(), ["QuillBot"]);
      for (const slug of ["grammarly", "deepl", "quillbot", "jasper", "notion-ai", "otter-ai", "fireflies-ai", "fathom", "krisp", "tldv", "wordtune", "languagetool", "prowritingaid"]) {
        await navigate(page, "/ai-tools/" + slug);
        assert.equal(await page.locator(".ai-tools-profile-evidence-panel").count(), 1);
        assert.equal(await page.locator('.ai-tools-profile-summary a[href="/ai-tools/pricing#plan-' + slug + '"]').count(), 1);
        await noOverflow(page, "productivity profile " + slug, view.width);
      }
      await navigate(page, "/ai-tools/compare?first=heygen&second=synthesia");
      assert.deepEqual(await page.locator('[data-workflow="avatar-video"] td').allInnerTexts(), ["Listed use", "Listed use"]);
      assert.deepEqual(await page.locator('[data-workflow="video-translation"] td').allInnerTexts(), ["Listed use", "Not listed here"]);
      await noOverflow(page, "avatar video comparison", view.width);
      await navigate(page, "/ai-tools/compare?first=zapier&second=make-ai-agents");
      assert.deepEqual(await page.locator('[data-workflow="workflow-automation"] td').allInnerTexts(), ["Listed use", "Listed use"]);
      await noOverflow(page, "workflow automation comparison", view.width);
      await navigate(page, "/ai-tools/alternatives?tool=heygen");
      assert.deepEqual(await page.locator(".ai-tools-alternative-match-card h3").allInnerTexts(), ["D-ID", "invideo AI", "Synthesia"]);
      await navigate(page, "/ai-tools/alternatives?tool=notion-ai");
      assert.deepEqual(await page.locator(".ai-tools-alternative-match-card h3").allInnerTexts(), ["Asana AI", "ClickUp Brain²", "Coda AI", "Reflect"]);
      await navigate(page, "/ai-tools/compare?first=coda-ai&second=asana-ai");
      assert.deepEqual(await page.locator('[data-workflow="workspace-automation"] td').allInnerTexts(), ["Listed use", "Listed use"]);
      assert.deepEqual(await page.locator('[data-workflow="document-creation"] td').allInnerTexts(), ["Listed use", "Not listed here"]);
      await noOverflow(page, "productivity comparison", view.width);
      for (const slug of ["coda-ai", "asana-ai", "todoist-assist", "aiva", "mubert", "soundraw", "reflect", "superhuman-email-assistant"]) {
        await navigate(page, "/ai-tools/" + slug);
        assert.equal(await page.locator(".ai-tools-profile-evidence-panel").count(), 1);
        assert.equal(await page.locator('.ai-tools-profile-summary a[href="/ai-tools/pricing#plan-' + slug + '"]').count(), 1);
        await noOverflow(page, "new productivity profile " + slug, view.width);
      }
      for (const slug of ["heygen", "synthesia", "luma-ai", "photoroom", "clickup-brain", "zapier", "make-ai-agents", "n8n", "dify", "napkin-ai"]) {
        await navigate(page, "/ai-tools/" + slug);
        assert.equal(await page.locator(".ai-tools-profile-evidence-panel").count(), 1);
        assert.equal(await page.locator('.ai-tools-profile-summary a[href="/ai-tools/pricing#plan-' + slug + '"]').count(), 1);
        await noOverflow(page, "new profile " + slug, view.width);
      }
      await navigate(page, "/ai-tools/compare?first=adobe-firefly&second=midjourney");
      const imageRows = page.locator(".ai-tools-workflow-comparison");
      assert.equal(await imageRows.locator(".ai-tools-workflow-table tbody tr").count(), 3);
      assert.deepEqual(
        (await imageRows.locator('[data-workflow="image-generation"] td').allInnerTexts()).map((value) => value.trim()),
        ["Listed use", "Listed use"],
        "Image generation should correctly appear as a common documented use");
      await noOverflow(page, "image workflow comparison", view.width);
      await navigate(page, "/ai-tools/compare?first=lovable&second=bolt");
      const appCost = page.locator(".ai-tools-app-cost");
      assert.equal(await appCost.locator(".ai-tools-app-cost-card").count(), 2,
        "App builder comparison must contain both official billing records");
      assert.equal(await appCost.locator('[data-cost-tool="lovable"]').count(), 1);
      assert.equal(await appCost.locator('[data-cost-tool="bolt"]').count(), 1);
      assert((await appCost.innerText()).includes("token is not equivalent to a credit"),
        "Different billing units must never be called interchangeable");
      assert((await appCost.innerText()).includes("300,000 daily"),
        "Bolt free token limits must be clear");
      assert.equal(await appCost.locator('a[target="_blank"]').count(), 2,
        "Each billing card needs a direct source");
      await noOverflow(page, "app builder billing", view.width);
      await page.screenshot({path: outputDir + "/" + view.label + "-app-builder-billing.png", fullPage: true});

      await navigate(page, "/ai-tools/compare?first=lovable&second=replit");
      assert.equal(await page.locator(".ai-tools-app-cost-card").count(), 2);
      assert((await page.locator('[data-cost-tool="replit"]').innerText()).includes("usage beyond"),
        "Replit metered usage caveat must be visible");
      await noOverflow(page, "replit billing", view.width);

      await navigate(page, "/ai-tools/compare?first=chatgpt&second=claude");
      assert.equal(await page.locator(".ai-tools-app-cost").count(), 0,
        "App builder billing comparisons must not appear on unrelated tools");
      assert.equal(await page.locator('.ai-tools-decision-table [data-decision="privacy"] a[target="_blank"]').count(), 2);
      assert.equal(await page.locator('.ai-tools-decision-table [data-decision="export"] time[dateTime="2026-12-05"]').count(), 2);
      assert.equal(await page.locator('.ai-tools-decision-table [data-decision="rights"] .ai-tools-decision-unknown').count(), 2);
      assert.equal(await page.locator(".ai-guide-context-banner").count(), 0,
        "Comparison must focus on structured product data, not removed guides");
      await noOverflow(page, "comparison", view.width);
      await page.screenshot({ path: outputDir + "/" + view.label + "-comparison.png", fullPage: true });

      await navigate(page, "/ai-tools/chatgpt");
      assert((await page.locator("main h1").innerText()).includes("ChatGPT"));
      assert.equal(await page.locator(".ai-tools-profile-evidence-panel").count(), 1);
      assert.equal(await page.locator('.ai-tools-profile-summary a[href="/ai-tools/pricing#plan-chatgpt"]').count(), 1,
        "Individual tool profile must link to its own dated plan record");
      assert.equal(await page.locator(".ai-tools-profile-guide-links").count(), 0,
        "Product profiles must not link to editorial comparison guides");
      assert.equal(await page.locator(".ai-tools-profile-related-card li").count(), 7);
      await noOverflow(page, "profile", view.width);
      await page.screenshot({ path: outputDir + "/" + view.label + "-profile.png", fullPage: true });

      assert.equal(await page.locator(".midjourney-privacy").count(), 0);
      await navigate(page, "/ai-tools/midjourney");
      assert.equal(await page.locator("main h1").innerText(), "Midjourney");
      const privacy = page.locator(".midjourney-privacy");
      assert.equal(await privacy.count(), 1);
      assert.equal(await privacy.locator("table tbody tr").count(), 3);
      assert.equal(await privacy.locator('a[href="/ai-tools/pricing#plan-midjourney"]').count(), 1);
      assert.equal(await page.locator('a[href="#midjourney-image-privacy"]').count(), 1);
      assert((await page.title()).includes("How to Make Old Images Private"));
      assert((await privacy.innerText()).includes("if you downgrade or cancel"));
      await noOverflow(page, "Midjourney privacy", view.width);
      await navigate(page, "/ai-tools/pricing");
      assert((await page.locator("#plan-midjourney").innerText()).includes("older public images manually"));
      assert.equal(await page.locator(".ai-tools-price-card").count(), 100,
        "Show all one hundred official-source pricing snapshots");
      assert.equal(await page.locator(".ai-tools-price-card .ai-tools-price-reviewed time").count(), 100,
        "Each plan source must show its own last-reviewed date");
      for (const record of AI_TOOL_PRICING) await assertPlanReviewDate(page.locator("#plan-" + record.slug), record.slug);
      assert.equal(await page.locator(".ai-tools-price-card .ai-tools-price-capabilities").count(), 100,
        "Every plan card must show official-document product details");
      assert.equal(await page.locator('.ai-tools-price-card .ai-tools-price-actions a[target="_blank"]').count(), 100,
        "Each provider should link to its own official pricing or plan source");
      assert.equal(await page.locator('.ai-tools-price-card .ai-tools-price-capabilities a[target="_blank"]').count(), 100,
        "Each provider needs a separate source for documented capabilities");
      for (const slug of ["elicit", "consensus"]) {
        const card = page.locator("#plan-" + slug);
        await assertPlanReviewDate(card, slug);
        assert.equal(await card.locator(".ai-tools-price-actions a[target='_blank'], .ai-tools-price-capabilities a[target='_blank']").count(), 2);
      }
      for (const slug of ["pika", "descript"]) {
        const card = page.locator("#plan-" + slug);
        await assertPlanReviewDate(card, slug);
        assert.equal(await card.locator(".ai-tools-price-actions a[target='_blank'], .ai-tools-price-capabilities a[target='_blank']").count(), 2);
      }
      for (const slug of ["leonardo-ai", "ideogram"]) {
        const card = page.locator("#plan-" + slug);
        await assertPlanReviewDate(card, slug);
        assert.equal(await card.locator(".ai-tools-price-actions a[target='_blank'], .ai-tools-price-capabilities a[target='_blank']").count(), 2);
      }
      for (const slug of ["murf-ai", "speechify-studio", "suno", "udio"]) {
        const card = page.locator("#plan-" + slug);
        await assertPlanReviewDate(card, slug);
        assert.equal(await card.locator(".ai-tools-price-actions a[target='_blank'], .ai-tools-price-capabilities a[target='_blank']").count(), 2);
      }
      assert((await page.locator("#plan-suno").innerText()).includes("Platinum"));
      assert((await page.locator("#plan-udio").innerText()).includes("downloads are disabled"));
      assert((await page.locator("#plan-murf-ai").innerText()).includes("no project downloads or commercial rights"));
      for (const slug of ["microsoft-copilot", "grok", "deepseek", "mistral-vibe", "meta-ai"]) {
        const card = page.locator("#plan-" + slug);
        await assertPlanReviewDate(card, slug);
        assert.equal(await card.locator(".ai-tools-price-actions a[target='_blank'], .ai-tools-price-capabilities a[target='_blank']").count(), 2);
      }
      assert((await page.locator("#plan-grok").innerText()).toLowerCase().includes("legacy plans"));
      assert((await page.locator("#plan-deepseek").innerText()).includes("developer API"));
      assert((await page.locator("#plan-meta-ai").innerText()).includes("Meta One Core"));
      for (const slug of ["openai-codex", "claude-code", "devin-desktop", "v0", "kiro"]) {
        const card = page.locator("#plan-" + slug);
        await assertPlanReviewDate(card, slug);
        assert.equal(await card.locator(".ai-tools-price-actions a[target='_blank'], .ai-tools-price-capabilities a[target='_blank']").count(), 2);
      }
      assert((await page.locator("#plan-openai-codex").innerText()).includes("share allowances and credit pools"));
      assert((await page.locator("#plan-claude-code").innerText()).includes("API key authentication can cause separate charges"));
      assert((await page.locator("#plan-devin-desktop").innerText()).includes("Windsurf"));
      assert((await page.locator("#plan-kiro").innerText()).includes("Power"));
      for (const slug of ["grammarly", "deepl", "quillbot", "jasper", "notion-ai", "otter-ai", "fireflies-ai"]) {
        const card = page.locator("#plan-" + slug);
        await assertPlanReviewDate(card, slug);
        assert.equal(await card.locator(".ai-tools-price-actions a[target='_blank'], .ai-tools-price-capabilities a[target='_blank']").count(), 2);
      }
      assert((await page.locator("#plan-notion-ai").innerText()).includes("limited AI trial access"));
      assert((await page.locator("#plan-jasper").innerText()).includes("No permanent free plan"));
      for (const slug of ["heygen", "synthesia", "luma-ai", "photoroom", "clickup-brain", "zapier", "make-ai-agents"]) {
        const card = page.locator("#plan-" + slug);
        await assertPlanReviewDate(card, slug);
        assert.equal(await card.locator(".ai-tools-price-actions a[target='_blank'], .ai-tools-price-capabilities a[target='_blank']").count(), 2);
      }
      for (const slug of ["n8n", "dify", "napkin-ai", "scite", "researchrabbit", "scispace", "fathom", "krisp", "tldv", "wordtune", "languagetool", "prowritingaid", "adobe-podcast", "audo-ai", "cleanvoice-ai", "clipchamp", "kapwing", "opusclip", "removal-ai", "pixelcut", "adobe-express", "beautiful-ai", "slidesai", "prezi", "motion", "reclaim-ai", "trevor-ai"]) {
        const card = page.locator("#plan-" + slug);
        await assertPlanReviewDate(card, slug);
        assert.equal(await card.locator(".ai-tools-price-capabilities a[target='_blank']").count(), 1);
      }
      assert((await page.locator("#plan-languagetool").innerText()).includes("Browser extension is Premium-only"));
      assert((await page.locator("#plan-prowritingaid").innerText()).includes("Story Credits"));
      assert((await page.locator("#plan-audo-ai").innerText()).includes("pay as you go") || (await page.locator("#plan-audo-ai").innerText()).includes("Pay as you go"));
      assert((await page.locator("#plan-cleanvoice-ai").innerText()).includes("30 minutes"));
      assert((await page.locator("#plan-adobe-podcast").innerText()).includes("Firefly Pro"));
      assert((await page.locator("#plan-kapwing").innerText()).includes("watermark"));
      assert((await page.locator("#plan-opusclip").innerText()).includes("three days"));
      for (const slug of ["scholarcy", "explainpaper", "humata", "activepieces", "gumloop", "relevance-ai", "meetgeek", "sembly-ai", "avoma", "hemingway-editor-plus", "hyperwrite", "jenni-ai", "vidu", "invideo-ai", "d-id", "coda-ai", "asana-ai", "todoist-assist", "aiva", "mubert", "soundraw", "reflect", "superhuman-email-assistant"]) {
        const card = page.locator("#plan-" + slug);
        await assertPlanReviewDate(card, slug);
        assert.equal(await card.locator(".ai-tools-price-capabilities a[target='_blank']").count(), 1);
      }
      assert((await page.locator("#plan-clipchamp").innerText()).includes("Microsoft 365"));
      assert.equal(await page.locator(".ai-tools-pricing-intelligence").count(), 100);
      assert.equal(await page.locator(".ai-tools-access-evidence a").count(), 14);
      assert((await page.locator("#plan-notion-ai .ai-tools-pricing-intelligence").innerText()).includes("AI trial documented"));
      assert((await page.locator("#plan-zapier .ai-tools-pricing-intelligence").innerText()).includes("AI publishing restricted"));
      assert((await page.locator("#plan-photoroom .ai-tools-pricing-intelligence").innerText()).includes("non-commercial"));
      assert((await page.locator("#plan-heygen").innerText()).includes("Legacy unlimited plans"));
      assert((await page.locator("#plan-luma-ai").innerText()).includes("Ultra"));
      assert((await page.locator("#plan-photoroom").innerText()).includes("non-commercial"));
      assert((await page.locator("#plan-clickup-brain").innerText()).includes("Free Forever does not include Brain"));
      const cursorCard = page.locator("#plan-cursor");
      assert((await cursorCard.innerText()).includes("Premium"),
        "New Cursor X Subscription tiers must not reuse legacy Pro-only data");
      await assertPlanReviewDate(cursorCard, "cursor");
      await assertPlanReviewDate(page.locator("#plan-claude"), "claude");
      assert((await page.locator("#plan-notebooklm").innerText()).includes("not standalone Notebook subscription prices"),
        "Gemini Notebook plan labels must be identified as Google subscription access levels");
      assert((await page.locator("#plan-runway").innerText()).includes("Legacy Unlimited"),
        "Runway transitions should not mislead existing subscribers");
      for (const slug of ["bolt", "gamma", "lovable", "replit"]) {
        const card = page.locator("#plan-" + slug);
        assert.equal(await card.count(), 1, "Plan card missing: " + slug);
        await assertPlanReviewDate(card, slug);
        assert.equal(await card.locator(".ai-tools-price-actions a[target='_blank'], .ai-tools-price-capabilities a[target='_blank']").count(), 2,
          "New plan cards must link both pricing and product documentation");
      }
      assert.equal(
        await page.getByRole("link", {name:"Compare app-builder costs"}).count(), 1,
        "Pricing page must link to practical app-builder cost comparison");
      await noOverflow(page, "pricing", view.width);
      await page.screenshot({ path: outputDir + "/" + view.label + "-pricing.png", fullPage: true });

      await navigate(page, "/ai-tools/alternatives?tool=claude");
      assert.equal((await page.locator(".ai-tools-alternatives-context h2").innerText()).trim(), "Claude");
      assert.equal(await page.locator(".ai-tools-alternative-match-card").count(), 7,
        "All seven other assistants share documented writing use with Claude");
      assert.equal(await page.locator(".ai-tools-alternative-secondary-card").count(), 0,
        "No fabricated separate category for Claude's valid shared-use matches");
      assert.equal(await page.locator(".ai-tools-alternative-evidence a").count(), 7,
        "Every matched alternative must link its own official evidence");
      await noOverflow(page, "alternatives", view.width);
      await page.screenshot({ path: outputDir + "/" + view.label + "-alternatives.png", fullPage: true });

      await navigate(page, "/ai-tools/alternatives?tool=claude&job=coding-assistance");
      assert.equal(await page.locator("#ai-alternative-job").inputValue(), "coding-assistance",
        "Task selection must remain shareable in the address bar");
      assert.deepEqual((await page.locator(".ai-tools-alternative-match-card h3").allInnerTexts()).sort(), ["ChatGPT", "Mistral Vibe (formerly Le Chat)"],
        "Only documented coding assistants match this workflow");
      assert.deepEqual((await page.locator(".ai-tools-alternative-secondary-card h3").allInnerTexts()).sort(), ["DeepSeek", "Gemini", "Grok", "Meta AI", "Microsoft Copilot"],
        "Writing overlap must not be mislabeled as a coding-assistance match");
      const taskCopy = (await page.locator(".ai-tools-alternative-match-card").allInnerTexts()).join(" ");
      assert(taskCopy.includes("Coding assistance") && !taskCopy.includes("universal winner"),
        "Displayed match should explain the shared job, not infer a winner");
      await noOverflow(page, "task-specific alternatives", view.width);

      await navigate(page, "/ai-tools/alternatives?tool=perplexity");
      assert.equal(await page.locator(".ai-tools-alternative-match-card").count(), 0,
        "Web research and document-based research are different jobs");
      assert.equal(await page.locator(".ai-tools-alternative-secondary-card").count(), 9,
        "Other research tools may appear as related research, not interchangeable matches");
      assert((await page.locator(".ai-tools-alternatives-empty").innerText()).includes("No documented task overlap"));

      const outside = page.locator(".ai-tools-alternative-cross-card");
      assert.equal(await outside.count(), 2);
      for (const slug of ["microsoft-copilot", "mistral-vibe"]) {
        assert.equal(await outside.locator('h3 a[href="/ai-tools/' + slug + '"]').count(), 1);
      }
      await noOverflow(page, "perplexity-alternatives", view.width);
      await navigate(page, "/ai-tools/alternatives?tool=perplexity&job=source-discovery");
      assert.equal(await outside.count(), 0);

      await navigate(page, "/ai-tools/alternatives?tool=adobe-firefly");
      assert.deepEqual((await page.locator(".ai-tools-alternative-match-card h3").allInnerTexts()).sort(), ["Adobe Express", "Ideogram", "Leonardo.Ai", "Midjourney", "Photoroom", "Pixelcut"],
        "Image generation or creative editing is a genuine listed common use");
      assert.deepEqual(
        (await page.locator(".ai-tools-alternative-secondary-card h3").allInnerTexts()).map(x => x.trim()),
        ["Beautiful.ai", "Canva", "Gamma", "Napkin AI", "Prezi", "Removal.AI", "SlidesAI"],
        "Design, presentation and background removal products must remain related, not image-generation substitutes");

      await navigate(page, "/ai-tools/alternatives?tool=bolt&job=app-building");
      assert.equal(await page.locator(".ai-tools-alternative-match-card").count(), 3,
        "Bolt app building should match Lovable, Replit and v0 in the documented job");
      assert.deepEqual(
        (await page.locator(".ai-tools-alternative-match-card h3").allInnerTexts()).map(x => x.trim()),
        ["Lovable", "Replit", "v0"]);
      assert.equal(await page.locator(".ai-tools-alternative-secondary-card").count(), 6,
        "Coding workspaces should not be misrepresented as equivalent app builders");
      await noOverflow(page, "app alternatives", view.width);

      await navigate(page, "/ai-tools/compare?first=bolt&second=lovable");
      const appWorkflow = page.locator(".ai-tools-workflow-comparison");
      assert.equal(await appWorkflow.locator(".ai-tools-workflow-table tbody tr").count(), 3,
        "App builders share three explicitly listed tasks");
      assert.equal(await appWorkflow.locator(".ai-tools-workflow-listed").count(), 6);
      await noOverflow(page, "app comparison", view.width);

      await navigate(page, "/ai-tools/lovable");
      assert.equal(await page.locator("h1").first().innerText(), "Lovable");
      assert.equal(await page.locator(".ai-tools-profile-evidence-panel").count(), 1);
      assert.equal(await page.locator('.ai-tools-profile-summary a[href="/ai-tools/pricing#plan-lovable"]').count(), 1);
      await noOverflow(page, "new tool profile", view.width);

      await navigate(page, "/ai-tools/alternatives?tool=runway");
      assert.deepEqual((await page.locator(".ai-tools-alternative-match-card h3").allInnerTexts()).sort(), ["Descript", "Kapwing", "Luma AI", "Microsoft Clipchamp", "OpusClip", "Pika", "Vidu", "invideo AI"],
        "New video tools must appear only for their documented shared workflows");
      await noOverflow(page, "video alternatives", view.width);

      await navigate(page, "/ai-tools/alternatives?tool=claude&job=not-a-real-job");
      assert.equal(await page.locator("#ai-alternative-job").inputValue(), "",
        "Unknown job query parameters must safely revert to all stated workflows");
      assert.equal(await page.locator(".ai-tools-alternative-match-card").count(), 7);

      if (view.label === "desktop") {
        // Exercise consent-gated custom events locally; intercept gtag before
        // any external request and never send QA events to real GA4.
        const telemetryPage = await browser.newPage({ viewport: { width: 1280, height: 850 } });
        try {
          await navigate(telemetryPage, "/ai-tools");
          await telemetryPage.evaluate(() => {
            localStorage.setItem("decodista-analytics-consent", "denied");
            sessionStorage.removeItem("__qaAiEvents");
            window.gtag = (...args) => {
              if (args[0] !== "event") return;
              const events = JSON.parse(sessionStorage.getItem("__qaAiEvents") || "[]");
              events.push(args);
              sessionStorage.setItem("__qaAiEvents", JSON.stringify(events));
            };
          });
          await telemetryPage.getByRole("button", { name: "Build an app" }).click();
          await telemetryPage.locator("#ai-tool-query").fill("private-phrase-do-not-send");
          await telemetryPage.locator("#ai-tool-query").press("Enter");
          await telemetryPage.locator("#ai-tool-query").fill("");
          await telemetryPage.getByRole("button", { name: "Save ChatGPT to this browser" }).click();
          assert.deepEqual(await telemetryPage.evaluate(
            () => JSON.parse(sessionStorage.getItem("__qaAiEvents") || "[]")), [],
            "No analytics event may fire without opt-in");

          await telemetryPage.evaluate(() =>
            localStorage.setItem("decodista-analytics-consent", "granted"));
          await telemetryPage.getByRole("button", { name: "Research a topic" }).click();
          await telemetryPage.getByRole("button", { name: "Build an app" }).click();
          await telemetryPage.locator("#ai-tool-query").fill("private-phrase-do-not-send");
          await telemetryPage.locator("#ai-tool-query").press("Enter");
          await telemetryPage.locator("#ai-tool-query").fill("ElevenLabs");
          await telemetryPage.locator("#ai-tool-query").press("Enter");
          await telemetryPage.locator("#ai-tool-query").fill("");
          await telemetryPage.getByRole("button", { name: "Remove ChatGPT from saved tools" }).click();
          await telemetryPage.getByRole("button", { name: "Save ChatGPT to this browser" }).click();
          await telemetryPage.locator(".ai-tools-card").filter({
            has: telemetryPage.getByRole("heading", { name: "ChatGPT", exact: true }),
          }).getByRole("button", { name: "Compare" }).click();
          await telemetryPage.locator(".ai-tools-card").filter({
            has: telemetryPage.getByRole("heading", { name: "Claude", exact: true }),
          }).getByRole("button", { name: "Compare" }).click();
          await telemetryPage.getByRole("link", { name: "Compare selected tools" }).click();
          const recorded = await telemetryPage.evaluate(
            () => JSON.parse(sessionStorage.getItem("__qaAiEvents") || "[]"));
          const eventNames = recorded.map((item) => item[1]);
          for (const expected of [
            "ai_tools_task_select", "ai_tools_search_complete",
            "ai_tools_save_toggle", "ai_tools_compare_select", "ai_tools_compare_open",
          ]) {
            assert(eventNames.includes(expected), "Missing opt-in intent event: " + expected);
          }
          assert(recorded.some((item) => item[1] === "ai_tools_task_select" && item[2]?.task_id === "app-building"),
            "New app-building task must be measurable");
          assert(recorded.some((item) => item[1] === "ai_tools_search_complete" && item[2]?.result_bucket === "none"),
            "No-result search must be measurable without collecting the query");
          assert(recorded.some((item) => item[1] === "ai_tools_search_complete" && item[2]?.result_bucket === "one"),
            "Single-result search must be measurable without collecting the query");
          assert(recorded.some((item) => item[1] === "ai_tools_compare_open" &&
            item[2]?.first_tool === "chatgpt" && item[2]?.second_tool === "claude"),
            "Opened comparison needs a validated pair, not just a selection");
          assert(!JSON.stringify(recorded).includes("private-phrase-do-not-send"),
            "Raw user searches must never reach the analytics payload");
          assert(!eventNames.includes("page_view"), "Custom events must not duplicate native page views");
        } finally {
          await telemetryPage.close();
        }

        const oldRoutes = [
          "/ai-tools/guides",
          "/ai-tools/guides/chatgpt-vs-claude",
          "/ai-tools/guides/cursor-vs-github-copilot",
          "/ai-tools/guides/perplexity-vs-gemini-notebook",
          "/ai-tools/guides/chatgpt-vs-gemini-for-research",
          "/ai-tools/workflows/compare-two-pdfs-with-ai",
          "/ai-tools/samples/library-hours-notice-v1.txt",
          "/ai-tools/samples/library-hours-notice-v2.txt",
        ];
        for (const old of oldRoutes) {
          const response = await page.request.get(base + old);
          assert([404, 410].includes(response.status()),
            "Removed editorial page or sample should be gone: " + old + " HTTP " + response.status());
        }
        const seoInventory = await readAiToolsSeoInventory();
        const canonicalOrigin = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://decodista.com").replace(/\/$/, "");
        const seoTitles = new Set();
        for (const route of seoInventory) {
          const response = await page.request.get(base + route);
          assert.equal(response.status(), 200, route);
          const profileHtml = await response.text();
          const seo = inspectAiToolsSeo(profileHtml, canonicalOrigin + route);
          if (route !== "/ai-tools") assert.equal(profileHtml.includes('id="profile-decision-title"'), GUIDED_AI_PROFILE_ROUTES.includes(route), route + " decision guide boundary");
          for (const key of ["canonical", "title", "description", "breadcrumb"]) assert(seo[key], route + " SEO " + key);
          assert(matchesAiToolsIndexPolicy(route, seo, response.headers()["x-robots-tag"] ?? ""), route + " indexing policy");
          assert(!seoTitles.has(seo.titleText), route + " must have a unique title");
          seoTitles.add(seo.titleText);
        }
        for (const route of ["/ai-tools/compare?first=suno&second=udio", "/ai-tools/alternatives?tool=claude", "/ai-tools/alternatives?job=writing", "/ai-tools/alternatives?tool=claude&job=coding-assistance", "/ai-tools/alternatives?ref=test"]) {
          const response = await page.request.get(base + route);
          assert.equal(response.status(), 200, route);
          const seo = inspectAiToolsSeo(await response.text(), canonicalOrigin + route.split("?")[0]);
          assert(seo.canonical && seo.noindex, route + " must use the base canonical and noindex");
        }
        const legacy = await page.request.get(base + "/ai-tools/remove-bg", { maxRedirects: 0 });
        assert.equal(legacy.status(), 308, "Retired remove.bg profile must permanently redirect");
        assert.equal(new URL(legacy.headers().location, base).pathname, "/ai-tools/canva");
        for (const slug of ["not-a-real-tool", "constructor", "__proto__", "toString"]) {
          const unknown = await page.request.get(base + "/ai-tools/" + slug);
          assert.equal(unknown.status(), 404, "Unknown product must 404: " + slug);
        }
        const sitemap = await page.request.get(base + "/sitemap.xml");
        assert.equal(sitemap.status(), 200);
        const xml = await sitemap.text();
        assert(hasApprovedAiToolsSitemap(xml, canonicalOrigin), "Exactly the directory, pricing, alternatives and ten approved profiles belong in sitemap");
        assert(!xml.includes("/ai-tools/guides/") && !xml.includes("/ai-tools/workflows/"),
          "Sitemap must not advertise deleted editorial URLs");
        for (const route of ["/", "/ai"]) {
          const result = await page.request.get(base + route);
          assert.equal(result.status(), 200);
          assert(!(await result.text()).includes('href="/ai-tools/guides/'),
            "Global editorial pages must not promote removed AI Tools guides: " + route);
        }
      }
      results.push({ viewport: view.label, width: view.width, result: "passed" });
    } finally {
      await page.close();
    }
  }
  console.log("AI Tools product-only browser QA passed: desktop, mobile, compact");
  await writeFile(outputDir + "/report.json", JSON.stringify({ results, status: "passed" }, null, 2));
} finally {
  await browser.close();
}
