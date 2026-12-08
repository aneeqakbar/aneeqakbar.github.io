import type { NextConfig } from "next";

// Static export so the site can be hosted on GitHub Pages.
// PAGES_BASE_PATH is set by the deploy workflow: empty for a
// <username>.github.io repository, "/<repo>" for any other repository.
const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.PAGES_BASE_PATH || "",
  images: { unoptimized: true },
  trailingSlash: true,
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
