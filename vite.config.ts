import "./scripts/sites-env.mjs";
import { cloudflare } from "@cloudflare/vite-plugin";
import vinext from "vinext";
import { staticAssetsAdapter } from "@vinext/cloudflare/cache/static-assets-adapter";
import { defineConfig } from "vite";
import hostingConfig from "./.openai/hosting.json";
import { articleContent } from "./build/articles-vite-plugin";
import { publishStaticMetadata } from "./build/static-metadata-assets";
import { responsiveImagesPlugin } from "./build/responsive-images-vite-plugin";
import { readExecutionProfile } from "./scripts/execution-profile.mjs";
import { sites } from "./build/sites-vite-plugin";

const SITE_CREATOR_PLACEHOLDER_DATABASE_ID =
  "00000000-0000-4000-8000-000000000000";
const PRODUCTION_SITE_URL = "https://decodista.com";
const GOOGLE_ANALYTICS_ID = "G-1T57TWPXM6";

const { d1, r2 } = hostingConfig;

// Extend the official adapter at build time, including direct Cloudflare builds.
// Only public, request-independent discovery documents bypass the Worker.
const baseStaticCache = staticAssetsAdapter();
const staticCache = {
  ...baseStaticCache,
  output: {
    ...baseStaticCache.output,
    finalizePrerenderOutput(options: { root: string; clientOutDir: string }) {
      baseStaticCache.output.finalizePrerenderOutput(options);
      publishStaticMetadata(options);
    },
  },
};

// macOS Seatbelt blocks FSEvents, so Codex previews need polling for HMR.
const isCodexSeatbeltSandbox = process.env.CODEX_SANDBOX === "seatbelt";
const managedLinux = readExecutionProfile() === "managed-linux";

const localBindingConfig = {
  d1_databases: d1
    ? [
        {
          binding: d1,
          database_name: "site-creator-d1",
          database_id: SITE_CREATOR_PLACEHOLDER_DATABASE_ID,
        },
      ]
    : [],
  r2_buckets: r2
    ? [
        {
          binding: r2,
          bucket_name: "site-creator-r2",
        },
      ]
    : [],
};

export default defineConfig(async () => {
  process.env.NEXT_PUBLIC_SITE_URL ??= PRODUCTION_SITE_URL;
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ??= GOOGLE_ANALYTICS_ID;

  // Use Miniflare's local Request.cf placeholder unless fetching is requested.
  process.env.CLOUDFLARE_CF_FETCH_ENABLED ??= "false";
  process.env.WRANGLER_SEND_METRICS ??= "false";

  // Keep Wrangler and Miniflare state project-local. These are non-secret tool
  // settings; application environment belongs in ignored `.env*` files.
  process.env.WRANGLER_WRITE_LOGS ??= "false";
  process.env.WRANGLER_LOG_PATH ??= ".wrangler/logs";
  process.env.WRANGLER_REGISTRY_PATH ??= ".wrangler/dev-registry";
  process.env.MINIFLARE_REGISTRY_PATH ??= ".wrangler/registry";

  return {
    optimizeDeps: {
      exclude: ["lucide-react"],
    },
    server: {
      ...(managedLinux ? { host: "0.0.0.0", allowedHosts: ["terminal.local"] } : {}),
      ...(isCodexSeatbeltSandbox ? { watch: { useFsEvents: false, usePolling: true } } : {}),
    },
    plugins: [
      responsiveImagesPlugin(),
      articleContent(),
      // Build immutable public pages once, instead of rendering on every request.
      // Dynamic routes (search, compare, API handlers) retain request-time behavior.
      vinext({ prerender: true, cache: { cdn: staticCache } }),
      sites({ mockAuth: !managedLinux }),
      cloudflare({
        configPath: "./wrangler.jsonc",
        viteEnvironment: { name: "rsc", childEnvironments: ["ssr"] },
        inspectorPort: false,
        config: localBindingConfig,
      }),
    ],
  };
});
