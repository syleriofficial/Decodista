import type { NextConfig } from "next";

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.googletagmanager.com https://static.cloudflareinsights.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com",
  "font-src 'self' data:",
  "connect-src 'self' https://challenges.cloudflare.com https://www.google-analytics.com https://region1.google-analytics.com https://*.google-analytics.com https://cloudflareinsights.com",
  "frame-src https://challenges.cloudflare.com",
  "media-src 'self'",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
];

const nextConfig: NextConfig = {
  // Vinext currently redirects local /_next/image requests to the unchanged
  // original WebP asset on Cloudflare. Bypass that extra redirect until a
  // real resizing backend is configured; images are already WebP originals.
  images: { unoptimized: true },
  // Vinext's async generateMetadata streaming may put title/description/canonical
  // in a hidden body outlet. Keep article and archive SEO tags in <head> for
  // HTML-only crawlers and link previews. All site metadata is local (no API
  // calls), limiting the cost of waiting for metadata before the head flushes.
  htmlLimitedBots: /.*/,
  // Preserve only retired category URLs with clear editorial successors.
  async redirects() {
    return [
      { source: "/guides", destination: "/how-to", permanent: true },
      { source: "/apps", destination: "/apps-software", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/", headers: securityHeaders },
      { source: "/:path*", headers: securityHeaders },
    ];
  },
};

export default nextConfig;
