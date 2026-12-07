// Cloudflare (OpenNext). Pages are served exactly as built: right for mock mode.
// When Shopify is live and prices should refresh on their own timer, switch to the R2 cache
// (see README > Hosting) so revalidation can store new versions.
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
