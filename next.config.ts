import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // DrupalFit was renamed DigitalFit — keep the old case-study URL working.
  async redirects() {
    return [{ source: "/work/drupalfit", destination: "/work/digitalfit", permanent: true }];
  },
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
