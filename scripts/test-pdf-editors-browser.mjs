import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";
const base = (process.env.DECODISTA_PREVIEW_URL || "http://127.0.0.1:8787").replace(/\/$/, "");
const path = "/articles/best-pdf-editors-without-subscription";
const canonical = "https://decodista.com" + path;
const title = "Best PDF Editors Without a Subscription: One-Time Purchases Compared";
const seoTitle = "Best PDF Editors Without a Subscription (One-Time Buy)";
const description = "Compare PDF editors with one-time licenses for Windows, Mac and Linux. See prices, upgrade policies, free alternatives and long-term ownership costs.";
const out = "artifacts/pdf-editors-qa";
await mkdir(out, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true, args: ["--no-sandbox"] });
const results = [];
for (const [name,width,height,scheme] of [["desktop",1440,900,"light"],["mobile",390,844,"light"],["small-mobile-dark",320,720,"dark"]]) {
  const context = await browser.newContext({viewport:{width,height},colorScheme:scheme,reducedMotion:"reduce"});
  await context.addInitScript(() => localStorage.setItem("decodista-analytics-consent","denied"));
  const page = await context.newPage();
  const errors = [];
  const badResponses = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("response", r => { if(new URL(r.url()).origin===new URL(base).origin && r.status()>=400) badResponses.push([r.status(),r.url()]); });
  const record = {name,width,height,passed:false};
  try {
    const response=await page.goto(base+path,{waitUntil:"domcontentloaded",timeout:60000});
    assert.equal(response?.status(),200);
    await page.locator("main article h1").waitFor();
    assert.equal(await page.locator("main article h1").count(),1);
    assert.equal(await page.locator("main article h1").innerText(),title);
    const decline=page.getByRole("button",{name:"Decline analytics"});
    if(await decline.isVisible()) await decline.click();
    assert.match(await page.locator("main article").innerText(),/independently researched buying guide, not a hands-on product comparison/i);
    assert.match(await page.locator(".article-hero figcaption").innerText(),/AI-generated editorial illustration: Decodista \/ OpenAI image generation/);
    assert.match(await page.locator(".article-hero figcaption").innerText(),/Not an authentic software screenshot or evidence of product testing/);
    const seo=await page.evaluate(()=>({
      title:document.title,
      description:document.querySelector('head meta[name="description"]')?.content,
      canonical:document.querySelector('head link[rel="canonical"]')?.href,
      ogTitle:document.querySelector('head meta[property="og:title"]')?.content,
      ogImage:document.querySelector('head meta[property="og:image"]')?.content,
      robots:document.querySelector('head meta[name="robots"]')?.content,
      twitter:document.querySelector('head meta[name="twitter:card"]')?.content,
      schema:[...document.querySelectorAll('script[type="application/ld+json"]')].map(x=>JSON.parse(x.textContent)),
      images:[...document.querySelectorAll("main article figure img")].map(x=>({src:x.getAttribute("src"),alt:x.alt}))
    }));
    assert(seo.title.includes(seoTitle));
    assert.equal(seo.description,description);
    assert.equal(seo.canonical,canonical);
    assert.equal(seo.ogTitle,seoTitle);
    assert(seo.ogImage.endsWith("/images/uploads/best-pdf-editors-without-subscription.webp"));
    assert(seo.robots?.includes("index") && !seo.robots.includes("noindex"));
    assert.equal(seo.twitter,"summary_large_image");
    assert(seo.schema.some(x=>x["@type"]==="Article" && x.headline===title && x.author.name==="DECODISTA Editorial" && x.articleSection==="Apps & Software" && x.mainEntityOfPage===canonical));
    assert(seo.schema.some(x=>x["@type"]==="BreadcrumbList" && x.itemListElement.at(-1).item===canonical));
    assert(!seo.schema.some(x=>["Review","AggregateRating","Product"].includes(x["@type"])));
    const hero=page.locator("figure.article-hero img").first();
    const diagram=page.locator('figure.prose-image img[src="/images/uploads/pdf-editor-licensing-models.webp"]');
    for(const [label,img,ratio] of [["hero",hero,1600/900],["licensing infographic",diagram,1200/1450]]) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate(async el=>{await el.decode();});
      const geometry=await img.evaluate(el=>({natural:el.naturalWidth/el.naturalHeight,frame:el.parentElement.clientWidth/el.parentElement.clientHeight,alt:el.alt,src:el.getAttribute("src"),loaded:el.naturalWidth>0}));
      assert(geometry.loaded && geometry.alt.length>=25,label+" must load with descriptive alt");
      assert(Math.abs(geometry.natural-ratio)<.02,label+" intrinsic aspect ratio");
      if(label!=="hero") assert(Math.abs(geometry.frame-ratio)<.02,"Infographic must render without clipping");
      record[label]=geometry;
    }
    assert.equal(await diagram.count(),1);
    assert.match(await page.locator("figure.prose-image figcaption").innerText(),/Illustration: Decodista/);
    const tables=page.locator("main article .table-scroll");
    assert.equal(await tables.count(),2);
    for(const table of await tables.all()) {
      assert.equal(await table.getAttribute("tabindex"),"0");
      assert.equal(await table.locator("thead th[scope=col]").count(),4);
      const geometry=await table.evaluate(el=>({client:el.clientWidth,scroll:el.scrollWidth,overflow:getComputedStyle(el).overflowX}));
      assert(geometry.scroll<=geometry.client+1 || /auto|scroll/.test(geometry.overflow),"Wide tables must scroll internally");
      if(geometry.scroll>geometry.client+1) { await table.focus(); await table.evaluate(el=>el.scrollLeft=el.scrollWidth); assert(await table.evaluate(el=>el.scrollLeft)>0); await table.evaluate(el=>el.scrollLeft=0); }
    }
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"No document-level horizontal overflow");
    const links=await page.locator("main article a[href]").evaluateAll(els=>[...new Set(els.map(el=>el.getAttribute("href")))]);
    assert(links.includes("https://www.pdf-xchange.com/pricing"));
    assert(links.includes("https://pdfexpert.com/pricing"));
    assert(links.includes("https://updf.com/pricing-individuals/"));
    assert(!links.some(x=>/[?&](utm_[^=]+|affiliate|aff_id)=/i.test(x)));
    for(const href of ["/apps-software","/editorial-policy","/review-methodology","/how-we-work","/editorial-team"]) {
      assert(links.includes(href),"Internal editorial link missing: "+href);
      assert.equal((await context.request.get(base+href)).status(),200);
    }
    for(const href of links.filter(x=>x.startsWith("#"))) assert(await page.locator(href).count(), "Broken TOC anchor "+href);
    await page.evaluate(()=>window.scrollTo(0,0));
    await page.screenshot({path:out+"/"+name+"-first-screen.png",animations:"disabled"});
    await page.screenshot({path:out+"/"+name+"-full.png",fullPage:true,animations:"disabled"});
    await tables.first().screenshot({path:out+"/"+name+"-table.png"});
    await diagram.locator("..").screenshot({path:out+"/"+name+"-infographic.png"});
    for(const route of ["/","/apps-software","/latest","/search?q=PDF%20editors"]) {
      const r=await page.goto(base+route,{waitUntil:"domcontentloaded",timeout:45000});
      assert.equal(r?.status(),200);
      await page.locator('main a[href="'+path+'"]').first().waitFor({state:"attached",timeout:15000});
      if(route==="/apps-software") {
        assert(!(await page.locator('head meta[name="robots"]').getAttribute("content"))?.includes("noindex"));
        assert.equal(await page.locator(".apps-software-empty-state").count(),0);
      }
    }
    const sitemap=await (await context.request.get(base+"/sitemap.xml")).text();
    assert(sitemap.includes(canonical) && sitemap.includes("https://decodista.com/apps-software"));
    const rss=await (await context.request.get(base+"/rss.xml")).text();
    assert(rss.includes(canonical));
    assert.deepEqual(errors,[]);assert.deepEqual(badResponses,[]);
    record.passed=true;record.seo=seo;record.links=links;
  } catch(error) {
    record.error=String(error?.stack||error);record.errors=errors;record.badResponses=badResponses;
    await page.screenshot({path:out+"/"+name+"-failed.png"}).catch(()=>{});
  } finally { results.push(record); await context.close(); }
}
await browser.close();
await writeFile(out+"/report.json",JSON.stringify({target:base,results},null,2));
for(const r of results) console.log(r.name,r.passed?"PASS":"FAIL",r.error||"");
if(results.some(r=>!r.passed)) process.exitCode=1;
