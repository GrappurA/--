import type { NextConfig } from "next";

// Production builds are a static export for GitHub Pages, served from the repo sub-path.
// (cacheComponents / partialPrefetching are not supported with `output: "export"`.)
const isProd = process.env.NODE_ENV === "production";
const basePath = isProd ? "/--" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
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
