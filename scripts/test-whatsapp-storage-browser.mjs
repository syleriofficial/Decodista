import assert from "node:assert/strict";
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { chromium } from "playwright";
const base="http://127.0.0.1:8787";
const path="/articles/whatsapp-storage-full";
const canonical="https://decodista.com"+path;
const title="WhatsApp Storage Full? How to Free Up Space Without Deleting Your Chats";
const seoTitle="WhatsApp Storage Full? Free Up Space Without Losing Chats";
const description="Free up WhatsApp storage on Android and iPhone without deleting your chats. Safely remove unwanted media, fix backup issues and prevent storage problems.";
const out="artifacts/whatsapp-storage-qa";
await mkdir(out,{recursive:true});
const assets=[
["whatsapp-storage-full.webp",1600,900,"2f04878024e8265c340d55cb95c84eb4ea3af61d20a72c086362d34570b6c3ee"],
["decodista-whatsapp-phone-vs-backup.webp",786,941,"51b2738662606e4805bb98785bcd424318f7eac3661698478a65ff6d34ab7c72"],
["decodista-whatsapp-safe-cleanup.webp",886,941,"79b0420615005366affb8d74d2203346f42fd3931e4861826fdef265afbc659d"]
];
for(const [file,,,hash] of assets) assert.equal(createHash("sha256").update(await readFile("public/images/uploads/"+file)).digest("hex"),hash,file+" SHA-256");
const browser=await chromium.launch({channel:"chrome",headless:true,args:["--no-sandbox"]});
const results=[];
for(const [name,width,height,scheme] of [["desktop",1440,900,"light"],["tablet",768,1024,"light"],["mobile",390,844,"light"],["small-mobile-dark",320,720,"dark"]]){
 const context=await browser.newContext({viewport:{width,height},colorScheme:scheme,reducedMotion:"reduce"});
 await context.addInitScript(()=>localStorage.setItem("decodista-analytics-consent","denied"));
 const page=await context.newPage(),errors=[],bad=[];
 page.on("pageerror",e=>errors.push(e.message));
 page.on("response",r=>{if(new URL(r.url()).origin===base&&r.status()>=400)bad.push([r.status(),r.url()]);});
 const record={name,width,height,passed:false,images:[]};
 try{
  assert.equal((await page.goto(base+path,{waitUntil:"domcontentloaded",timeout:60000}))?.status(),200);
  const h1=page.locator("main article h1");
  await h1.waitFor();assert.equal(await h1.count(),1);assert.equal(await h1.innerText(),title);
  const decline=page.getByRole("button",{name:"Decline analytics"});if(await decline.isVisible())await decline.click();
  assert.match(await page.locator("main article").filter({has:page.locator("h1")}).innerText(),/not been independently tested on physical Android and iPhone devices/i);
  const meta=await page.evaluate(()=>({title:document.title,desc:document.querySelector('meta[name="description"]')?.content,canonical:document.querySelector('link[rel="canonical"]')?.href,og:document.querySelector('meta[property="og:image"]')?.content,robots:document.querySelector('meta[name="robots"]')?.content,schema:[...document.querySelectorAll('script[type="application/ld+json"]')].map(x=>JSON.parse(x.textContent))}));
  assert(meta.title.includes(seoTitle));assert.equal(meta.desc,description);assert.equal(meta.canonical,canonical);assert(meta.og?.endsWith("/images/uploads/whatsapp-storage-full.webp"));assert(meta.robots?.includes("index")&&!meta.robots.includes("noindex"));
  assert(meta.schema.some(x=>x["@type"]==="Article"&&x.headline===title&&x.author.name==="DECODISTA Editorial"));
  assert(meta.schema.some(x=>x["@type"]==="BreadcrumbList"));assert(!meta.schema.some(x=>["Review","AggregateRating","Product"].includes(x["@type"])));
  for(const [i,[file,w,h]] of assets.entries()){
   const img=i===0?page.locator("figure.article-hero img").first():page.locator('main article img[src="/images/uploads/'+file+'"]');
   assert.equal(await img.count(),1,file);await img.scrollIntoViewIfNeeded();await img.evaluate(async el=>el.decode());
   const g=await img.evaluate(el=>({naturalWidth:el.naturalWidth,naturalHeight:el.naturalHeight,width:el.getBoundingClientRect().width,height:el.getBoundingClientRect().height,alt:el.alt}));
   assert(g.alt.length>=25&&g.naturalWidth>0,file);assert(Math.abs(g.naturalWidth/g.naturalHeight-w/h)<.025,file+" intrinsic ratio");
   if(i>0)assert(Math.abs(g.width/g.height-w/h)<.035,file+" rendered ratio");
   record.images.push({file,...g});await img.screenshot({path:out+"/"+name+"-image-"+i+".png"});
  }
  const tables=page.locator("main article .table-scroll");assert.equal(await tables.count(),3);
  for(const table of await tables.all()){
   assert.equal(await table.getAttribute("tabindex"),"0");assert(await table.locator("thead th[scope=col]").count()>0);
   const g=await table.evaluate(el=>({client:el.clientWidth,scroll:el.scrollWidth,overflow:getComputedStyle(el).overflowX}));assert(g.scroll<=g.client+1||/auto|scroll/.test(g.overflow));
  }
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"document horizontal overflow");
  for(const slug of ["iphone-storage-full-icloud-has-space","gmail-not-receiving-emails-google-storage-full"]){
   assert(await page.locator('main article a[href$="/articles/'+slug+'"]').count()>0);assert.equal((await context.request.get(base+"/articles/"+slug)).status(),200);
  }
  await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:out+"/"+name+"-first-screen.png",animations:"disabled"});await page.screenshot({path:out+"/"+name+"-full.png",fullPage:true,animations:"disabled"});
  for(const route of ["/how-to","/latest","/search?q=WhatsApp%20storage"]){
   assert.equal((await page.goto(base+route,{waitUntil:"domcontentloaded",timeout:45000}))?.status(),200);
   await page.locator('main a[href="'+path+'"]').first().waitFor({state:"attached",timeout:15000});
  }
  assert((await (await context.request.get(base+"/sitemap.xml")).text()).includes(canonical));
  assert((await (await context.request.get(base+"/rss.xml")).text()).includes(canonical));
  assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);record.passed=true;
 }catch(e){record.error=String(e.stack||e);record.errors=errors;record.bad=bad;await page.screenshot({path:out+"/"+name+"-failed.png"}).catch(()=>{});}
 finally{results.push(record);await context.close();}
}
await browser.close();await writeFile(out+"/report.json",JSON.stringify({results},null,2));
for(const r of results)console.log(r.name,r.passed?"PASS":"FAIL",r.error||"");
if(results.some(r=>!r.passed))process.exitCode=1;
