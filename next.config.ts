import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["sharp"],
  images: {
    remotePatterns: [],
    // Allow base64 data URLs (no external domains needed)
  },
};

export default nextConfig;
