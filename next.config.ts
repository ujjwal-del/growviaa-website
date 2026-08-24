import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      { protocol: "https", hostname: "cdn.dribbble.com" },
      { protocol: "https", hostname: "www.illusion-factory.de" },
    ],
  },
};

export default nextConfig;
