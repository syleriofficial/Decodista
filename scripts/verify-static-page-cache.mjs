import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { readAiToolsSeoInventory } from "./ai-tools-seo-audit.mjs";

// Validate the actual build artifacts, not merely the Vite setting.
// A deployment must not silently revert to rendering every profile at request time.
const manifest = JSON.parse(await readFile("dist/server/vinext-prerender.json", "utf8"));
assert(manifest.buildId && Array.isArray(manifest.routes), "Missing prerender manifest");
const rendered = new Set(manifest.routes.filter(route => route.status === "rendered").map(route => route.path ?? route.route));
const profiles = (await readAiToolsSeoInventory()).slice(4);
for (const route of ["/", "/ai-tools", ...profiles]) {
  assert(rendered.has(route), "Expected prerendered public page: " + route);
}
for (const route of ["/search", "/ai-tools/compare", "/ai-tools/alternatives", "/api/commerce", "/api/commerce/market", "/api/contact"]) {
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
assert(htmlCount >= profiles.length + 2, "Static cache does not include sufficient public HTML");
console.log("Static page cache: " + htmlCount + " HTML artifacts; " + profiles.length + " profiles prerendered; dynamic routes excluded.");

// The asset-first pilot may publish only the exact two crawler documents.
const headers = await readFile("dist/client/_headers", "utf8");
for (const name of ["robots.txt", "sitemap.xml"]) {
  const original = await readFile("dist/server/prerendered-routes/" + name + ".route");
  const packaged = await readFile("dist/client/" + name);
  assert.deepEqual(packaged, original, "Static discovery bytes must match prerender output");
  const block = headers.split(/\r?\n\r?\n/).find(section => section.startsWith("/" + name + "\n"));
  assert(block && block.includes("X-Decodista-Asset: discovery-v1"), "Missing asset-first marker for " + name);
  for (const header of ["Content-Security-Policy", "Strict-Transport-Security", "X-Content-Type-Options", "Referrer-Policy", "X-Frame-Options", "Permissions-Policy"]) {
    assert(block.includes(header + ":"), "Missing direct-asset security header " + header);
  }
  assert(block.includes("Cache-Control: public, max-age=0, must-revalidate"), "Discovery content must be revalidated on navigation");
}
console.log("Asset-first pilot: robots.txt and sitemap.xml exactly match the generated metadata; security headers present.");
