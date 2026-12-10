import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { readAiToolsSeoInventory } from "./ai-tools-seo-audit.mjs";

// Validate the actual build artifacts, not merely the Vite setting.
// A deployment must not silently revert to rendering every profile at request time.
const manifest = JSON.parse(await readFile("dist/server/vinext-prerender.json", "utf8"));
assert(manifest.buildId && Array.isArray(manifest.routes), "Missing prerender manifest");
const rendered = new Set(manifest.routes.filter(route => route.status === "rendered").map(route => route.path ?? route.route));
const profiles = (await readAiToolsSeoInventory()).slice(4);
for (const route of ["/", "/ai-tools", "/ai-tools/compare", ...profiles]) {
  assert(rendered.has(route), "Expected prerendered public page: " + route);
}
for (const route of ["/search", "/ai-tools/compare/server", "/ai-tools/alternatives", "/api/commerce", "/api/commerce/market", "/api/contact"]) {
  assert(!rendered.has(route), "Request-dependent route must not be prerendered: " + route);
}
const dir = "dist/client/_vinext/static-cache";
const index = JSON.parse(await readFile(dir + "/index.json", "utf8"));
const files = new Set(await readdir(dir));
let htmlCount = 0;
for (const [id, entry] of Object.entries(index)) {
  assert(/^[a-f0-9]{64}$/.test(id), "Unexpected static cache key");
  assert(["html", "rsc", "route"].includes(entry.kind), "Unexpected static cache kind");
  assert(files.has(id + "." + entry.kind), "Missing packaged static response: " + id);
  if (entry.kind === "html") htmlCount++;
}
assert(htmlCount >= profiles.length + 3, "Static cache does not include sufficient public HTML");
console.log("Static page cache: " + htmlCount + " HTML artifacts; " + profiles.length + " profiles prerendered; dynamic routes excluded.");

// Verify the actual deployable legacy favicon, not just the SVG source.
const favicon = await readFile("dist/client/favicon.ico");
assert.equal(favicon.readUInt16LE(0), 0);
assert.equal(favicon.readUInt16LE(2), 1, "ICO file type");
assert.equal(favicon.readUInt16LE(4), 2, "16px and 32px icon entries");
assert.equal(favicon[6], 16);
assert.equal(favicon[22], 32);
assert.deepEqual(favicon, await readFile("public/favicon.ico"), "Build must copy the generated icon unchanged");
console.log("Static legacy favicon packaged successfully.");

const comparisonShell = await readFile("dist/server/prerendered-routes/ai-tools/compare.html", "utf8");
assert(comparisonShell.includes('data-compare-shell="local-v1"'), "Build must contain the local comparison shell");
assert(!comparisonShell.includes('data-compare-ready="true"'), "Prerender must not choose a request-specific pair");
assert(comparisonShell.includes('href="/ai-tools/compare/server"'), "No-JS fallback must be discoverable");
