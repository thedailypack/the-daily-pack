import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        // Plaatjes uit de Behold-feed (Instagram op de homepage).
        protocol: "https",
        hostname: "behold.pictures",
      },
    ],
  },
};

export default nextConfig;
