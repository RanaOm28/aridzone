import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "aridzonessustainability.com",
        pathname: "/brand/**",
      },
      {
        protocol: "https",
        hostname: "aridzonessustainability.com",
        pathname: "/leadership/**",
      },
      {
        protocol: "https",
        hostname: "aridzonessustainability.com",
        pathname: "/insights/**",
      },
    ],
  },
  experimental: {
    agentFeedback: true,
  },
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
