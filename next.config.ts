import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is static (products revalidate on a timer, see lib/commerce.shopify.ts).
  // This folder lives inside a larger git repo, so pin the workspace root explicitly.
  turbopack: {
    root: __dirname,
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
    remotePatterns: [{ protocol: "https", hostname: "cdn.shopify.com" }],
  },
  devIndicators: false, // it covers the hero pause control
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
        ],
      },
    ];
  },
};

export default nextConfig;
