import type { NextConfig } from "next";
import { basePath } from "./lib/basePath";

// Production builds are a static export for GitHub Pages, served from the repo sub-path.
// (cacheComponents / partialPrefetching are not supported with `output: "export"`.)

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  // Keep prefetched routes in the client cache for an hour (default 5 min), so tab switches
  // never wait for the network after the app has been open a while.
  experimental: { staleTimes: { static: 3600 } },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
