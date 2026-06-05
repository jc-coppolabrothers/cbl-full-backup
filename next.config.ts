import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow high-quality Unsplash images during prototype phase only.
    // REMOVE or replace with your own S3/CDN domains before production launch.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      {
        protocol: "https",
        hostname: "coppolabrothersllc.com",
      },
    ],
  },
  // Recommended for ultra-luxury brand — clean URLs and performance
  poweredByHeader: false,
};

export default nextConfig;
