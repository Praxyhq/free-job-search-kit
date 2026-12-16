import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // praxy.me/resources proxies to this app; keep in step with BASE in lib/data.ts.
  basePath: "/resources",
  async redirects() {
    return [{ source: "/", destination: "/resources", basePath: false, permanent: false }];
  },
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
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
