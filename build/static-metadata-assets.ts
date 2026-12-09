import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { securityHeaders } from "../next.config";

const discoveryDocuments = [
  { name: "robots.txt", mime: "text/plain; charset=utf-8", signature: /User-agent:/i },
  { name: "sitemap.xml", mime: "application/xml; charset=utf-8", signature: /<urlset\b/i },
] as const;

type MetadataRoute = {
  path?: string;
  route: string;
  router?: string;
  status?: string;
  responseStatus?: number;
  fallback?: boolean;
  revalidate?: number | false;
  headers?: Record<string, string | string[]>;
};

/**
 * Asset-first routing for two build-generated, public discovery documents.
 * Never copy HTML, RSC, arbitrary route handlers, redirects, or private data.
 * Fail the candidate build rather than publish an unexpected response.
 */
export function publishStaticMetadata({ root, clientOutDir }: { root: string; clientOutDir: string }) {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "dist/server/vinext-prerender.json"), "utf8")) as {
    buildId?: string;
    routes?: MetadataRoute[];
  };
  assert(manifest.buildId && Array.isArray(manifest.routes), "Missing build metadata");
  const headerPath = path.join(clientOutDir, "_headers");
  const publicHeaders = fs.readFileSync(path.join(root, "public/_headers"), "utf8").trimEnd();
  assert(publicHeaders.includes("/admin*"), "Admin static security rules are required");
  const blocks: string[] = [];

  for (const { name, mime, signature } of discoveryDocuments) {
    const pathname = "/" + name;
    const route = manifest.routes.find(item => (item.path ?? item.route) === pathname);
    assert(route && route.router === "metadata" && route.status === "rendered" && !route.fallback, "Expected rendered metadata: " + pathname);
    assert(route.responseStatus === undefined || route.responseStatus === 200, "Unexpected metadata status: " + pathname);
    assert(route.revalidate === undefined || route.revalidate === false, "Runtime revalidation is not supported by the pilot");
    for (const [key, value] of Object.entries(route.headers ?? {})) {
      const lower = key.toLowerCase();
      const text = Array.isArray(value) ? value.join(",") : value;
      assert(!["set-cookie", "location", "www-authenticate"].includes(lower), "Unsafe metadata header: " + key);
      if (lower === "vary") assert(/^accept-encoding$/i.test(text.trim()), "Request-dependent metadata");
      if (lower === "cache-control") assert(!/\b(?:private|no-store)\b/i.test(text), "Private metadata cache policy");
    }
    const sourcePath = path.join(root, "dist/server/prerendered-routes", name + ".route");
    assert(signature.test(fs.readFileSync(sourcePath, "utf8")), "Unexpected metadata contents: " + name);
    // Preserve exact bytes without relying on Buffer-specific type overloads.
    fs.copyFileSync(sourcePath, path.join(clientOutDir, name));
    blocks.push([
      pathname,
      "  Content-Type: " + mime,
      "  Cache-Control: public, max-age=0, must-revalidate",
      "  X-Decodista-Asset: discovery-v1",
      ...securityHeaders.map(({ key, value }) => "  " + key + ": " + value),
    ].join("\n"));
  }
  // Preserve the existing admin and hashed asset rules verbatim.
  fs.writeFileSync(headerPath, publicHeaders + "\n\n" + blocks.join("\n\n") + "\n");
  console.log("[decodista] Asset-first discovery pilot: robots.txt and sitemap.xml");
}
